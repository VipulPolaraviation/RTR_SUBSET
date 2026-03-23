/**
 * speechmetrics.js
 * -----------------------------------------------------------------------------
 * Drop-in, in-browser speech diagnostics for your RTR / RT simulator.
 *
 * GOALS (per your requirements):
 *  - NO server calls, NO latency.
 *  - Uses the same audio Blob you already record for ASR.
 *  - Minimal code changes: add ONE <script> include + optional PDF section.
 *  - Fully commented, beginner-friendly.
 *
 * WHAT THIS FILE DOES
 *  1) Wraps your existing `window.transcribeWithWhisper(audioBlob)` function
 *     (without editing it) so that every time you transcribe, we also analyze
 *     the blob and store metrics in `window.gbl_SpeechMetricsLog`.
 *
 *  2) Exposes two plug-and-play functions you asked for:
 *       - analyzeSpeechMetrics(audioBlob, transcript)
 *       - analyzeAccentMetrics(metrics, transcript)
 *
 *  3) Exposes a single PDF helper:
 *       - renderMetricsSection(pdf, pageWidth, pageHeight, options)
 *     so that generateReport() can add a final "Pilot Speech Metrics..." page
 *     without knowing any DSP details.
 *
 * IMPORTANT SAFETY / EXAM DEFENSIBILITY NOTE
 *  - We do NOT "identify" an accent or a person.
 *  - We estimate "accent influence on intelligibility / RT-style delivery"
 *    using rhythm/prosody proxies (timing, pitch, stress) + clarity proxies.
 *  - Treat this as coaching/diagnostic feedback, not biometric profiling.
 */

