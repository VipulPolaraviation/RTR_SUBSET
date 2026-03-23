// ---- TTS queue to force sequential playback ----
let __ttsQueue = Promise.resolve();

function say(textToSpeak, voiceToUse, pitch = null, rate = null, options = {})
{
  console.log("Say Function Started");
  console.log(voiceToUse);
  
  const { onStart = null } = options || {};
  
  // Determine the message to show
  const txMessage = (voiceToUse == gbl_voice_captain || voiceToUse == gbl_voice_CABINCREW) 
    ? '' 
    : 'ATC Tx Coming In....';
  
  // build an object for passing pitch, rate, and callback forward
  const mergedOptions = { pitch, rate, onStart };
  
  __ttsQueue = __ttsQueue
    .then(() => {
      // ✅ Set message RIGHT BEFORE speaking
      document.getElementById('TxMsg').textContent = txMessage;
      return __speakOnce(textToSpeak, voiceToUse, mergedOptions);
    })
    .then(() => {
      // ✅ Clear message AFTER speaking completes (optional)
      if (txMessage !== '') {
        document.getElementById('TxMsg').textContent = '';
      }
    })
    .catch(err => {
      console.error("TTS error:", err);
      document.getElementById('TxMsg').textContent = 'ATC Tx Error';
    });
    
  return __ttsQueue;
}

/* function say(textToSpeak, voiceToUse, pitch = null, rate = null, options = {})
{
  console.log("Say Function Started");
  console.log(voiceToUse);
  if (voiceToUse == gbl_voice_captain || voiceToUse == gbl_voice_CABINCREW){
    document.getElementById('TxMsg').textContent = '';
  } else {
    document.getElementById('TxMsg').textContent = 'ATC Tx Coming In....';
  }
  const { onStart = null } = options || {};
  // build an object for passing pitch, rate, and callback forward
  const mergedOptions = { pitch, rate, onStart };

  __ttsQueue = __ttsQueue
    .then(() => __speakOnce(textToSpeak, voiceToUse, mergedOptions))
    .catch(err => {
      console.error("TTS error:", err);
    });

  return __ttsQueue;
} */