(function () {
  "use strict";

  // =============================================================================
  // 0) GLOBAL STORAGE (one place for everything)
  // =============================================================================

  // Per-utterance log. Each entry corresponds to one ASR blob (pilot press-to-talk).
  // This is what we will summarize into the PDF report.
  window.gbl_SpeechMetricsLog = window.gbl_SpeechMetricsLog || [];

  // A tiny namespace to avoid polluting global scope.
  const SpeechMetrics = {};

  // Expose namespace globally (so global.js can call it safely).
  window.SpeechMetrics = SpeechMetrics;

  // =============================================================================
  // 1) SMALL HELPERS (safe, dependency-free)
  // =============================================================================

  /** Clamp number between min/max */
  function clamp(x, min, max) {
    return Math.max(min, Math.min(max, x));
  }

  /** Safe number formatting (avoids "NaN" printing in report) */
  function fmt(x, digits = 2) {
    if (typeof x !== "number" || !isFinite(x)) return "n/a";
    return x.toFixed(digits);
  }

  /** Convert linear amplitude to dBFS-ish (proxy) */
  function ampToDb(a) {
    const eps = 1e-12;
    return 20 * Math.log10(Math.max(eps, Math.abs(a)));
  }

  /** Basic text cleanup for counting words/fillers */
  function normalizeText(t) {
    return (t || "")
      .toLowerCase()
      .replace(/[^\w\s']/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /** Very small syllable estimator (English-ish heuristic) */
  function estimateSyllables(word) {
    // Simple heuristic: count vowel groups.
    // This is not perfect, but is enough for "syllables per second" proxy.
    const w = (word || "").toLowerCase().replace(/[^a-z]/g, "");
    if (!w) return 0;
    const groups = w.match(/[aeiouy]+/g);
    let count = groups ? groups.length : 1;
    // Common silent-e correction
    if (w.endsWith("e")) count -= 1;
    return Math.max(1, count);
  }

  function countSyllablesInText(text) {
    const words = normalizeText(text).split(" ").filter(Boolean);
    let s = 0;
    for (const w of words) s += estimateSyllables(w);
    return s;
  }

  /** Split long text into wrapped lines for jsPDF */
  function pdfWrappedLines(pdf, text, maxWidth) {
    if (!text) return [];
    if (typeof pdf.splitTextToSize === "function") return pdf.splitTextToSize(text, maxWidth);
    // Fallback: naive wrap
    const words = text.split(/\s+/);
    const lines = [];
    let line = "";
    for (const w of words) {
      const candidate = line ? `${line} ${w}` : w;
      if (candidate.length > 90) { // crude
        lines.push(line);
        line = w;
      } else line = candidate;
    }
    if (line) lines.push(line);
    return lines;
  }

  // =============================================================================
  // 2) AUDIO DECODING (Blob -> Float32 samples)
  // =============================================================================

  /**
   * Decode an audio Blob using Web Audio.
   * Works for audio/webm, audio/wav, etc. as long as browser can decode it.
   */
  async function decodeBlobToMonoFloat32(audioBlob) {
    const arrayBuf = await audioBlob.arrayBuffer();

    // Use AudioContext in a way that works in most browsers.
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();

    let audioBuffer;
    try {
      audioBuffer = await ctx.decodeAudioData(arrayBuf.slice(0));
    } finally {
      // We can close ASAP (we already got AudioBuffer).
      // Some browsers may throw if already closed; ignore.
      try { await ctx.close(); } catch (_) {}
    }

    const sr = audioBuffer.sampleRate;
    const ch0 = audioBuffer.getChannelData(0);
    // If stereo, average channels to mono (simple, fast).
    let mono = ch0;
    if (audioBuffer.numberOfChannels > 1) {
      const ch1 = audioBuffer.getChannelData(1);
      mono = new Float32Array(ch0.length);
      for (let i = 0; i < mono.length; i++) mono[i] = 0.5 * (ch0[i] + ch1[i]);
    }

    return { samples: mono, sampleRate: sr, durationSec: audioBuffer.duration };
  }

  // =============================================================================
  // 3) FRAME-BASED FEATURE EXTRACTION (timing, energy, pitch, clarity proxies)
  // =============================================================================

  /**
   * Compute RMS energy for a frame.
   */
  function frameRms(samples, start, size) {
    let sum = 0;
    const end = Math.min(samples.length, start + size);
    for (let i = start; i < end; i++) {
      const x = samples[i];
      sum += x * x;
    }
    const n = Math.max(1, end - start);
    return Math.sqrt(sum / n);
  }

  /**
   * Compute Zero Crossing Rate (ZCR) for a frame.
   * High ZCR often indicates hiss / fricatives / harsh clipping.
   */
  function frameZcr(samples, start, size) {
    const end = Math.min(samples.length, start + size);
    let crossings = 0;
    let prev = samples[start] || 0;
    for (let i = start + 1; i < end; i++) {
      const cur = samples[i];
      if ((prev >= 0 && cur < 0) || (prev < 0 && cur >= 0)) crossings++;
      prev = cur;
    }
    const n = Math.max(1, end - start);
    return crossings / n;
  }

  /**
   * Very small Hann window (reduces spectral leakage).
   */
  function hannWindow(n, i) {
    return 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1));
  }

  /**
   * Minimal radix-2 FFT for magnitude spectrum.
   * - This is intentionally small and readable.
   * - It is "good enough" for centroid/rolloff proxies.
   */
  function fftMagReal(signal) {
    // Ensure length is power of two.
    const N = signal.length;
    const re = new Float32Array(N);
    const im = new Float32Array(N);
    for (let i = 0; i < N; i++) re[i] = signal[i];

    // Bit-reversal permutation
    let j = 0;
    for (let i = 0; i < N; i++) {
      if (i < j) {
        const tr = re[i]; re[i] = re[j]; re[j] = tr;
        const ti = im[i]; im[i] = im[j]; im[j] = ti;
      }
      let m = N >> 1;
      while (m >= 1 && j >= m) { j -= m; m >>= 1; }
      j += m;
    }

    // Cooley-Tukey
    for (let size = 2; size <= N; size <<= 1) {
      const half = size >> 1;
      const step = (2 * Math.PI) / size;
      for (let start = 0; start < N; start += size) {
        for (let k = 0; k < half; k++) {
          const angle = -k * step;
          const wr = Math.cos(angle);
          const wi = Math.sin(angle);
          const i0 = start + k;
          const i1 = i0 + half;
          const tr = wr * re[i1] - wi * im[i1];
          const ti = wr * im[i1] + wi * re[i1];
          re[i1] = re[i0] - tr;
          im[i1] = im[i0] - ti;
          re[i0] = re[i0] + tr;
          im[i0] = im[i0] + ti;
        }
      }
    }

    // Magnitude for first half (positive frequencies).
    const halfN = N >> 1;
    const mag = new Float32Array(halfN);
    for (let i = 0; i < halfN; i++) {
      mag[i] = Math.sqrt(re[i] * re[i] + im[i] * im[i]);
    }
    return mag;
  }

  /**
   * Spectral centroid proxy:
   * - Low centroid => muffled / too much low-frequency energy (mic too far, boom, low-pass)
   * - High centroid => harsh / sibilant / hiss / clipping
   */
  function frameSpectralCentroid(samples, start, fftSize, sampleRate) {
    // Copy & window
    const frame = new Float32Array(fftSize);
    for (let i = 0; i < fftSize; i++) {
      const idx = start + i;
      const x = idx < samples.length ? samples[idx] : 0;
      frame[i] = x * hannWindow(fftSize, i);
    }

    const mag = fftMagReal(frame);
    let num = 0;
    let den = 0;
    const binHz = sampleRate / fftSize;
    for (let i = 0; i < mag.length; i++) {
      const f = i * binHz;
      const m = mag[i];
      num += f * m;
      den += m;
    }
    return den > 0 ? (num / den) : 0;
  }

  /**
   * Spectral rolloff proxy (e.g., 85% energy).
   * - Where most energy is contained; helps detect muffled vs crisp.
   */
  function frameSpectralRolloff(samples, start, fftSize, sampleRate, rollPct = 0.85) {
    const frame = new Float32Array(fftSize);
    for (let i = 0; i < fftSize; i++) {
      const idx = start + i;
      const x = idx < samples.length ? samples[idx] : 0;
      frame[i] = x * hannWindow(fftSize, i);
    }
    const mag = fftMagReal(frame);
    let total = 0;
    for (let i = 0; i < mag.length; i++) total += mag[i];
    if (total <= 0) return 0;

    const target = total * clamp(rollPct, 0.5, 0.99);
    let acc = 0;
    const binHz = sampleRate / fftSize;
    for (let i = 0; i < mag.length; i++) {
      acc += mag[i];
      if (acc >= target) return i * binHz;
    }
    return (mag.length - 1) * binHz;
  }

  /**
   * Pitch (F0) estimation via autocorrelation.
   * - Works best on voiced frames.
   * - We keep it simple and robust for browser use.
   */
  function estimatePitchAutocorr(samples, start, size, sampleRate, fMin = 70, fMax = 400) {
    // Copy windowed frame
    const frame = new Float32Array(size);
    let mean = 0;
    const end = Math.min(samples.length, start + size);
    for (let i = 0; i < size; i++) {
      const x = (start + i < end) ? samples[start + i] : 0;
      frame[i] = x;
      mean += x;
    }
    mean /= size;

    // Remove DC
    for (let i = 0; i < size; i++) frame[i] -= mean;

    // Autocorrelation for lags corresponding to fMin..fMax
    const lagMin = Math.floor(sampleRate / fMax);
    const lagMax = Math.floor(sampleRate / fMin);

    let bestLag = -1;
    let bestCorr = 0;

    for (let lag = lagMin; lag <= lagMax; lag++) {
      let corr = 0;
      let energy1 = 0;
      let energy2 = 0;
      for (let i = 0; i < size - lag; i++) {
        const a = frame[i];
        const b = frame[i + lag];
        corr += a * b;
        energy1 += a * a;
        energy2 += b * b;
      }
      const denom = Math.sqrt(energy1 * energy2) + 1e-12;
      const normCorr = corr / denom;
      if (normCorr > bestCorr) {
        bestCorr = normCorr;
        bestLag = lag;
      }
    }

    // Require a minimum correlation to avoid garbage pitch.
    if (bestLag <= 0 || bestCorr < 0.25) return null;

    return sampleRate / bestLag;
  }

  // =============================================================================
  // 4) VAD (Voice Activity Detection) - ENERGY BASED, ROBUST
  // =============================================================================

  /**
   * Energy-based VAD:
   *  - We compute RMS for each frame.
   *  - We estimate "noise floor" from the quietest frames.
   *  - A frame is voiced if RMS > noiseFloor * multiplier (plus an absolute floor).
   *
   * Why this is good for your use:
   *  - Minimal CPU, works in browsers, no ML model needed.
   *  - Great for pause/fluency metrics which are most valuable for RT.
   */
  function computeVadMask(rmsFrames) {
    if (!rmsFrames.length) return { mask: [], noiseFloor: 0, threshold: 0 };

    // Estimate noise floor as 20th percentile RMS.
    const sorted = [...rmsFrames].sort((a, b) => a - b);
    const p20 = sorted[Math.floor(0.2 * (sorted.length - 1))] || 0;

    // Use a multiplier; tune if needed. (Higher => fewer voiced frames.)
    const multiplier = 3.5;
    const absFloor = 0.003; // avoids treating pure silence as speech
    const threshold = Math.max(absFloor, p20 * multiplier);

    const mask = rmsFrames.map((r) => r >= threshold);
    return { mask, noiseFloor: p20, threshold };
  }

  /**
   * Convert a boolean VAD mask to segments (voiced vs silence).
   */
  function maskToSegments(mask, hopSec) {
    const segments = [];
    if (!mask.length) return segments;

    let cur = mask[0];
    let startIdx = 0;

    for (let i = 1; i < mask.length; i++) {
      if (mask[i] !== cur) {
        segments.push({
          type: cur ? "voiced" : "silence",
          startSec: startIdx * hopSec,
          endSec: i * hopSec
        });
        cur = mask[i];
        startIdx = i;
      }
    }
    segments.push({
      type: cur ? "voiced" : "silence",
      startSec: startIdx * hopSec,
      endSec: mask.length * hopSec
    });
    return segments;
  }

  // =============================================================================
  // 5) MAIN: analyzeSpeechMetrics(audioBlob, transcript)
  // =============================================================================

  /**
   * Analyze timing / prosody / clarity proxies from an audio blob + transcript.
   *
   * Returns a metrics object. This is what we store per utterance and later
   * summarize for your PDF report.
   */
  SpeechMetrics.analyzeSpeechMetrics = async function analyzeSpeechMetrics(audioBlob, transcript) {
    const tStart = performance.now();

    // Decode audio
    const { samples, sampleRate, durationSec } = await decodeBlobToMonoFloat32(audioBlob);

    // Frame settings: 20 ms frame, 10 ms hop (standard for speech analysis)
    const frameSec = 0.020;
    const hopSec = 0.010;
    const frameSize = Math.max(1, Math.floor(sampleRate * frameSec));
    const hopSize = Math.max(1, Math.floor(sampleRate * hopSec));

    // FFT size for spectral proxies (power-of-two). Keep it moderate for speed.
    const fftSize = 1024;

    const rmsFrames = [];
    const zcrFrames = [];
    const centroidFrames = [];
    const rolloffFrames = [];
    const f0Frames = []; // pitch values (Hz) for voiced frames only
    const timeFramesSec = [];

    // Slide over audio
    for (let start = 0, frameIndex = 0; start < samples.length; start += hopSize, frameIndex++) {
      const rms = frameRms(samples, start, frameSize);
      rmsFrames.push(rms);

      const zcr = frameZcr(samples, start, frameSize);
      zcrFrames.push(zcr);

      // Spectral features only every 2 hops to save CPU.
      if (frameIndex % 2 === 0) {
        centroidFrames.push(frameSpectralCentroid(samples, start, fftSize, sampleRate));
        rolloffFrames.push(frameSpectralRolloff(samples, start, fftSize, sampleRate, 0.85));
      } else {
        // Keep array lengths aligned-ish by repeating last values.
        centroidFrames.push(centroidFrames.length ? centroidFrames[centroidFrames.length - 1] : 0);
        rolloffFrames.push(rolloffFrames.length ? rolloffFrames[rolloffFrames.length - 1] : 0);
      }

      timeFramesSec.push(frameIndex * hopSec);
    }

    // VAD
    const vad = computeVadMask(rmsFrames);
    const segments = maskToSegments(vad.mask, hopSec);

    // Voiced/silence totals + pauses
    let voicedTime = 0;
    let silenceTime = 0;
    const pauseDurationsMs = [];
    const voicedDurationsMs = [];

    for (const s of segments) {
      const durMs = (s.endSec - s.startSec) * 1000;
      if (s.type === "voiced") {
        voicedTime += durMs;
        voicedDurationsMs.push(durMs);
      } else {
        silenceTime += durMs;
        pauseDurationsMs.push(durMs);
      }
    }

    const totalTimeMs = Math.max(1, (durationSec * 1000));
    const speechRatio = voicedTime / totalTimeMs;

    const pauseCount = pauseDurationsMs.length;
    const meanPauseMs = pauseCount ? pauseDurationsMs.reduce((a, b) => a + b, 0) / pauseCount : 0;
    const maxPauseMs = pauseCount ? Math.max(...pauseDurationsMs) : 0;
    const longPauseCount = pauseDurationsMs.filter((d) => d > 700).length;

    // Pitch (F0) only on voiced frames (based on VAD)
    for (let i = 0; i < vad.mask.length; i++) {
      if (!vad.mask[i]) continue;
      const start = i * hopSize;
      const f0 = estimatePitchAutocorr(samples, start, frameSize, sampleRate, 70, 400);
      if (f0) f0Frames.push(f0);
    }

    // Pitch stats
    const f0Mean = f0Frames.length ? f0Frames.reduce((a, b) => a + b, 0) / f0Frames.length : NaN;
    const f0Min = f0Frames.length ? Math.min(...f0Frames) : NaN;
    const f0Max = f0Frames.length ? Math.max(...f0Frames) : NaN;
    const f0Range = (isFinite(f0Min) && isFinite(f0Max)) ? (f0Max - f0Min) : NaN;
    const f0Std = (() => {
      if (!f0Frames.length) return NaN;
      let sum = 0;
      for (const x of f0Frames) sum += (x - f0Mean) * (x - f0Mean);
      return Math.sqrt(sum / f0Frames.length);
    })();

    // "Final F0 slope" proxy: last ~300ms of voiced pitch trend.
    const finalF0Slope = (() => {
      if (f0Frames.length < 6) return NaN;
      const n = Math.min(f0Frames.length, 30); // ~300ms-ish depending on hop
      const slice = f0Frames.slice(-n);
      // simple slope: last - first / seconds
      const dt = (n * hopSec);
      return (slice[slice.length - 1] - slice[0]) / Math.max(1e-3, dt);
    })();

    // RMS / energy stats
    const rmsMean = rmsFrames.reduce((a, b) => a + b, 0) / Math.max(1, rmsFrames.length);
    const rmsMin = Math.min(...rmsFrames);
    const rmsMax = Math.max(...rmsFrames);
    const rmsRange = rmsMax - rmsMin;

    // Stress peaks per second: count frames above (mean + 1.5*std) while voiced.
    const rmsStd = (() => {
      let sum = 0;
      for (const r of rmsFrames) sum += (r - rmsMean) * (r - rmsMean);
      return Math.sqrt(sum / Math.max(1, rmsFrames.length));
    })();
    const stressThresh = rmsMean + 1.5 * rmsStd;
    let stressPeaks = 0;
    for (let i = 0; i < rmsFrames.length; i++) {
      if (vad.mask[i] && rmsFrames[i] > stressThresh) stressPeaks++;
    }
    const stressPeaksPerSecond = stressPeaks / Math.max(1e-3, (voicedTime / 1000));

    // Spectral stats
    const centroidMean = centroidFrames.reduce((a, b) => a + b, 0) / Math.max(1, centroidFrames.length);
    const rolloffMean = rolloffFrames.reduce((a, b) => a + b, 0) / Math.max(1, rolloffFrames.length);
    const zcrMean = zcrFrames.reduce((a, b) => a + b, 0) / Math.max(1, zcrFrames.length);

    // SNR proxy:
    //  - voiced energy vs silent energy (using RMS and VAD mask)
    //  - This is a proxy, but *very* useful for headset/mic diagnostics.
    const snrProxyDb = (() => {
      let voicedSum = 0, voicedN = 0;
      let silentSum = 0, silentN = 0;
      for (let i = 0; i < rmsFrames.length; i++) {
        const r = rmsFrames[i];
        if (vad.mask[i]) { voicedSum += r; voicedN++; }
        else { silentSum += r; silentN++; }
      }
      const voicedMean = voicedN ? (voicedSum / voicedN) : 0;
      const silentMean = silentN ? (silentSum / silentN) : 1e-6;
      return ampToDb(voicedMean) - ampToDb(silentMean);
    })();

    // Rhythm proxies
    const meanVoicedSegmentMs = voicedDurationsMs.length
      ? voicedDurationsMs.reduce((a, b) => a + b, 0) / voicedDurationsMs.length
      : 0;
    const stdVoicedSegmentMs = (() => {
      if (!voicedDurationsMs.length) return 0;
      let sum = 0;
      for (const d of voicedDurationsMs) sum += (d - meanVoicedSegmentMs) * (d - meanVoicedSegmentMs);
      return Math.sqrt(sum / voicedDurationsMs.length);
    })();

    const speechBurstCount = voicedDurationsMs.length;

    // Text-based fluency metrics (from transcript)
    const textNorm = normalizeText(transcript);
    const words = textNorm ? textNorm.split(" ").filter(Boolean) : [];
    const wordCount = words.length;

    const syllableCount = countSyllablesInText(textNorm);

    // WPM uses only voiced time (excluding pauses), which is correct for speech rate.
    const wordsPerMinute = (voicedTime > 0) ? (wordCount / (voicedTime / 60000)) : 0;
    const syllablesPerSecond = (voicedTime > 0) ? (syllableCount / (voicedTime / 1000)) : 0;

    // Disfluencies: fillers + immediate repetitions
    const fillerList = ["uh", "um", "er", "ah", "hmm"];
    const fillerCount = words.filter((w) => fillerList.includes(w)).length;

    let repetitionCount = 0;
    for (let i = 1; i < words.length; i++) {
      if (words[i] === words[i - 1]) repetitionCount++;
    }

    // Pause clusters: ≥2 pauses within 2 seconds.
    // We approximate from silence segments: if two "silence" segments start within 2 sec.
    const pauseStarts = segments.filter(s => s.type === "silence").map(s => s.startSec);
    let pauseClusters = 0;
    for (let i = 1; i < pauseStarts.length; i++) {
      if ((pauseStarts[i] - pauseStarts[i - 1]) <= 2.0) pauseClusters++;
    }

    // MFCC (optional): if Meyda is present, we can compute MFCCs on a single average frame.
    // NOTE: Full MFCC-over-time is heavier; we keep it light by sampling a few frames.
    let mfccMean = null;
    let mfccVariance = null;

    try {
      if (window.Meyda && typeof window.Meyda.extract === "function") {
        const mfccSamples = [];
        const sampleFrames = 12; // number of frames to sample
        const step = Math.max(1, Math.floor(rmsFrames.length / sampleFrames));
        for (let i = 0; i < rmsFrames.length; i += step) {
          const start = i * hopSize;
          const frame = new Float32Array(fftSize);
          for (let k = 0; k < fftSize; k++) {
            const idx = start + k;
            frame[k] = (idx < samples.length) ? samples[idx] : 0;
          }
          const mfcc = window.Meyda.extract("mfcc", frame, {
            sampleRate,
            bufferSize: fftSize,
            numberOfMFCCCoefficients: 13
          });
          if (mfcc && mfcc.length) mfccSamples.push(mfcc);
        }

        if (mfccSamples.length) {
          // mean
          mfccMean = new Array(mfccSamples[0].length).fill(0);
          for (const v of mfccSamples) for (let k = 0; k < v.length; k++) mfccMean[k] += v[k];
          for (let k = 0; k < mfccMean.length; k++) mfccMean[k] /= mfccSamples.length;

          // variance
          mfccVariance = new Array(mfccMean.length).fill(0);
          for (const v of mfccSamples) for (let k = 0; k < v.length; k++) {
            const d = v[k] - mfccMean[k];
            mfccVariance[k] += d * d;
          }
          for (let k = 0; k < mfccVariance.length; k++) mfccVariance[k] /= mfccSamples.length;
        }
      }
    } catch (e) {
      console.warn("[SPEECHMETRICS] MFCC extraction failed (optional):", e);
    }

    const tEnd = performance.now();

    return {
      // Raw / bookkeeping
      duration_sec: durationSec,
      sample_rate_hz: sampleRate,
      analysis_ms: Math.round(tEnd - tStart),

      // Voice activity & timing
      voiced_time_ms: Math.round(voicedTime),
      silence_time_ms: Math.round(silenceTime),
      speech_ratio: speechRatio,
      pause_count: pauseCount,
      mean_pause_ms: meanPauseMs,
      max_pause_ms: maxPauseMs,
      long_pause_count: longPauseCount,

      // Speech rate
      word_count: wordCount,
      syllable_count_est: syllableCount,
      words_per_minute: wordsPerMinute,
      syllables_per_second_est: syllablesPerSecond,

      // Text disfluency
      filler_count: fillerCount,
      repetition_count: repetitionCount,
      pause_clusters: pauseClusters,

      // Prosody (pitch)
      f0_mean_hz: f0Mean,
      f0_min_hz: f0Min,
      f0_max_hz: f0Max,
      f0_range_hz: f0Range,
      f0_std_hz: f0Std,
      final_f0_slope_hz_per_s: finalF0Slope,

      // Energy
      rms_mean: rmsMean,
      rms_range: rmsRange,
      stress_peaks_per_second: stressPeaksPerSecond,

      // Spectral clarity proxies
      spectral_centroid_mean_hz: centroidMean,
      spectral_rolloff_mean_hz: rolloffMean,
      zcr_mean: zcrMean,
      snr_proxy_db: snrProxyDb,

      // Rhythm proxies
      mean_voiced_segment_ms: meanVoicedSegmentMs,
      std_voiced_segment_ms: stdVoicedSegmentMs,
      speech_burst_count: speechBurstCount,

      // Optional MFCC
      mfcc_mean: mfccMean,
      mfcc_variance: mfccVariance
    };
  };

  // =============================================================================
  // 6) ACCENT INFLUENCE PROXIES (NOT identity classification)
  // =============================================================================

  /**
   * Compute a heuristic "accent influence on RT delivery" report.
   * This is NOT accent identity; it's impact on cadence/intonation clarity.
   *
   * Returns:
   *   - accent_impact_index (0..100): higher => more likely that prosody/rhythm differs from ICAO-style reference
   *   - factors: short explanations for PDF
   */
  SpeechMetrics.analyzeAccentMetrics = function analyzeAccentMetrics(metrics, transcript) {
    const t = normalizeText(transcript);

    // Rhythm regularity: very low std in voiced segment duration can indicate
    // syllable-timed / machine-gun delivery (common in some L2 patterns).
    // We map it to 0..1 where higher means "more regular (potential accent influence)".
    const rhythmRegularity = (() => {
      const mean = metrics.mean_voiced_segment_ms || 0;
      const std = metrics.std_voiced_segment_ms || 0;
      if (mean <= 1) return 0;
      const cv = std / mean; // coefficient of variation
      // lower CV => more regular => higher score
      return clamp(1 - cv, 0, 1);
    })();

    // Pitch range: very wide or very unstable can signal non-native intonation patterns
    // or stress/nerves (both are coaching-relevant). We keep it as a soft factor.
    const pitchRangeScore = (() => {
      const r = metrics.f0_range_hz;
      if (!isFinite(r)) return 0.4; // unknown => neutral
      // Typical conversational ranges differ by gender, so we avoid hard "good/bad".
      // We only push score high if range is extreme.
      if (r < 60) return 0.35;      // very flat
      if (r < 140) return 0.50;     // normal-ish
      if (r < 220) return 0.65;     // wide
      return 0.80;                  // very wide
    })();

    // MFCC variance proxy: if available, high variance can suggest unstable articulation
    // or inconsistent vowel shaping (accent-sensitive, not accent-specific).
    const mfccVarScore = (() => {
      const v = metrics.mfcc_variance;
      if (!v || !v.length) return 0.5; // neutral if unavailable
      const avgVar = v.reduce((a, b) => a + b, 0) / v.length;
      // Heuristic mapping
      if (avgVar < 15) return 0.35;
      if (avgVar < 30) return 0.50;
      if (avgVar < 60) return 0.65;
      return 0.80;
    })();

    // "Questioning tail" on readbacks is discouraged (rising intonation).
    // We use final_f0_slope: positive slope => rising.
    const risingTailScore = (() => {
      const s = metrics.final_f0_slope_hz_per_s;
      if (!isFinite(s)) return 0.4;
      if (s < -8) return 0.25;   // falling, confident
      if (s < 5) return 0.45;    // mostly flat
      return 0.75;               // rising, sounds like a question
    })();

    // Speech rate out of recommended RT band can reflect accent influence or stress.
    const wpmScore = (() => {
      const wpm = metrics.words_per_minute || 0;
      if (wpm <= 0) return 0.5;
      // RT "comfort band" ~120–160 WPM, you can tune this later.
      if (wpm < 90) return 0.75;   // too slow (hesitation)
      if (wpm <= 170) return 0.35; // good
      return 0.70;                 // too fast (clipping/clarity risk)
    })();

    // Combine into an index (0..100). Weights tuned for RT coaching.
    const idx01 =
      0.28 * rhythmRegularity +
      0.18 * pitchRangeScore +
      0.18 * risingTailScore +
      0.18 * mfccVarScore +
      0.18 * wpmScore;

    const accentImpactIndex = Math.round(clamp(idx01, 0, 1) * 100);

    // Friendly category
    const category =
      accentImpactIndex < 35 ? "Low accent influence / close to ICAO reference cadence" :
      accentImpactIndex < 65 ? "Moderate accent influence (coachable rhythm/intonation patterns)" :
      "High accent influence (likely affecting RT-style clarity; prioritize cadence + intonation coaching)";

    const factors = [
      {
        label: "Rhythm regularity (syllable-timed tendency)",
        value: fmt(rhythmRegularity * 100, 0) + "%",
        meaning: "More regular rhythm can indicate syllable-timed delivery. In RT, overly even pacing can make numbers/callsigns blur together."
      },
      {
        label: "Pitch tail (readback confidence)",
        value: isFinite(metrics.final_f0_slope_hz_per_s) ? fmt(metrics.final_f0_slope_hz_per_s, 1) + " Hz/s" : "n/a",
        meaning: "A rising pitch at the end can sound like a question. Readbacks should end flat or slightly falling."
      },
      {
        label: "Speech rate vs RT band",
        value: fmt(metrics.words_per_minute, 0) + " WPM",
        meaning: "Very slow suggests hesitation; very fast risks clipping. A narrow band tends to be most intelligible for ICAO RT."
      },
      {
        label: "Articulation stability (MFCC proxy)",
        value: metrics.mfcc_variance ? "available" : "not available",
        meaning: "MFCC variance is an accent-sensitive proxy for articulation consistency. If you add Meyda, this becomes more informative."
      }
    ];

    return {
      accent_impact_index: accentImpactIndex,
      accent_category: category,
      factors
    };
  };

  // =============================================================================
  // 7) HOOK INSTALLATION (wrap transcribeWithWhisper automatically)
  // =============================================================================

  /**
   * Wrap window.transcribeWithWhisper so every ASR call also computes metrics.
   * This avoids editing your original ASR function.
   */
  SpeechMetrics.installHooks = function installHooks() {
    // Already installed?
    if (window.__speechmetrics_hooks_installed) return true;

    const fn = window.transcribeWithWhisper;
    if (typeof fn !== "function") return false;

    window.__speechmetrics_hooks_installed = true;

    window.transcribeWithWhisper = async function wrappedTranscribeWithWhisper(audioBlob, ...rest) {
      const utteranceStartedAt = new Date().toISOString();

      // Optional: your app can set this before calling ASR:
      // window.__speechmetrics_speaker_override = "PILOT" | "EXAMINER" | "PILOT(m)" etc.
      const speaker = window.__speechmetrics_speaker_override || "PILOT";

      // Call the original ASR
      const text = await fn.call(this, audioBlob, ...rest);

      // Analyze speech metrics in parallel (but awaited so log is consistent).
      try {
        if (audioBlob && audioBlob.size) {
          const metrics = await SpeechMetrics.analyzeSpeechMetrics(audioBlob, text);
          const accent = SpeechMetrics.analyzeAccentMetrics(metrics, text);

          window.gbl_SpeechMetricsLog.push({
            ts_iso: utteranceStartedAt,
            speaker,
            transcript: text,
            metrics,
            accent
          });

          console.log("[SPEECHMETRICS] Logged metrics:", speaker, metrics);
        }
      } catch (e) {
        console.warn("[SPEECHMETRICS] Analysis failed (non-fatal):", e);
      }

      // Clear override after use (so it doesn't leak into the next utterance).
      window.__speechmetrics_speaker_override = null;

      return text;
    };

    console.log("[SPEECHMETRICS] Hooks installed: transcribeWithWhisper wrapped.");
    return true;
  };

  /**
   * Try installing hooks now; if global.js loads later, retry a few times.
   */
  (function retryInstall() {
    let tries = 0;
    const maxTries = 60; // ~30s at 500ms interval
    const timer = setInterval(() => {
      tries++;
      const ok = SpeechMetrics.installHooks();
      if (ok || tries >= maxTries) clearInterval(timer);
    }, 500);
  })();

  // =============================================================================
  // 8) PDF RENDERING: renderMetricsSection(pdf, ...)
  // =============================================================================

  /**
   * Summarize the per-utterance log into one report-level summary.
   */
  function summarizeLog(log) {
    const safe = Array.isArray(log) ? log : [];
    const entries = safe.filter(e => e && e.metrics);

    if (!entries.length) {
      return {
        count: 0,
        summary: null,
        accent: null
      };
    }

    function avg(field) {
      const vals = entries.map(e => e.metrics[field]).filter(v => typeof v === "number" && isFinite(v));
      if (!vals.length) return NaN;
      return vals.reduce((a, b) => a + b, 0) / vals.length;
    }

    function sum(field) {
      const vals = entries.map(e => e.metrics[field]).filter(v => typeof v === "number" && isFinite(v));
      if (!vals.length) return 0;
      return vals.reduce((a, b) => a + b, 0);
    }

    const summary = {
      utterance_count: entries.length,
      voiced_time_ms_total: sum("voiced_time_ms"),
      silence_time_ms_total: sum("silence_time_ms"),
      speech_ratio_avg: avg("speech_ratio"),
      pause_count_total: sum("pause_count"),
      long_pause_count_total: sum("long_pause_count"),
      mean_pause_ms_avg: avg("mean_pause_ms"),
      words_per_minute_avg: avg("words_per_minute"),
      filler_count_total: sum("filler_count"),
      repetition_count_total: sum("repetition_count"),
      pause_clusters_total: sum("pause_clusters"),

      f0_mean_hz_avg: avg("f0_mean_hz"),
      f0_range_hz_avg: avg("f0_range_hz"),
      final_f0_slope_avg: avg("final_f0_slope_hz_per_s"),

      rms_mean_avg: avg("rms_mean"),
      stress_peaks_per_second_avg: avg("stress_peaks_per_second"),

      spectral_centroid_mean_hz_avg: avg("spectral_centroid_mean_hz"),
      spectral_rolloff_mean_hz_avg: avg("spectral_rolloff_mean_hz"),
      zcr_mean_avg: avg("zcr_mean"),
      snr_proxy_db_avg: avg("snr_proxy_db")
    };

    // Accent summary: average accent_impact_index
    const accentVals = entries
      .map(e => e.accent && e.accent.accent_impact_index)
      .filter(v => typeof v === "number" && isFinite(v));
    const accentIndexAvg = accentVals.length ? Math.round(accentVals.reduce((a, b) => a + b, 0) / accentVals.length) : NaN;

    const accentCategory =
      !isFinite(accentIndexAvg) ? "n/a" :
      accentIndexAvg < 35 ? "Low" :
      accentIndexAvg < 65 ? "Moderate" : "High";

    const accent = { accent_impact_index_avg: accentIndexAvg, accent_category: accentCategory };

    return { count: entries.length, summary, accent };
  }

  /**
   * Render the report page into an existing jsPDF instance.
   */
  SpeechMetrics.renderMetricsSection = function renderMetricsSection(pdf, pageWidth, pageHeight, options = {}) {
    const title = options.title || "Pilot Speech Metrics and Accent Report";
    const includeAccent = options.includeAccent !== false;

    const margin = 10;
    const maxWidth = pageWidth - margin * 2;

    // Pull and summarize the log.
    const { count, summary, accent } = summarizeLog(window.gbl_SpeechMetricsLog);

    // Title (match your other section headers: GREEN + UPPERCASE + centered)
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.setTextColor(0, 128, 0);
    pdf.text(String(title).toUpperCase(), pageWidth / 2, 18, { align: "center" });
    pdf.setTextColor(0, 0, 0);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);

    let y = 26;

    if (!count) {
      const lines = pdfWrappedLines(pdf,
        "No speech metrics were recorded for this session. " +
        "This usually means speechmetrics.js was not loaded before ASR ran, or ASR was not used.",
        maxWidth
      );
      for (const line of lines) {
        pdf.text(line, margin, y);
        y += 5;
      }
      return;
    }

    // Helper to write a metric block with explanation.
    function writeMetricBlock(label, value, explain) {

      // ---------------------------------------------------------------
      // For each metric, we add a SHORT interpretation of *this* value.
      // The PDFs you shared show the problem clearly: we explained what
      // "high vs low" means, but we didn't tell you if *your* value is
      // high/low and what it implies for RT delivery.
      //
      // This helper keeps interpretations:
      //  - Plain English (not jargon-heavy)
      //  - Coaching-oriented (what it sounds like + what to do next)
      //  - Defensible (describes delivery quality, not speaker identity)
      // ---------------------------------------------------------------
      function assessmentForLabel(label) {
        // Helpers used by multiple metrics
        const totalMs = (summary.voiced_time_ms_total || 0) + (summary.silence_time_ms_total || 0);
        const totalSec = totalMs > 0 ? totalMs / 1000 : NaN;
        const totalMin = totalSec > 0 ? totalSec / 60 : NaN;

        const speechRatio = summary.speech_ratio_avg; // 0..1
        const meanPause = summary.mean_pause_ms_avg;  // ms
        const wpm = summary.words_per_minute_avg;

        const pauseCount = summary.pause_count_total || 0;
        const longPauseCount = summary.long_pause_count_total || 0;
        const pausesPerMin = (isFinite(totalMin) && totalMin > 0) ? (pauseCount / totalMin) : NaN;
        const longPausesPerMin = (isFinite(totalMin) && totalMin > 0) ? (longPauseCount / totalMin) : NaN;

        const f0Range = summary.f0_range_hz_avg;
        const f0Slope = summary.final_f0_slope_avg;

        const rms = summary.rms_mean_avg;
        const stressPeaks = summary.stress_peaks_per_second_avg;

        const snr = summary.snr_proxy_db_avg;
        const centroid = summary.spectral_centroid_mean_hz_avg;
        const rolloff = summary.spectral_rolloff_mean_hz_avg;
        const zcr = summary.zcr_mean_avg;

        // A tiny helper to label severity in human terms (kept simple)
        function band(x, a, b) {
          // returns: "low", "ok", "high"
          if (!isFinite(x)) return "n/a";
          if (x < a) return "low";
          if (x > b) return "high";
          return "ok";
        }

        // Build short, plain-English interpretations for each metric label.
        switch (label) {
          case "Voiced time (total)": {
            // Not "good/bad" by itself; interpret using ratio/pauses.
            if (!isFinite(totalSec)) return "No clear timing read; recording may be empty.";
            if (speechRatio < 0.60) {
              return `Your transmissions have a lot of silence compared to speaking time, so they may sound stop-start. Aim to reduce mid-sentence breaks and plan the readback before keying the mic.`;
            }
            if (speechRatio < 0.72) {
              return `Your speaking time is moderate, with noticeable pauses. A slightly smoother, more continuous flow will sound more confident on RT.`;
            }
            return `Your speaking time is strong with relatively continuous delivery, which usually sounds confident and professional on RT.`;
          }

          case "Silence time (total)": {
            if (!isFinite(totalSec)) return "No clear timing read; recording may be empty.";
            if (speechRatio < 0.60 || longPausesPerMin > 4) {
              return `There is a lot of silence inside transmissions, including long breaks. To improve: rehearse the phrase in your head, then transmit in one clean burst.`;
            }
            if (speechRatio < 0.72 || pausesPerMin > 10) {
              return `Silence is present but not extreme. Try to avoid pausing right before call-signs, levels, headings, and clearances.`;
            }
            return `Silence inside transmissions is low, which keeps controller–pilot rhythm smooth.`;
          }

          case "Speech ratio (avg)": {
            const pct = isFinite(speechRatio) ? Math.round(speechRatio * 100) : NaN;
            if (!isFinite(pct)) return "Speech ratio could not be computed.";
            if (pct < 60) return `At ${pct}% speech ratio, your delivery likely sounds hesitant, with frequent gaps. Target ~70%+ by reducing mid-phrase pauses.`;
            if (pct < 72) return `At ${pct}% speech ratio, you are reasonably fluent but still pausing enough to sound slightly cautious. Try to connect phrases more smoothly.`;
            return `At ${pct}% speech ratio, your delivery is quite continuous and should sound confident on RT.`;
          }

          case "Pauses (total / long)": {
            if (!isFinite(pausesPerMin)) return "Pause rate could not be computed.";
            // RT coaching: long pauses are the big issue
            if (longPausesPerMin >= 4) {
              return `You have frequent long pauses (>${Math.round(longPausesPerMin)} per minute). This usually sounds like searching for words. Fix by using short, standard RT “chunks” and practicing readback templates.`;
            }
            if (pausesPerMin >= 12) {
              return `You pause often (~${Math.round(pausesPerMin)} pauses per minute). It can sound choppy. Try speaking in 2–3 clean chunks rather than many small fragments.`;
            }
            return `Your pause frequency is within a comfortable range; the transmission should sound reasonably smooth.`;
          }

          case "Mean pause (avg)": {
            if (!isFinite(meanPause)) return "Mean pause could not be computed.";
            if (meanPause > 420) return `Average pause is ${Math.round(meanPause)} ms, which is long. This tends to sound hesitant. Aim for shorter gaps by planning the message before transmit.`;
            if (meanPause > 280) return `Average pause is ${Math.round(meanPause)} ms. This is noticeable but manageable. Tighten gaps between call-sign and instruction/readback.`;
            return `Average pause is ${Math.round(meanPause)} ms, which is short. This supports a confident RT cadence.`;
          }

          case "Speech rate (avg)": {
            if (!isFinite(wpm)) return "Speech rate could not be computed.";
            if (wpm < 110) return `At ~${Math.round(wpm)} WPM, you sound slow and careful. Speed up slightly to ~120–160 WPM while keeping words crisp.`;
            if (wpm > 175) return `At ~${Math.round(wpm)} WPM, you may sound rushed and harder to understand. Slow down to ~120–160 WPM and keep spacing between numbers.`;
            return `At ~${Math.round(wpm)} WPM, your pace is within a good RT comfort band.`;
          }

          case "Disfluencies (fillers / repetitions)": {
            const fillers = summary.filler_count_total || 0;
            const reps = summary.repetition_count_total || 0;
            if (fillers === 0 && reps === 0) return "No fillers or immediate repeats detected; that usually sounds clean and professional.";
            if (fillers > 0 && reps === 0) return `Detected ${fillers} filler(s). Try to replace “um/uh” with a short silent pause before keying the mic.`;
            if (reps > 0 && fillers === 0) return `Detected ${reps} immediate repetition(s). Slow down slightly and separate call-sign and instruction to avoid double-saying words.`;
            return `Detected fillers and repetitions. Practice standard phraseology patterns to reduce “searching” while speaking.`;
          }

          case "Pitch mean (avg)": {
            // Pitch mean is not a quality score; keep neutral and explain usage.
            return "Pitch average is used only to understand intonation patterns (question-like vs confident), not to identify the speaker.";
          }

          case "Pitch range (avg)": {
            if (!isFinite(f0Range)) return "Pitch range could not be computed.";
            // In RT, moderate pitch range is preferred
            if (f0Range > 260) return `Your pitch range is wide (~${Math.round(f0Range)} Hz), which can sound animated or nervous. Aim for a calmer, steadier tone on readbacks.`;
            if (f0Range < 90) return `Your pitch range is very narrow (~${Math.round(f0Range)} Hz), which can sound monotone. Add slight emphasis on key words (levels, headings) without sounding like a question.`;
            return `Your pitch range (~${Math.round(f0Range)} Hz) is moderate, which usually sounds controlled and professional.`;
          }

          case "End-of-utterance pitch trend (avg)": {
            if (!isFinite(f0Slope)) return "End-of-utterance pitch trend could not be computed.";
            if (f0Slope > 20) return `Your endings rise (trend ${fmt(f0Slope,1)} Hz/s), so readbacks may sound like questions. Practice ending flat or slightly down on the final word.`;
            if (f0Slope < -20) return `Your endings fall slightly (trend ${fmt(f0Slope,1)} Hz/s), which usually sounds confident for readbacks.`;
            return `Your endings are mostly flat (trend ${fmt(f0Slope,1)} Hz/s), which is good for RT readbacks.`;
          }

          case "Loudness consistency (RMS avg)": {
            if (!isFinite(rms)) return "Loudness could not be computed.";
            if (rms < 0.02) return `Overall loudness is low. You may sound distant or weak on frequency. Move the mic closer (2–3 cm) and speak slightly firmer.`;
            if (rms > 0.12) return `Overall loudness is very high. Risk of clipping/distortion. Reduce input gain or move the mic slightly away.`;
            return `Overall loudness is in a usable range. Keep mic distance steady for consistent clarity.`;
          }

          case "Stress peaks rate (avg)": {
            if (!isFinite(stressPeaks)) return "Stress peak rate could not be computed.";
            if (stressPeaks > 15) return `Your loudness changes rapidly (spiky). It can sound tense or uneven. Try a steadier “radio voice” with controlled emphasis on only key items.`;
            if (stressPeaks < 7) return `Your loudness is very steady. This is usually clear, but ensure key items (levels, headings) still get slight emphasis.`;
            return `Your loudness variation is moderate, which usually sounds natural and clear on RT.`;
          }

          case "SNR proxy (avg)": {
            if (!isFinite(snr)) return "Noise level could not be computed.";
            if (snr < 25) return `Background noise is high (SNR ~${fmt(snr,1)} dB). Expect ASR errors and reduced intelligibility. Improve headset seal and reduce room noise.`;
            if (snr < 35) return `Noise is noticeable (SNR ~${fmt(snr,1)} dB). It should work, but clearer mic technique will help.`;
            return `Noise level is good (SNR ~${fmt(snr,1)} dB). Audio conditions should not be limiting your clarity.`;
          }

          case "Spectral centroid (avg)": {
            if (!isFinite(centroid)) return "Spectral centroid could not be computed.";
            if (centroid < 2000) return `Audio sounds muffled (centroid ~${Math.round(centroid)} Hz). Check mic position, foam cover, and any low-pass filtering.`;
            if (centroid > 4800) return `Audio is very bright/harsh (centroid ~${Math.round(centroid)} Hz). Check for hiss, sibilance, or aggressive noise suppression.`;
            return `Brightness is in a normal range (centroid ~${Math.round(centroid)} Hz).`;
          }

          case "Spectral rolloff (avg)": {
            if (!isFinite(rolloff)) return "Spectral rolloff could not be computed.";
            if (rolloff < 4200) return `High-frequency detail seems low (rolloff ~${Math.round(rolloff)} Hz). Consonants may be less distinct; re-check mic distance and headset quality.`;
            if (rolloff > 8500) return `Very high high-frequency content (rolloff ~${Math.round(rolloff)} Hz). If speech sounds sharp, reduce treble/EQ or check clipping.`;
            return `High-frequency detail is reasonable (rolloff ~${Math.round(rolloff)} Hz), supporting consonant clarity.`;
          }

          case "Zero Crossing Rate (avg)": {
            if (!isFinite(zcr)) return "ZCR could not be computed.";
            if (zcr < 0.03) return `Speech is on the dull side (ZCR ~${fmt(zcr,4)}). Consonants may be softened; check mic placement and filtering.`;
            if (zcr > 0.10) return `There may be hiss/harshness (ZCR ~${fmt(zcr,4)}). Check for clipping, mic rubbing noise, or overly high gain.`;
            return `ZCR is in a normal range (ZCR ~${fmt(zcr,4)}), suggesting acceptable clarity.`;
          }

          case "Accent impact index (avg)": {
            if (!isFinite(accent.accent_impact_index_avg)) return "Accent proxy could not be computed.";
            const idx = accent.accent_impact_index_avg;
            if (idx < 35) return `Accent influence on RT-style rhythm/intonation is low. Your delivery is close to the expected ICAO cadence.`;
            if (idx < 65) return `Accent influence is moderate. This usually means rhythm/intonation sometimes differs from ICAO-style delivery, but it is coachable. Focus on numbers, stress, and flat readback endings.`;
            return `Accent influence is high. Expect more ASR mistakes and occasional clarity issues. Training focus: standard RT stress patterns, slower-but-steady cadence, and crisp consonants.`;
          }

          default:
            return ""; // no extra assessment
        }
      }

      // Keep page from overflowing.
      if (y > pageHeight - 40) {
        pdf.addPage();
        y = 18;
      }
      pdf.setFont("helvetica", "bold");
      pdf.text(label + ":", margin, y);
      pdf.setFont("helvetica", "normal");
      pdf.text(String(value), margin + 70, y);
      y += 5;

      // Add a short, value-specific interpretation (plain English).
      const assessment = assessmentForLabel(label);
      const combinedExplain = assessment ? (explain + " " + "Your result: " + assessment) : explain;

      const explLines = pdfWrappedLines(pdf, combinedExplain, maxWidth);
      pdf.setFont("helvetica", "italic");
      for (const line of explLines) {
        pdf.text(line, margin, y);
        y += 4.5;
      }
      pdf.setFont("helvetica", "normal");
      y += 3;
    }

    // -------------------------------------------------------------------------
    // SECTION 1: Temporal & Fluency (high value)
    // -------------------------------------------------------------------------
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.text("1) Temporal & Fluency Metrics", margin, y);
    y += 7;
    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");

    writeMetricBlock(
      "Voiced time (total)",
      `${Math.round(summary.voiced_time_ms_total)} ms`,
      "Total time where speech energy is detected. Low voiced time with many pauses often indicates hesitation or uncertainty during RT readbacks."
    );

    writeMetricBlock(
      "Silence time (total)",
      `${Math.round(summary.silence_time_ms_total)} ms`,
      "Total silent time inside transmissions. High silence time or frequent long silences disrupts controller–pilot rhythm and reduces perceived confidence."
    );

    writeMetricBlock(
      "Speech ratio (avg)",
      fmt(summary.speech_ratio_avg * 100, 0) + "%",
      "Voiced / total time. A low ratio suggests too many pauses or fragmented delivery."
    );

    writeMetricBlock(
      "Pauses (total / long)",
      `${Math.round(summary.pause_count_total)} / ${Math.round(summary.long_pause_count_total)} (>700ms)`,
      "Long pauses are a strong indicator of planning hesitation or poor phrase recall. ICAO RT favors fluent, continuous delivery."
    );

    writeMetricBlock(
      "Mean pause (avg)",
      fmt(summary.mean_pause_ms_avg, 0) + " ms",
      "Average silent gap length. Short, rare pauses can be natural chunking; long average pauses suggest disfluency."
    );

    writeMetricBlock(
      "Speech rate (avg)",
      fmt(summary.words_per_minute_avg, 0) + " WPM",
      "Speed of delivery excluding pauses. Too slow implies uncertainty; too fast risks clipping and intelligibility loss. Typical RT comfort band is ~120–160 WPM."
    );

    writeMetricBlock(
      "Disfluencies (fillers / repetitions)",
      `${Math.round(summary.filler_count_total)} / ${Math.round(summary.repetition_count_total)}`,
      "Fillers (um/uh) and immediate repetitions indicate cognitive load or stress. In RT, they should be minimized unless operationally necessary."
    );

    // -------------------------------------------------------------------------
    // SECTION 2: Prosody (pitch / confidence)
    // -------------------------------------------------------------------------
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.text("2) Prosodic Metrics (Pitch & Loudness)", margin, y);
    y += 7;
    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");

    writeMetricBlock(
      "Pitch mean (avg)",
      isFinite(summary.f0_mean_hz_avg) ? fmt(summary.f0_mean_hz_avg, 0) + " Hz" : "n/a",
      "Average fundamental frequency (F0). Used mainly to detect intonation patterns and pitch stability; not used to identify the speaker."
    );

    writeMetricBlock(
      "Pitch range (avg)",
      isFinite(summary.f0_range_hz_avg) ? fmt(summary.f0_range_hz_avg, 0) + " Hz" : "n/a",
      "Pitch variation. Very flat can sound monotone; very wide can indicate nervousness or non-standard intonation patterns that reduce RT clarity."
    );

    writeMetricBlock(
      "End-of-utterance pitch trend (avg)",
      isFinite(summary.final_f0_slope_avg) ? fmt(summary.final_f0_slope_avg, 1) + " Hz/s" : "n/a",
      "Positive trend suggests rising intonation (questioning tone). Readbacks should typically end flat or slightly falling to sound confident."
    );

    writeMetricBlock(
      "Loudness consistency (RMS avg)",
      fmt(summary.rms_mean_avg, 4),
      "Average RMS energy (proxy for loudness). Very low indicates weak mic technique; very high can indicate clipping risk. Consistent level improves intelligibility."
    );

    writeMetricBlock(
      "Stress peaks rate (avg)",
      fmt(summary.stress_peaks_per_second_avg, 2) + " peaks/s",
      "How often loudness spikes occur during voiced speech. Spiky delivery can reflect stress or over-emphasis; smoother energy is typically clearer for RT."
    );

    // -------------------------------------------------------------------------
    // SECTION 3: Clarity & Noise Proxies
    // -------------------------------------------------------------------------
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.text("3) Clarity & Noise Proxies", margin, y);
    y += 7;
    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");

    writeMetricBlock(
      "SNR proxy (avg)",
      fmt(summary.snr_proxy_db_avg, 1) + " dB",
      "Estimated voiced-vs-silence energy difference. Low SNR proxy suggests room noise, poor headset isolation, or mic gain issues that increase ASR errors."
    );

    writeMetricBlock(
      "Spectral centroid (avg)",
      fmt(summary.spectral_centroid_mean_hz_avg, 0) + " Hz",
      "Brightness proxy. Too low can mean muffled speech; too high can mean hiss/harshness. Helps diagnose mic distance, EQ, or clipping."
    );

    writeMetricBlock(
      "Spectral rolloff (avg)",
      fmt(summary.spectral_rolloff_mean_hz_avg, 0) + " Hz",
      "High rolloff usually indicates more high-frequency consonant detail; low rolloff can indicate loss of consonant clarity (muffled audio)."
    );

    writeMetricBlock(
      "Zero Crossing Rate (avg)",
      fmt(summary.zcr_mean_avg, 4),
      "High ZCR can indicate hiss/clipping or strong fricatives; very low can indicate dull/filtered audio. Used as a quick clarity proxy."
    );

    // -------------------------------------------------------------------------
    // SECTION 4: Accent influence summary (defensible, non-identifying)
    // -------------------------------------------------------------------------
    if (includeAccent) {
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(12);
      pdf.text("4) Accent Influence (Proxy) Summary", margin, y);
      y += 7;
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");

      const accentText = isFinite(accent.accent_impact_index_avg)
        ? `${accent.accent_impact_index_avg}/100 (${accent.accent_category})`
        : "n/a";

      writeMetricBlock(
        "Accent impact index (avg)",
        accentText,
        "A coaching-oriented index estimating how much rhythm + intonation patterns differ from ICAO-style reference cadence. This is not an accent identity classifier."
      );
    }

    // -------------------------------------------------------------------------
    // FINAL SUMMARY PARAGRAPH
    // -------------------------------------------------------------------------
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.text("5) Overall Interpretation", margin, y);
    y += 7;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);

    // Create a human-friendly summary that describes how the speech likely sounded.
    function overallNarrative() {
      const totalMs = (summary.voiced_time_ms_total || 0) + (summary.silence_time_ms_total || 0);
      const totalSec = totalMs > 0 ? totalMs / 1000 : NaN;
      const totalMin = totalSec > 0 ? totalSec / 60 : NaN;

      const speechRatioPct = isFinite(summary.speech_ratio_avg) ? Math.round(summary.speech_ratio_avg * 100) : NaN;
      const wpm = summary.words_per_minute_avg;
      const meanPause = summary.mean_pause_ms_avg;
      const longPauses = summary.long_pause_count_total || 0;
      const pauses = summary.pause_count_total || 0;

      const longPausesPerMin = (isFinite(totalMin) && totalMin > 0) ? (longPauses / totalMin) : NaN;

      const f0Slope = summary.final_f0_slope_avg;
      const snr = summary.snr_proxy_db_avg;

      // 1) "How it sounded" (subjective but defensible: derived from measurable signals)
      const howItSounded = [];
      if (isFinite(wpm)) {
        if (wpm < 110) howItSounded.push("a little slow and careful");
        else if (wpm > 175) howItSounded.push("a bit rushed");
        else howItSounded.push("at a good, steady pace");
      }

      if (isFinite(speechRatioPct)) {
        if (speechRatioPct < 60) howItSounded.push("with noticeable stop-start gaps");
        else if (speechRatioPct < 72) howItSounded.push("with a few pauses that break the flow");
        else howItSounded.push("with mostly continuous flow");
      }

      if (isFinite(f0Slope)) {
        if (f0Slope > 20) howItSounded.push("and sometimes ended with a rising tone that can sound like a question");
        else if (f0Slope < -20) howItSounded.push("and ended with a confident, slightly falling tone");
        else howItSounded.push("and ended fairly flat, which is good for readbacks");
      }

      // 2) Biggest coaching priorities (keep it practical)
      const priorities = [];
      if (isFinite(longPausesPerMin) && longPausesPerMin >= 4) priorities.push("reduce long pauses by planning the full readback before keying the mic");
      if (isFinite(wpm) && wpm < 110) priorities.push("increase pace slightly toward 120–160 WPM while keeping numbers crisp");
      if (isFinite(wpm) && wpm > 175) priorities.push("slow down to 120–160 WPM and separate numbers clearly");
      if (isFinite(speechRatioPct) && speechRatioPct < 60) priorities.push("connect phrases into 2–3 clean chunks instead of many small fragments");
      if (isFinite(f0Slope) && f0Slope > 20) priorities.push("finish readbacks flat or slightly down on the final word (avoid question-like endings)");
      if (isFinite(snr) && snr < 25) priorities.push("improve headset fit and mic distance to reduce background noise");

      // If nothing triggered, still give useful coaching
      if (!priorities.length) priorities.push("keep the same steady cadence, and focus on consistent mic distance and crisp pronunciation of numbers and call-signs");

      // 3) Accent note (non-identifying)
      const accentLine =
        (includeAccent && accent && isFinite(accent.accent_impact_index_avg))
          ? `Accent influence (proxy) is ${accent.accent_category.toLowerCase()} (${accent.accent_impact_index_avg}/100). This is about RT-style rhythm/intonation, not accent identity.`
          : "";

      return [
        `How it likely sounded: Your RT delivery was ${howItSounded.join(", ")}.`,
        `What to improve next: ${priorities.map((p, i) => `(${i + 1}) ${p}`).join(" ") }.`,
        accentLine,
        `These comments are generated from measurable timing, pitch, and clarity cues in the recorded audio, and are meant for coaching and training feedback.`
      ].filter(Boolean).join(" ");
    }

    const overall = overallNarrative();
const overallLines = pdfWrappedLines(pdf, overall, maxWidth);
    for (const line of overallLines) {
      if (y > pageHeight - 20) { pdf.addPage(); y = 18; }
      pdf.text(line, margin, y);
      y += 5;
    }
  };

})();