async function __speakOnce(textToSpeak, voiceToUse, { onStart=null, pitch=null, rate=null } = {}) {
  const GOOGLE_CLOUD_API_KEY = "AIzaSyAAoVLdJ1CxI3u0cYUlCrdTRkceMv9sSCw";
  const languageCode = voiceToUse.slice(0, 5);
  const apiUrl = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${GOOGLE_CLOUD_API_KEY}`;

  const finalTextInput = textToSpeak.replace(/\b0\b/g, "zero");

  console.log("Google Speech Requested");
  // Build audioConfig while gracefully ignoring legacy (1,1) “defaults”
  const audioConfig = { audioEncoding: "MP3" };
  // speakingRate: only include if not default (1)
  if (typeof rate === "number" && isFinite(rate) && rate !== 1) {
    audioConfig.speakingRate = rate;
  }
  // pitch: only include if not 0 or 1 (some voices reject pitch entirely)
  if (typeof pitch === "number" && isFinite(pitch) && pitch !== 0 && pitch !== 1) {
    audioConfig.pitch = pitch;
  }

  // Small helper to perform a synth request with current audioConfig
  const synthesize = async () => {
    const body = {
      input: { text: finalTextInput },
      voice: { languageCode, name: voiceToUse },
      audioConfig
    };
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    let payload = null;
    try { payload = await res.json(); } catch {}
    if (!res.ok) {
      const msg = payload?.error?.message || `HTTP ${res.status}`;
      throw new Error(msg);
    }
    return payload;
  };

  let data;
  try {
    data = await synthesize();
  } catch (e) {
    // If the server complains about pitch, retry once without pitch
    if (String(e.message).toLowerCase().includes("pitch")) {
      delete audioConfig.pitch;
      data = await synthesize();
    } else {
      throw new Error(`API Error: ${e.message}`);
    }
  }

  if (!data?.audioContent) throw new Error("No audio content received from TTS API.");

  const audio = new Audio(`data:audio/mp3;base64,${data.audioContent}`);
  audio.preload = "auto";

  // Start playback (if blocked by autoplay policy, this may reject)
  await audio.play();

  // Fire your UI hook exactly when playback starts
  if (typeof onStart === "function") {
    try { onStart(); } catch (err) { console.warn("onStart threw:", err); }
  }

  // Resolve only after playback ends
  await new Promise((resolve, reject) => {
    const onEnded = () => { cleanup(); resolve(); };
    const onError = () => { cleanup(); reject(new Error("Audio playback failed.")); };
    const cleanup = () => {
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
    audio.addEventListener("ended", onEnded, { once: true });
    audio.addEventListener("error", onError, { once: true });
  });
  console.log("Google Speech Done")
  document.getElementById('TxMsg').textContent = '';
}







/* THESE ARE THE VOICES *****************************************************************
var gbl_voice_captain = "Microsoft David - English (United States)";
var gbl_voice_DEP_DEL = "Microsoft Ravi - English (India)";
var gbl_voice_DEP_GRD = "Microsoft Richard - English (Canada)";
var gbl_voice_DEP_TWR = "Microsoft Linda - English (Canada)";
var gbl_voice_DEP_APP = "Microsoft Mark - English (United States)";
var gbl_voice_DEP_CRTL = "Microsoft James - English (Australia)";
var gbl_voice_DEST_CRTL = "Microsoft Catherine - English (Australia)";
var gbl_voice_DEST_APP = "Microsoft Richard - English (Canada)";
var gbl_voice_DEST_TWR = "Microsoft Linda - English (Canada)";
var gbl_voice_DEST_GRD = "Microsoft Ravi - English (India)";
var gbl_voice_CABINCREW = "Microsoft Hazel - English (United Kingdom)";
var gbl_voice_Calling = "Microsoft George - English (United Kingdom)";
var gbl_voice_Relay = "Microsoft Heera - English (India)";
var gbl_voice_rndAircraft = "Microsoft Heera - English (India)";
******************************************************************************************/
// captains voice = 'Microsoft David - English (United States)'

/// ORIGINAL SAY FUNCTION 12AUG25 REPLACED BY NEW SAY FUNCTION TO USE BING VOICES IF AVAIALBLE

/* function say(text, voiceName, pitch, rate) {
  const synth = window.speechSynthesis;
  const utterThis = new SpeechSynthesisUtterance(text);
  const voices = synth.getVoices();
  let selectedVoice = null;

  for (let i = 0; i < voices.length; i++) {
    if (voices[i].name === voiceName) {
      selectedVoice = voices[i];
      break;
    }
  }

  if (!selectedVoice) {
    alert("Loading Voices........ Standby");
    return;
  }

  utterThis.voice = selectedVoice;
  utterThis.pitch = pitch;
  utterThis.rate = rate;

      synth.speak(utterThis);
} */

// END OF OLD VOICE FUNCTION CHNAGED ON 12AUG25









// THIS NEW SAY FUNCTION ADDED ON 24AUG25**************TO ALLOW EDGE VOICES, REPLACES SIMPLE ONE ABOVE **************

/* function say(text, voiceName, pitch = 1, rate = 1) {
  const synth = window.speechSynthesis;

  // Singleton state to persist across calls without changing your globals.
  const VM = (function () {
    if (window.__VoiceMgr2) return window.__VoiceMgr2;

    const mgr = {
      voices: [],
      lastVoicesFetch: 0,
      userGestured: false,
      gestureHooked: false,

      // Map your Windows voices -> preferred Bing Online (Natural) alternatives.
      windowsToBingMap: {
        "Microsoft David - English (United States)": "Microsoft William Online (Natural) - English (Australia)",
        "Microsoft Ravi - English (India)": "Microsoft Prabhat Online (Natural) - English (India)",
        "Microsoft Richard - English (Canada)": "Microsoft Liam Online (Natural) - English (Canada)",
        "Microsoft Linda - English (Canada)": "Microsoft Clara Online (Natural) - English (Canada)",
        "Microsoft Mark - English (United States)": "Microsoft Andrew Online (Natural) - English (United States)",
        "Microsoft James - English (Australia)": "Microsoft Ryan Online (Natural) - English (United Kingdom)",
        "Microsoft Catherine - English (Australia)": "Microsoft Natasha Online (Natural) - English (Australia)",
        "Microsoft Hazel - English (United Kingdom)": "Microsoft Libby Online (Natural) - English (United Kingdom)",
        "Microsoft George - English (United Kingdom)": "Microsoft Thomas Online (Natural) - English (United Kingdom)",
        "Microsoft Heera - English (India)": "Microsoft Neerja Online (Natural) - English (India)"
      },

      updateVoices() {
        const now = Date.now();
        // Throttle to avoid spamming getVoices on rapid calls.
        if (now - this.lastVoicesFetch > 200) {
          this.voices = synth.getVoices() || [];
          this.lastVoicesFetch = now;
        }
        return this.voices;
      },

      hasNaturalVoices() {
        return (this.voices || []).some(v => / Online \(Natural\) - /.test(v.name));
      },

      pickBestName(requestedWindowsName) {
        // If we already see Natural voices, try the mapped one.
        if (this.hasNaturalVoices()) {
          const mapped = this.windowsToBingMap[requestedWindowsName];
          if (mapped && this.voices.some(v => v.name === mapped)) return mapped;
        }
        // Otherwise stick with the requested Windows voice name for now.
        return requestedWindowsName;
      },

      ensureGestureHook() {
        if (this.gestureHooked) return;
        const replayFromGesture = () => {
          this.userGestured = true;
          window.removeEventListener("pointerdown", replayFromGesture, true);
          window.removeEventListener("keydown", replayFromGesture, true);
          window.removeEventListener("touchstart", replayFromGesture, true);
          this.gestureHooked = false;

          // If something was blocked, we’ll fire a silent priming utterance to wake TTS,
          // then any subsequent say() calls will speak in Natural voices if available.
          try {
            const u = new SpeechSynthesisUtterance(" ");
            u.volume = 0; // inaudible prime
            synth.speak(u);
          } catch (_) {}
        };
        window.addEventListener("pointerdown", replayFromGesture, true);
        window.addEventListener("keydown", replayFromGesture, true);
        window.addEventListener("touchstart", replayFromGesture, true);
        this.gestureHooked = true;
      }
    };

    // Keep voice list fresh as Edge sometimes adds Natural voices later.
    synth.addEventListener("voiceschanged", () => {
      VM.updateVoices();
    });

    window.__VoiceMgr2 = mgr;
    return mgr;
  })();

  // --- main flow ---
  VM.updateVoices();
  VM.ensureGestureHook();

  const utter = new SpeechSynthesisUtterance(text);
  utter.pitch = pitch;
  utter.rate = rate;

  // Choose the best available voice name right now.
  const chosenName = VM.pickBestName(voiceName);
  const voicesNow = VM.updateVoices();
  const selected =
    voicesNow.find(v => v.name === chosenName) ||
    voicesNow.find(v => v.name === voiceName); // fallback to requested Windows voice
  if (selected) utter.voice = selected;

  // Detect if playback gets blocked and retry on first user gesture.
  let started = false;
  const onStart = () => { started = true; cleanup(); };
  const onEnd = () => { cleanup(); };
  const cleanup = () => {
    utter.removeEventListener("start", onStart);
    utter.removeEventListener("end", onEnd);
    utter.removeEventListener("error", onEnd);
  };
  utter.addEventListener("start", onStart);
  utter.addEventListener("end", onEnd);
  utter.addEventListener("error", onEnd);

  // Speak immediately. If Natural voice isn’t ready yet, this guarantees you still hear audio.
  synth.speak(utter);

  // After a short delay, if nothing started (first-run block), prep a gesture retry.
  setTimeout(() => {
    if (!started) {
      // Likely blocked by autoplay policy. We’ll retry automatically when the user interacts.
      // (The gesture hook is already armed above.)
      // Optional: log once to help debugging
      if (!window.__loggedEdgeFirstRunBlock) {
        console.warn("TTS: First run may be blocked; will retry after first user interaction.");
        window.__loggedEdgeFirstRunBlock = true;
      }
    }
  }, 180);
} */


// END OF NEW SAY FUNCTION ON 24AUG25

