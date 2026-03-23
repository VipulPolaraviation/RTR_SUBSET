// GLOBAL PARAMETERS FOR FLIGHT
var gbl_CALLSIGN = "";
var gbl_AIRCRAFT = "";
var gbl_CLASS = "";
var gbl_WAKE = "";
var gbl_RULES = "";
var gbl_EQUIPMENT = "";
var gbl_DEP_AF = "";
var gbl_DEP_CS = "";
var gbl_DEST_AF = "";
var gbl_DEST_CS = "";
var gbl_ROUTE = "";
var gbl_COURSE_WPT_1 = "";
var gbl_RTE_WPT_1 = "";
var gbl_COURSE_WPT_2 = "";
var gbl_RTE_WPT_2 = "";
var gbl_COURSE_WPT_FIR = "";
var gbl_RTE_WPT_FIR = "";
var gbl_COURSE_WPT_3 = "";
var gbl_RTE_WPT_3 = "";
var gbl_COURSE_WPT_3 = "";
var gbl_RTE_WPT_4 = "";
var gbl_ALTERNATE = "";
var gbl_FLTLEV = "";
var gbl_DEP_DEL = "";
var gbl_DEP_GRD = "";
var gbl_DEP_TWR = "";
var gbl_DEP_APP = "";
var gbl_DEP_FIR = "";
var gbl_DEST_FIR = "";
var gbl_DEST_APP = "";
var gbl_DEST_TWR = "";
var gbl_DEST_GRD = "";
var gbl_HF_PRI = "";
var gbl_HF_SEC = "";
var gbl_HF_SELCAL = "";
var gbl_DESPATCH = "";
var gbl_TCAS_CODE = "";

// GLOBAL PARAMETERS FOR FLIGHT PLAN LOADING IN SKYVECTOR
// the string
var gbl_Skyvector_Prefix =
  "https://skyvector.com/?ll=24,75&chart=302&zoom=11&fpl=";
				//https://skyvector.com/api/navlog?fpl=%20VABB%20SRD%20AAU%20G450%20NNP%20W108%20RRP%20W160%20JRS%20VECC	FOR NAVCARD POPUP/DOWNLOAD
//THIS IS PREFIX FOR MAKING A NAVCARD DOWNLOAD
var gbl_skyvector_navcard_prefix = "https://skyvector.com/api/navlog?fpl=";
// gbl_NAVCARD will be used by the flight plan div call for opening the desired window
var gbl_NAVCARD = "";

// gbl_flightplan will be used by the flight plan div call for opening the desired window
var gbl_FLIGHTPLAN = "";

// PARAMETERS FOR FLIGHT DISPLAY ( I.E WHICH PART OF FLIGHT)
var gbl_flt_disp = [
  "png/fp_bay.png",
  "png/fp_taxy.png",
  "png/fp_takeoff.png",
  "png/fp_climb.png",
  "png/fp_cruise.png",
  "png/fp_descent.png",
  "png/fp_approach.png",
  "png/fp_landing.png",
  "png/fp_goaround.png",
];

var gbl_event = [
  "img/event_1.jpg",
  "img/event_1.jpg",
  "img/event_2.jpg",
  "img/event_3.jpg",
  "img/event_4.jpg",
  "img/event_5.jpg",
  "img/event_6.jpg",
  "img/event_7.jpg",
  "img/event_8.jpg",
  "img/event_9.jpg",
  "img/event_10.jpg",
];

// FLIGHT PROGRESS parameter to be changed for each phase of flight
var gbl_flt_disp_index = 0;

// GLOBAL VARIABLES FOR THE INSTUMENT PANEL INITIAL PARAMS FOR THE INST AT START OF FLIGHT 
var gbl_InstPanelType = "6Pack"; // or '6Pack'
var gbl_avionics_pitch = 0;
var gbl_avionics_roll = 0;
var gbl_avionics_heading = 360;
var gbl_avionics_altitude = 0;
var gbl_avionics_airspeed = 0;
var gbl_avionics_selectedAltitude = 5000;
var gbl_avionics_verticalSpeed = 0;
var gbl_avionics_groundSpeed = 0;
var gbl_avionics_qnh = 1013.2;
var gbl_avionics_speedBar = [220, 240, 260, 280];
//********************************************
// GLOBAL VARIABLES FOR THE WX PANEL
var gbl_warnings = [];
var gbl_wx_panel_color = "90-#f6e101-#f67501";
// SET gbl_warningtype by randon number when PROCEED BUTTON IS CLICKED
var gbl_warningtype = 12;

var gbl_emergency = [
  "ENG",
  "BATT",
  "FIRE",
  "GENE",
  "HYD",
  "RADIO",
  "ELECT",
  "APU",
  "PRESS",
  "OIL",
  "TCAS",
  "FUEL",
];

//old values of radio freq for resetting
var old_vhf1_freq;
var old_vhf2_freq;
var old_hf_freq;

// PARAMETERS FOR COMMS SETUP FOR EACH TEST QUESTION
 var gbl_radio_req = "VHF1";
 var gbl_sqawk_change1 = ""; //Squawk Change Given in Q.07
 var gbl_sqawk_change2 = ""; //Squawk Correction Given in Q.07
 var gbl_RadioPanel_NotSet_Errors = 0 ;
 var gbl_InternationalGuard_Monitoring = "";
 var gbl_SayAgainUsed = 0;
//********************************************
//GLOBAL VARIABLES FOR MAP DISPLAY
var gbl_map_paper;
var gbl_next_wpt_num = 2; // at start the first and second wpts are shown
var gbl_curr_wpt_txt; // name of wpt going to now
var gbl_next_wpt_txt; // name of next wpt
var gbl_curr_trk; // Track to current wpt
var gbl_next_trk; // Track to next wpt
var gbl_next_trk_diff = "R"; // if nest track is left of current track = "L" if right = "R"

var gbl_weather_wx = "Y"; // is weather active and to be displayed
var gbl_wx_cloud_type =""; // type of clouds to show
var gbl_tcas_wx = "Y"; // is tcas warning to be displayed
var gbl_windshear_wx = "Y"; // is windshear warning to be displayed

var gbl_tcas_active = "Y"; // is TCAS traffic active

var gbl_animate_tcas = "Y"; //whether to animate the tcas

//GLOBAL VARIABLES FOR COMMS DISPLAY
var lcdvhf1;
var gbl_VHF1_FreqSet = "111.1";
var gbl_VHF1_OnOff = "OFF";
var gbl_VHF1_VolSet = 50;
var gbl_VHF1_TxSel = "OFF";

var lcdvhf2;
var gbl_VHF2_FreqSet = "111.1";
var gbl_VHF2_OnOff = "OFF";
var gbl_VHF2_VolSet = 50;
var gbl_VHF2_TxSel = "OFF";

var lcdhf;
var gbl_HF_FreqSet = "11500";
var gbl_HF_OnOff = "OFF";
var gbl_HF_VolSet = 50;
var gbl_HF_TxSel = "OFF";

var gbl_SELCAL = "OFF";
//var gbl_TCAS_CODE = 2000;
var gbl_TCAS_Mode = "OFF";
var gbl_TCAS_Ident = "OFF";

var gbl_PTT = "OFF";
var gbl_INTCOM = "OFF";
var gbl_SIT_RESET = "OFF";

// GLOBAL VARIABLES FOR THE FLIGHT SITUATIONS
var gbl_RndFltPlan;
var gbl_SitOnOff = "ON";

var gbl_CurrLevel = "";
var gbl_CurrHeading = 0;
var gbl_CurrSpeed = 0;
var gbl_WxDist = "";
var gbl_WxLeftRight = "";
// Global Transcript LastExpectedCall Addition Parameter
gbl_Report ="";

// Question Bias for Fixing Semantic Scoring Errors
gbl_QuestionBias = 0;

//TCAS Transponder Not Set
var gbl_TCAS_Mode_NotSet = 0;
//note gbl_CALLSIGN is already defined

// GOOGLE TTS VOICES
// Use any names from the list in the function comment:
  var gbl_voice_captain   = "en-IN-Chirp3-HD-Algieba";     // deep/authoritative ATC
  var gbl_voice_DEP_DEL   = "en-IN-Chirp3-HD-Zubenelgenubi"; //en-IN-Chirp3-HD-Charon
  var gbl_voice_DEP_GRD   = "en-IN-Chirp3-HD-Zubenelgenubi";
  var gbl_voice_DEP_TWR   = "en-IN-Chirp3-HD-Vindemiatrix";
  var gbl_voice_DEP_APP   = "en-IN-Chirp3-HD-Algenib";
  var gbl_voice_DEP_CRTL  = "en-IN-Chirp3-HD-Enceladus";
  var gbl_voice_DEST_CRTL = "en-IN-Chirp3-HD-Callirrhoe";
  var gbl_voice_DEST_APP  = "en-IN-Chirp3-HD-Zephyr";
  var gbl_voice_DEST_TWR  = "en-IN-Chirp3-HD-Despina";
  var gbl_voice_DEST_GRD  = "en-IN-Chirp-HD-O";
  var gbl_voice_CABINCREW = "en-IN-Chirp3-HD-Vindemiatrix";
  var gbl_voice_Calling   = "en-IN-Chirp3-HD-Sadachbia";
  var gbl_voice_Relay     = "en-IN-Chirp-HD-D";
  var gbl_voice_rndAircraft = "en-IN-Chirp3-HD-Algenib";
  var gbl_voice_ATIS ="en-IN-Neural2-D"; // en-IN-Chirp3-HD-Erinome

  // Put your API key in one place (replace later with a server proxy for security).
window.gbl_GEMINI_API_KEY = "AIzaSyAAoVLdJ1CxI3u0cYUlCrdTRkceMv9sSCw";

// window.gbl_GEMINI_API_KEY = "AQ.Ab8RN6L2iZ93x7MbNasKMTpR8VCstNw5iZ1GBcIXJeVPaq7-9g";

// window.gbl_GEMINI_API_KEY = "AIzaSyCM5ONJxqpqyjoz0PK7kaMDAR2MMXae7ng";

// For Windows Voices ********************************************

/* var gbl_voice_captain = "Microsoft David - English (United States)";
var gbl_voice_DEP_DEL = "Microsoft Ravi - English (India)";
var gbl_voice_DEP_GRD = "Microsoft Richard - English (Canada)";
var gbl_voice_DEP_TWR = "Microsoft Linda - English (Canada)";
var gbl_voice_DEP_APP = "Microsoft Mark - English (United States)";
var gbl_voice_DEP_CRTL = "Microsoft James - English (Australia)";
var gbl_voice_DEST_CRTL = "Microsoft Catherine - English (Australia)";
var gbl_voice_DEST_APP = "Microsoft Richard - English (Canada)";
var gbl_voice_DEST_TWR = "Microsoft Linda - English (Canada)";
var gbl_voice_DEST_GRD = "Microsoft Ravi - English (India)";
var gbl_voice_CABINCREW = "Microsoft Zira - English (United States)";
var gbl_voice_Calling = "Microsoft George - English (United Kingdom)";
var gbl_voice_Relay = "Microsoft Heera - English (India)";
var gbl_voice_rndAircraft = "Microsoft Heera - English (India)"; */

// END OF OLD WINDOWS VOICES**************************************


const selectVoiceMale = [
  "Microsoft William Online (Natural) - English (Australia)",
  "Microsoft Liam Online (Natural) - English (Canada)",
  "Microsoft Prabhat Online (Natural) - English (India)",
  "Microsoft Connor Online (Natural) - English (Ireland)",
  "Microsoft Mitchell Online (Natural) - English (New Zealand)",
  "Microsoft AndrewMultilingual Online (Natural) - English (United States)",
  "Microsoft BrianMultilingual Online (Natural) - English (United States)",
  "Microsoft Andrew Online (Natural) - English (United States)",
  "Microsoft Brian Online (Natural) - English (United States)",
  "Microsoft Ryan Online (Natural) - English (United Kingdom)",
  "Microsoft Thomas Online (Natural) - English (United Kingdom)",
  "Microsoft Christopher Online (Natural) - English (United States)",
  "Microsoft Eric Online (Natural) - English (United States)",
  "Microsoft Guy Online (Natural) - English (United States)",
  "Microsoft Roger Online (Natural) - English (United States)",
  "Microsoft Steffan Online (Natural) - English (United States)"
  ];
  
  const selectVoiceFemale = [
    "Microsoft Natasha Online (Natural) - English (Australia)",
    "Microsoft Clara Online (Natural) - English (Canada)",
    "Microsoft Neerja Online (Natural) - English (India)",
    "Microsoft Emily Online (Natural) - English (Ireland)",
    "Microsoft Molly Online (Natural) - English (New Zealand)",
    "Microsoft AvaMultilingual Online (Natural) - English (United States)",
    "Microsoft EmmaMultilingual Online (Natural) - English (United States)",
    "Microsoft Ava Online (Natural) - English (United States)",
    "Microsoft Emma Online (Natural) - English (United States)",
    "Microsoft Libby Online (Natural) - English (United Kingdom)",
    "Microsoft Maisie Online (Natural) - English (United Kingdom)",
    "Microsoft Sonia Online (Natural) - English (United Kingdom)",
    "Microsoft Ana Online (Natural) - English (United States)",
    "Microsoft Aria Online (Natural) - English (United States)",
    "Microsoft Jenny Online (Natural) - English (United States)",
    "Microsoft Michelle Online (Natural) - English (United States)"
    ];
  

    function RndNum(TillNum) {
      // returns a random number between 1 and TillNum
        return Math.floor((Math.random() * TillNum) + 1);
      }
  
      
    // VOICES FOR NATURAL HUMAN VOICES  
/*     var gbl_voice_captain = "Microsoft Ryan Online (Natural) - English (United Kingdom)";
    var gbl_voice_DEP_DEL = selectVoiceMale[RndNum(16)];
    var gbl_voice_DEP_GRD = selectVoiceFemale[RndNum(16)];
    var gbl_voice_DEP_TWR = selectVoiceMale[RndNum(16)];
    var gbl_voice_DEP_APP = selectVoiceFemale[RndNum(16)];
    var gbl_voice_DEP_CRTL = selectVoiceMale[RndNum(16)];
    var gbl_voice_DEST_CRTL = selectVoiceFemale[RndNum(16)];
    var gbl_voice_DEST_APP = selectVoiceFemale[RndNum(16)];
    var gbl_voice_DEST_TWR = selectVoiceMale[RndNum(16)];
    var gbl_voice_DEST_GRD = selectVoiceFemale[RndNum(16)];
    var gbl_voice_CABINCREW = selectVoiceFemale[RndNum(16)];
    var gbl_voice_Calling = selectVoiceMale[RndNum(16)];
    var gbl_voice_Relay = selectVoiceFemale[RndNum(16)];
    var gbl_voice_rndAircraft = selectVoiceMale[RndNum(16)]; */

/*     var gbl_voice_captain = "Microsoft Ryan Online (Natural) - English (United Kingdom)";
    var gbl_voice_DEP_DEL = "Microsoft Prabhat Online (Natural) - English (India)";
    var gbl_voice_DEP_GRD = "Microsoft Neerja Online (Natural) - English (India)";
    var gbl_voice_DEP_TWR = "Microsoft Ravi - English (India)";
    var gbl_voice_DEP_APP = "Microsoft Heera - English (India)";
    var gbl_voice_DEP_CRTL = "Microsoft Prabhat Online (Natural) - English (India)";
    var gbl_voice_DEST_CRTL = "Microsoft Neerja Online (Natural) - English (India)";
    var gbl_voice_DEST_APP = "Microsoft Prabhat Online (Natural) - English (India)";
    var gbl_voice_DEST_TWR = "Microsoft Heera - English (India)";
    var gbl_voice_DEST_GRD = "Microsoft David - English (United States)";
    var gbl_voice_CABINCREW = "Microsoft EmmaMultilingual Online (Natural) - English (United States)";
    var gbl_voice_Calling = "Microsoft David - English (United States)";
    var gbl_voice_Relay = "Microsoft Heera - English (India)";
    var gbl_voice_rndAircraft = "Microsoft David - English (United States)"; */

// For Google Voices
/* var gbl_voice_captain = "en-GB-Standard-B";
var gbl_voice_DEP_DEL = "en-IN-Standard-C";
var gbl_voice_DEP_GRD = "en-GB-Standard-D";
var gbl_voice_DEP_TWR = "en-US-Standard-E";
var gbl_voice_DEP_APP = "en-IN-Standard-B";
var gbl_voice_DEP_CRTL = "en-GB-Standard-B";
var gbl_voice_DEST_CRTL = "en-US-Standard-E";
var gbl_voice_DEST_APP = "en-GB-Standard-A";
var gbl_voice_DEST_TWR = "en-GB-Standard-D";
var gbl_voice_DEST_GRD = "en-IN-Standard-A";
var gbl_voice_CABINCREW = "en-IN-Standard-D";
var gbl_voice_Calling = "en-US-Standard-E";
var gbl_voice_Relay = "en-US-Standard-A";
var gbl_voice_rndAircraft = "en-IN-Standard-C"; */

// CALLSIGNS OF OTHER AC CALLING FOR MESSAGE RELAY AND RELAY AIRCRAFT
var gbl_Calling_CS = "";
var gbl_Relay_CS = "";


var gbl_callsign_DEP_DEL = "";
var gbl_callsign_DEP_GRD = "";
var gbl_callsign_DEP_TWR = "";
var gbl_callsign_DEP_APP = "";
var gbl_callsign_DEP_FIR = "";
var gbl_callsign_DEST_FIR = "";
var gbl_callsign_DEST_APP = "";
var gbl_callsign_DEST_TWR = "";
var gbl_callsign_DEST_GRD = "";

var gbl_message_atc = "";
var gbl_response1_atc = "";
var gbl_response2_atc = "";

//OTHER RT CALL PARAMETERS (SEE frtovar.js FOR A LIST OF OTHER ARRAYS FOR USE)
var gbl_RTCall_Hdg;
var gbl_RTCall_Speed;
var gbl_RTCall_QNH;
var gbl_RTCall_Wind;
var gbl_RTCall_Level;
var gbl_RTCall_Runway;

// RELATED TO R/T CALLS
var gbl_Question_No = "";
var gbl_Question_RtCall ="";
var gbl_FO_Name ="";
var gbl_Q1_ATC_CS = "";
var gbl_Airfield_Chart = "";
var gbl_RunwayIndexNum;
var gbl_LastCallGiven = "";
var gbl_LastCallGivenForSquawk = "";
var gbl_LastExpectedResponseFromPilot = "";
var gbl_af_layout_file = "";
var gbl_AF_LayoutSVG = "";
var gbl_navLog = "";
//++++++++++++++++++++++++++++++++++++++++++++++++++++++
// THE DETAILS TAKEN FROM USER AND FOR UPDATING RESULTS
//++++++++++++++++++++++++++++++++++++++++++++++++++++++
var gbl_date="";
var gbl_firstName="";
var gbl_lastName="";
var gbl_computerNumber="";
var gbl_roleNumber="";
var gbl_emailAddress="";
var gbl_mobileNumber="";
var gbl_passFail="";
var gbl_marks="";
var gbl_remarks="";
var gbl_ExamStart="";
var gbl_ExamEnd="";
var gbl_examiner = "";
var gbl_examCenter="";
var gbl_computer="";
var gbl_Examiner_Interjection_Marks = 0;


var gbl_DEP_QNH="";
var gbl_DEP_ATIS ="";
var gbl_DEP_RWY="";
var gbl_ATIS_TAKEN="";
//Related to Airfield Layout
gbl_DEPARTURE = "";
gbl_APRON = "";
//****************************************************************************************** */
// GLOBAL VARIABLES ADDED FOR AVRTR

gbl_BAYNo = "";
gbl_NonRVSM_Lvl = "";
gbl_RunwayLdg = "";
gbl_APRON_TAXY_DEP = "";
gbl_TAXY = "";
gbl_TAXY_HOLDING = "";
gbl_RunwayHdgILS = "";
//****************************************************************************************** */
// SPEECH RELATED
//var transcriptLines = []; //added later in speech code
var gbl_FullTranscript ="";
var gbl_Score = 0; //Total Similarity Score
var gbl_ScoreCounter = 0; // Number of times Score Taken
var gbl_ScorePercentageMarks = 0; //Final Score in Percentage
var gbl_QuestionsCompleted = 0;
var gbl_CallsOnly = ""; // for second pdf report generattion with only calls, and no ref calls and no scoring and no debrief
var gbl_QuestionsSkipped = 0;
//*************RELAY RELATED************************ */
var RelayFromLevel  = "";
var RelayLevelTo = "";
var RelayHdg = "";
var RelayTime = "";
//****************************************************************************************** */
// RANDOM AUDIO FILE PLAYING VARIABLES

// --- Configuration ---
const TOTAL_CALLS = 50;               // Number of audio clips in calls/
const SILENCE_PROBABILITY = 0.3;     // 30% chance to play silence instead of clip
const SILENCE_MIN_MS = 2000;          // Silence duration minimum (2 seconds)
const SILENCE_MAX_MS = 5000;          // Silence duration maximum (5 seconds)
const GAP_BETWEEN_CALLS_MS = 3000;    // Fixed 3-second gap after each clip or silence
const IDLE_TIMEOUT_MS = 10000; // 10 seconds

// --- State Variables ---
var isPTTPressed = false;
var isTTSTalking = false;
var randomCallAudio = null;
var silenceTimeout = null;
var idleTimer = null;
var gbl_RandomNoise = false;

  gbl_WhisperText = "";

// --- Helper Functions ---

function getRandomSilenceDuration() {
  return SILENCE_MIN_MS + Math.random() * (SILENCE_MAX_MS - SILENCE_MIN_MS);
}

// Starts the idle timer to wait for IDLE_TIMEOUT_MS before playing random calls/silence
// Will only play if no PTT or TTS active at timer end, otherwise delays once
function startIdleTimer() {
  if (!gbl_RandomNoise) return;
  clearIdleTimer();

  idleTimer = setTimeout(() => {
    idleTimer = null;

    const synth = window.speechSynthesis;

    // Check if user is idle: no PTT pressed and no TTS speaking (flag or API)
    if (!isPTTPressed && !isTTSTalking && !synth.speaking) {
      playRandomCallOrSilence();
    } else {
      // If TTS or PTT active, delay idle timer once to wait longer before retry
      // Prevent recursive indefinite retries by clearing existing timer first
      clearIdleTimer();
      idleTimer = setTimeout(() => {
        idleTimer = null;

        // On second try, double check conditions before playing
        if (!isPTTPressed && !isTTSTalking && !synth.speaking) {
          playRandomCallOrSilence();
        }
        // If still busy, do nothing and wait for next state change
      }, IDLE_TIMEOUT_MS);
    }
  }, IDLE_TIMEOUT_MS);
}


function clearIdleTimer() {
  if (idleTimer) {
    clearTimeout(idleTimer);
    idleTimer = null;
  }
}

// Update stopRandomCall to also clear idle timer
function stopRandomCall() {
  if (randomCallAudio) {
    randomCallAudio.pause();
    randomCallAudio.currentTime = 0;
    randomCallAudio = null;
  }
  if (silenceTimeout) {
    clearTimeout(silenceTimeout);
    silenceTimeout = null;
  }
  clearIdleTimer();  // stop idle timer too, because now not idle
}

// Plays a random audio clip or silence if idle
function playRandomCallOrSilence() {
  if (isPTTPressed || isTTSTalking) {
    // Do not start playing if user talking or PTT pressed
    return;
  }

  // Stop any existing audio or timers first
  stopRandomCall();

  if (Math.random() < SILENCE_PROBABILITY) {
    // Silence: wait random duration, then 3 sec gap, then next playback
    silenceTimeout = setTimeout(() => {
      silenceTimeout = null;

      if (!isPTTPressed && !isTTSTalking) {
        silenceTimeout = setTimeout(() => {
          silenceTimeout = null;

          if (!isPTTPressed && !isTTSTalking) {
            playRandomCallOrSilence();
          }
        }, GAP_BETWEEN_CALLS_MS);
      }
    }, getRandomSilenceDuration());

  } else {
    // Play a random call audio clip
    const clipNum = Math.floor(Math.random() * TOTAL_CALLS) + 1;
    const clipPath = `calls/${clipNum}.mp3`;

    randomCallAudio = new Audio(clipPath);
    randomCallAudio.volume = 0.2;

    randomCallAudio.onended = () => {
      randomCallAudio = null;

      if (!isPTTPressed && !isTTSTalking) {
        silenceTimeout = setTimeout(() => {
          silenceTimeout = null;

          if (!isPTTPressed && !isTTSTalking) {
            playRandomCallOrSilence();
          }
        }, GAP_BETWEEN_CALLS_MS);
      }
    };

    randomCallAudio.play().catch(e => {
      console.error("Failed to play random call:", e);
      randomCallAudio = null;

      silenceTimeout = setTimeout(() => {
        silenceTimeout = null;

        if (!isPTTPressed && !isTTSTalking) {
          playRandomCallOrSilence();
        }
      }, GAP_BETWEEN_CALLS_MS);
    });
  }
}
// --- TTS Event Handlers ---

// Called when TTS starts speaking
// Update onTTSStart to stop everything immediately
function onTTSStart() {
  isTTSTalking = true;
  if (gbl_RandomNoise) stopRandomCall();
}

// Update onTTSEnd to start idle timer, not immediate playback
function onTTSEnd() {
  isTTSTalking = false;
  if (!isPTTPressed && gbl_RandomNoise) startIdleTimer();
}

// Attach Web Speech API TTS event listeners for detecting start/end
function setupTTSListeners() {
  const synth = window.speechSynthesis;

  // Some browsers may require voices to be loaded first
  if (synth.getVoices().length === 0) {
    synth.addEventListener('voiceschanged', () => {
      // Attach event listeners after voices load
      attachSynthesisEvents(synth);
    });
  } else {
    attachSynthesisEvents(synth);
  }
}

function attachSynthesisEvents(synth) {
  synth.addEventListener("start", () => {
    onTTSStart();
  });

  synth.addEventListener("end", () => {
    onTTSEnd();
  });
}



//RANDOM AUDIO STUFF ENDS HERE**************************************************************** */
// FUNCTIONS TO BE IMPLEMENTED IN THE PROGRAM AND CALLED LATER

var gbl_Progress = "20%"; // Define global progress value
  
function progress(progressValue) {
  // Dynamically set the width of the progress bar
  document.getElementById("progressbar").style.width = progressValue;
  
}

function set_phase_of_flight() {
// seven phases, bay, taxy, takeoff, climb, cruise, descent, approach, landing, goaround
  document.getElementById('FltProgImg').src = gbl_flt_disp[gbl_flt_disp_index];
}

function check_comms_set(){
  
}

function genSpacedNumberString(number) {
  // Convert the number to a string
  var numberString = number.toString();

  // Split the number into integer and decimal parts (if present)
  var parts = numberString.split('.');
  var integerPart = parts[0];
  var decimalPart = parts[1];

  // Add spaces between each digit in the integer part
  var spacedInteger = integerPart.split('').join(' ');

  // Build the final spaced number string
  var spacedNumberString = spacedInteger;

  // Add the decimal part if it exists
  if (decimalPart) {
    spacedNumberString += ' decimal ' + decimalPart.split('').join(' ');
  }

  return spacedNumberString;
}

function RndTaxy(Runway) {
  // Runway is the random index number generated for array contain runway names, this returns an index number for the TaxyClearance array that gives taxy sequence
  var randomValue = Math.random();
  
  // Multiply X by 2 and round it to the nearest integer
  var result = Math.round(Runway * 2);
  
  // Subtract 1 from the result if the random value is less than 0.5
  if (randomValue < 0.5) {
    result -= 1;
  }
  
  return result;
}

function ret_af_num (runway){
  // runway is 1 to 12, we want 1 to 3 for airfiled chart number
  var intval = Math.floor(runway / 4.1) + 1 ;
  //var airfieldfile = "airfieldmain" + intval + ".svg";
  //return airfieldfile;
  return intval;
  }

function RepeatLastCall(){

say(gbl_LastCallGiven, 'en-IN-Wavenet-D', 1, 0.8); // 'en-IN-Chirp3-HD-Vindemiatrix
addTranscriptLine("SAY AGAIN", gbl_LastCallGiven);
gbl_SayAgainUsed = gbl_SayAgainUsed + 1;
const textarea = document.getElementById('Flt_Message');
textarea.value += '\r\n' + 'REPEATING LAST CALL...............' + '\r\n'
textarea.scrollTop = textarea.scrollHeight;

}


function NatoStr(str) {
  lenstr =str.length;
  if (lenstr <= 3) {
    return convertToNato(str);
    } else {
     return str;
  }
}

//uses the weird function below to convert
const convertToNato = (str = '') => {
  let nato = {
     a: 'Alfa',
     b: 'Bravo',
     c: 'Charlie',
     d: 'Delta',
     e: 'Echo',
     f: 'Foxtrot',
     g: 'Golf',
     h: 'Hotel',
     i: 'India',
     j: 'Juliett',
     k: 'Kilo',
     l: 'Lima',
     m: 'Mike',
     n: 'November',
     o: 'Oscar',
     p: 'Papa',
     q: 'Quebec',
     r: 'Romeo',
     s: 'Sierra',
     t: 'Tango',
     u: 'Uniform',
     v: 'Victor',
     w: 'Whiskey',
     x: 'Xray',
     y: 'Yankee',
     z: 'Zulu'
  }
  let arr = [...str];
  return arr
  .filter((letter) => letter !== " ")
  .map((letter) => {
     if( /[^a-z]/.test(letter.toLowerCase()) ) { return letter }
     else { return nato[letter.toLowerCase()]; }
  }).join(' ');
};

// program to generate random strings

// declare all characters
const characters ='ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function generateString(length) {
    let result = ' ';
    const charactersLength = characters.length;
    for ( let i = 0; i < length; i++ ) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }

    return result;
}


function addFullStop(str) {
  return str
    .split(' ')      // Split the string into an array of words
    .map(word => word + '.') // Add a full stop to each word
    .join('  ');     // Join the words back into a string with two spaces between
}

function GetATIS() {
    var TempNum = RndNum(10);

    // 1. VHF2 Power Check
    if (gbl_VHF2_OnOff === "OFF") {
        
        var whatspk = gbl_FO_Name + ", Please Power Up V H F Two and ensure frequency set to 1 1 1 decimal 1, Then Click the ATIS Button again to get the ATIS";

        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
          document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n';
          addTranscriptLine("Captain", whatspk);
        }});



        gbl_LastCallGiven = gbl_LastCallGivenForSquawk;
        return; // STOP here if VHF2 is off
    }

    // 2. Frequency Check
    if (gbl_VHF2_FreqSet !== 111.1) {
        say("Please Set ATIS Frequency of One One One decimal One on V H F Two , And Click The ATIS Button Again to Get The ATIS", gbl_voice_captain, 1, 1);
        return; // STOP here if frequency is not 111.1
    }

    // 3. Success path: Generate and read ATIS
    var ATIS = "This is " + gbl_DEP_CS + " ATIS, Information " + gbl_DEP_ATIS + ", At time, " + formatTimeToSeparatedDigits(gbl_ExamStart) + "," +
        " Runway in Use, " + gbl_DEP_RWY + ", " + gbl_DEP_CS + ", Reporting winds " + Course[RndNum(36)] + ", " + WindSpd[RndNum(10)] +
        ", Gusting, " + WindGustSpd[RndNum(10)] + " , Visibility, " + Vis[RndNum(10)] + " in " + WxDistribution[RndNum(4)] + " " +
        WxObscuration[RndNum(4)] + ", Clouds " + WxSkyClouds[RndNum(4)] + " " + WxCloudHeight[RndNum(4)] + " , Temperature, " +
        Temp[TempNum] + ", Dew Point Temperature " + DPTemp[TempNum] + ", Q N H, " + genSpacedNumberString(gbl_DEP_QNH);

    say(ATIS, gbl_voice_ATIS, 1, 1);

    const textarea = document.getElementById('Flt_Message');
    textarea.value += '\r\n' + 'ATIS...............' + '\r\n';
    textarea.scrollTop = textarea.scrollHeight;
    gbl_ATIS_TAKEN = "YES";
    addTranscriptLine("ATIS", ATIS);
/*     document.getElementById('GetAtis').disabled = true;
    document.getElementById("GetAtis").style.display = "none"; */

  if (gbl_Question_No != "") { setTimeout(function() {
        
        var whatspk = gbl_FO_Name + ", Thanks, Now that we have the ATIS, Please get delivery clearance";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n';
        addTranscriptLine("Captain", whatspk);
}});

    }, 2000);
  }
}


function removeSpaces(inputString) {
  return inputString.replace(/\s+/g, '');
}

function removeSpacesCS(callsign) {
  // Use a regular expression to identify spaces between numbers
  return callsign.replace(/(\d)\s+(?=\d)/g, '$1');
}


function cleanSentence(sentence) {
  // Use a regular expression to remove 'UNRECOGNIZED' and any word in brackets that follows it
  return sentence.replace(/UNRECOGNIZED(\s*\([^)]*\))?/g, '').replace(/\s+/g, ' ').trim();
}

function countUnrecognized(sentence) {
  // Match all occurrences of the word 'UNRECOGNIZED' and return the count
  const matches = sentence.match(/\bUNRECOGNIZED\b/g);
  return matches ? matches.length : 0;
}

// The function formatTimeToSeparatedDigits splits the input time string into hours and minutes.
function formatTimeToSeparatedDigits(time) {
    // Extract the hour and minute parts
    let [hours, minutes] = time.split(":");
    
    // Convert the time to a single string of digits
    let formattedTime = hours + minutes;
    
    // Add spaces between each digit
    return formattedTime.split("").join(" ");
}

// COVERT A NUMBER TO 3 DIGITS
function formatToThreeDigits(number) {
    return number.toString().padStart(3, '0');
}

function formatFrequency(input) {
  // Check if the input is a valid number or numeric string, converts a string like "118.1" or "123.7" into a format where each digit is separated and the decimal point is replaced with the word "decimal":
  if (!/^\d+(\.\d+)?$/.test(input)) {
    throw new Error("Invalid input. Please provide a numeric string.");
}

// Replace the decimal point with the word "decimal" and split digits
return input
    .split("")
    .map(char => (char === "." ? "decimal" : char))
    .join(" ");
}

function formatFreqForReffCall(input) {
  // for "123.4 return "123 decimnal 4"
  // Check if the input is a valid number or numeric string
  if (!/^\d+(\.\d+)?$/.test(input)) {
    throw new Error("Invalid input. Please provide a numeric string.");
  }

  // Split the input into two parts: before and after the decimal
  const parts = input.split(".");

  // If there's no decimal, return the number as is
  if (parts.length === 1) {
    return parts[0];
  }

  // Format the frequency as "123 decimal 4"
  return `${parts[0]} decimal ${parts[1]}`;
}

// Take global Current Level and Randomly Return One Level Higher or Lower Replaces FltLev[RndNum(14)] in Q3
function TrafficLevel(levelStr) {
  // Split the string into an array of digits
  let parts = levelStr.trim().split(" ").map(Number);

  let first = parts[0];   // e.g. 3
  let middle = parts[1];  // e.g. 6
  let last = parts[2];    // e.g. 0

  let results = [];

  // Option 1: increment middle
  if (middle < 9) {
    results.push(`${first} ${middle + 1} ${last}`);
  } else {
    // middle == 9, so roll over to 0 and increment first
    results.push(`${first + 1} 0 ${last}`);
  }

  // Option 2: decrement middle
  if (middle > 0) {
    results.push(`${first} ${middle - 1} ${last}`);
  } else {
    // middle == 0, so roll down to 9 and decrement first
    if (first > 0) {
      results.push(`${first - 1} 9 ${last}`);
    }
  }

  // Randomly return one of the valid options
  return results[Math.floor(Math.random() * results.length)];
}

// returns one level below For Question 7
/* function DescendLevel(levelStr) {
  let parts = levelStr.trim().split(" ").map(Number);

  let first = parts[0];
  let middle = parts[1];
  let last = parts[2];

  if (middle >= 1) {
    // simple subtraction
    return `${first} ${middle - 1} ${last}`;
  } else {
    // borrow from first
    let newFirst = first - 1;
    let newMiddle = 9;  // because 0 - 1 wraps to 9
    return `${newFirst} ${newMiddle} ${last}`;
  }
}

// returns five levels below For Question 9 Medical Emg DescendLevelMed(gbl_CurrLevel)
function DescendLevelMed(levelStr) {
  let parts = levelStr.trim().split(" ").map(Number);
  let first = parts[0];
  let middle = parts[1];
  let last = parts[2];

  if (middle >= 5) {
    // subtract 5 normally
    return `${first} ${middle - 5} ${last}`;
  } else {
    // borrow from first, wrap middle accordingly
    let newFirst = first - 1;
    let newMiddle = 10 + middle - 5; // equivalent to (middle + 5) since 0-based wrap
    return `${newFirst} ${newMiddle} ${last}`;
  }
} */

function DescendLevel(levelStr) {
  const [first, middle, last] = levelStr.trim().split(/\s+/).map(Number);
  let f = first, m = middle, l = last;

  // normal single-step descent
  if (m >= 1) {
    m = m - 1;
  } else {
    f = f - 1;
    m = 9;
  }

  // post-fix: don't return strings like "3 0 0"
  if (m === 0 && l === 0 && f > 0) {
    f = f - 1;
    m = 9; // last stays as 0
  }

  return `${f} ${m} ${l}`;
}

// returns five levels below (medical emergency case)
function DescendLevelMed(levelStr) {
  const [first, middle, last] = levelStr.trim().split(/\s+/).map(Number);
  let f = first, m = middle, l = last;

  // normal "minus 5" logic
  if (m >= 5) {
    m = m - 5;
  } else {
    f = f - 1;
    m = 10 + m - 5; // wrap
  }

  // post-fix: don't return strings like "3 0 0"
  if (m === 0 && l === 0 && f > 0) {
    f = f - 1;
    m = 9; // last stays as 0
  }

  return `${f} ${m} ${l}`;
}




// To SetUp The Tool Tips

// Usage setToolTip('mybutton',"MyTooltip");
function setToolTip(idOfElement, TooltipToShow) {
    var idMod = "#" + idOfElement;

    const rightClickableArea = document.querySelector(idMod);

    const instance = tippy(rightClickableArea, {
      appendTo: document.body,
      allowHTML: true,
      content: '<span style="z-index: 9999; padding: 10px; border-radius: 10px; background-color: darkslategrey; color: white;  font-family: arial; border: 4px solid yellow;">' + TooltipToShow + '</span>',
      placement: 'right-start',
      trigger: 'manual',
    });

    rightClickableArea.addEventListener('contextmenu', (event) => {
      event.preventDefault();

      instance.setProps({
        getReferenceClientRect: () => ({
          width: 0,
          height: 0,
          top: event.clientY,
          bottom: event.clientY,
          left: event.clientX,
          right: event.clientX,
        }),
      });

      instance.show();

      setTimeout(() => {
        instance.hide(); // Hide the tooltip after 3 seconds
      }, 3000);
      
    });

  }

  function sleep(milliseconds) {
    const date = Date.now();
    let currentDate = null;
    do {
      currentDate = Date.now();
    } while (currentDate - date < milliseconds);
  }

// SPEECH RELATED STUFF FOLLOWS***********************************************************************************************************************************************
// Client-side code for recording and sending audio*******************************************
// Initialize global variables
// USING WHISPER NOW

// ========================= SPEECH RELATED STUFF ==============================
// Client-side code for recording and sending audio  (MINIMALLY HARDENED)
// ============================================================================

let transcriptLines = [];                 // Store all transcripts here
let AwaitedReplyFromOpenAi = "YES";       // Status variable to manage OpenAI response
let isFinalizing = false;
let isRecognizing = false;

let initialSetupDone = false;
var final_transcript = '';
var enhancedTranscript = '';
var recognizing = false;
var ignore_onend;

// --- PROGRESS TICKER STATE (unchanged) ---
let progressValue = 10;
let __progressTicker = null;

// --- Preserve existing globals if already defined elsewhere ---
var final_transcript = (typeof final_transcript !== 'undefined') ? final_transcript : '';
var recognizing      = (typeof recognizing      !== 'undefined') ? recognizing      : false;
var ignore_onend     = (typeof ignore_onend     !== 'undefined') ? ignore_onend     : false;
var gblSpeechRecognised = (typeof gblSpeechRecognised !== 'undefined') ? gblSpeechRecognised : "";

// === NEW: tiny state to make blank detection robust ===
const BLANK_SENTINEL = "NO SPEECH BY USER !@#$#%%^&*";  // legacy marker kept
let __recordingStartedAt = 0;
let __lastDurationMs = 0;
let __lastBlobBytes = 0;
let __isBlankCall = false;
let __blankReason = "";

// Mic capture
let stream = null;
let mediaRecorder = null;
let audioChunks = [];

// Use existing OPENAI_API_KEY if already defined elsewhere.
// add from vipul

// ----------------------------------------------------------------------------
// Minimal helper: decide if this was a "blank" call.
// We combine duration + size + text heuristics to defeat Whisper "Thank you"
// style hallucinations on silent/noise input.
// ----------------------------------------------------------------------------
// ============================================================================
// IMPROVED BLANK DETECTION - ONLY CATCHES HALLUCINATIONS
// REPLACE the isLikelyBlankCall function in your global.js
// ============================================================================

function isLikelyBlankCall(text, durationMs, bytes) {
  const t = (text || "").trim().toLowerCase();
  const originalText = (text || "").trim(); // Keep original case for some checks

  // 1) Super-short capture or near-empty payload
  if (durationMs < 450) return { yes: true, why: `short_capture_${durationMs}ms` };
  if (bytes <= 2048)     return { yes: true, why: `tiny_blob_${bytes}B` };

  // 2) Truly empty / whitespace
  if (t.length === 0) return { yes: true, why: "empty_text" };

  // 3) Typical Whisper/GPT-4o hallucinations on silence
  const knownHallucinations = [
    // Common Whisper hallucinations
    "thank you",
    "thank you for watching",
    "thanks for watching",
    "thankyou",
    "thanks",
    "subscribe",
    "like and subscribe",
    "okay",
    "ok",
    "uh",
    "hmm",
    "hmmm",
    
    // GPT-4o-transcribe specific hallucinations we've observed
    "The End",
    "[No text recognized]",
    "Gai or refrigerate",
    ". .",
    "Um...",
    "Ahem...",
    "Go...",
    "...",
    "Uh...",
    "Oh...",
    "Like,",
    "no reply",
    "Bye. Bye.",
    "…",
    "you",
    "bye",
    "yeah",
    "oh",
    "ah",
    "um",
    "er",
    "the",
    "a",
    "and",
    "or",
    "but"
  ];
  
  if (knownHallucinations.some(p => t === p || t === p + ".")) {
    return { yes: true, why: "known_hallucination_match" };
  }

  // 4) Very low information: single very short token (often noise)
  const words = t.split(/\s+/).filter(Boolean);
  if (words.length <= 1 && t.length <= 4) {
    return { yes: true, why: "low_information_token" };
  }

  // 5) Very short transcriptions (likely noise artifacts)
  if (t.length < 10 && words.length <= 2) {
    return { yes: true, why: "very_short_text" };
  }

  // 6) Single aviation keyword WITHOUT a callsign or number (hallucination pattern)
  // Real transmissions always have callsign or flight level/heading numbers
  const singleAviationKeywords = [
    "climb", "level", "descend", "runway", "request", "right", "left",
    "heading", "holding", "position", "decimal", "cleared", "from",
    "copied", "approach", "taxy", "taxi", "continue", "traffic", "turn",
    "weather", "pushback", "startup", "clear", "regain", "track"
  ];
  
  const hasNumbers = /\d/.test(t);
  const hasCallsignPattern = /\b[a-z]{2,}\s*\d{2,}/.test(t); // e.g. "speedbird 567"
  
  if (words.length === 1 && 
      singleAviationKeywords.includes(words[0]) && 
      !hasNumbers && 
      !hasCallsignPattern) {
    return { yes: true, why: "single_keyword_no_context" };
  }

  // 7) Mostly punctuation / non-alphanumeric
  const alnum = (t.match(/[a-z0-9]/gi) || []).length;
  if (alnum < 2) {
    return { yes: true, why: "non_alnum_dominant" };
  }

  // ===== CRITICAL: Detect when model returns the prompt list =====
  
  // 8) Check if text is an exact or near-exact copy of the prompt keywords
  // This catches when GPT-4o returns the literal prompt as a list
  const promptText = "atc radio transmission climb level descend runway request right left heading holding position decimal cleared from copied approach taxy continue traffic turn looking out of over message panpan mayday squawk reset weather pushback startup clear regain track go ahead your will relay relaying aircraft failure";
  
  // Only check similarity if the text has the suspicious characteristics:
  // - Multiple keywords without proper sentence structure
  // - No callsign or flight numbers
  // - Multiple aviation terms in sequence without context
  if (!hasCallsignPattern && !hasNumbers && words.length > 8) {
    const similarity = calculateTextSimilarity(t, promptText);
    
    if (similarity > 0.6) {
      console.warn(`[BLANK] Prompt echo detected: ${(similarity * 100).toFixed(1)}% similarity`);
      return { yes: true, why: "prompt_echo_detected" };
    }
  }

  // 9) Detect the EXACT prompt being returned as comma-separated list
  // This is very specific and won't catch legitimate transmissions
  const looksLikePromptList = (
    originalText.includes("Climb, Level, Descend") ||
    originalText.includes("climb, level, descend") ||
    (originalText.includes("Runway, Request, Right") || originalText.includes("runway, request, right")) ||
    (originalText.includes("Cleared, From, Copied") || originalText.includes("cleared, from, copied"))
  );
  
  if (looksLikePromptList) {
    console.warn(`[BLANK] Exact prompt pattern detected in text`);
    return { yes: true, why: "exact_prompt_pattern" };
  }

  // 10) ADD YOUR OBSERVED HALLUCINATIONS HERE
  // When you see GPT-4o-transcribe return specific phrases on blank audio,
  // add them to this array:
  const observedGpt4oHallucinations = [
    // Add patterns you observe, for example:
    // "atc radio transmission",
    // "radio transmission",
    // etc.
  ];
  
  if (observedGpt4oHallucinations.some(pattern => t.includes(pattern))) {
    console.warn(`[BLANK] Observed GPT-4o hallucination pattern matched`);
    return { yes: true, why: "observed_gpt4o_hallucination" };
  }

  return { yes: false, why: "" };
}

// Helper function - same as before
function calculateTextSimilarity(text1, text2) {
  const words1 = new Set(text1.toLowerCase().split(/\s+/).filter(Boolean));
  const words2 = new Set(text2.toLowerCase().split(/\s+/).filter(Boolean));
  
  let intersection = 0;
  words1.forEach(word => {
    if (words2.has(word)) intersection++;
  });
  
  const union = words1.size + words2.size - intersection;
  return union > 0 ? intersection / union : 0;
}

// ----------------------------------------------------------------------------
// ADD THIS NEW FUNCTION (add after calculateTextSimilarity)
// Check if audio blob contains actual speech energy
// ----------------------------------------------------------------------------
async function hasAudioEnergy(audioBlob, threshold = 0.01) {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const arrayBuffer = await audioBlob.arrayBuffer();
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
    
    // Get audio samples
    const channelData = audioBuffer.getChannelData(0);
    
    // Calculate RMS (Root Mean Square) energy
    let sumSquares = 0;
    for (let i = 0; i < channelData.length; i++) {
      sumSquares += channelData[i] * channelData[i];
    }
    const rms = Math.sqrt(sumSquares / channelData.length);
    
    console.log(`[Audio] Energy level: ${rms.toFixed(6)} (threshold: ${threshold})`);
    
    await audioContext.close();
    return rms > threshold;
    
  } catch (err) {
    console.error("[Audio] Energy check failed:", err);
    return true; // Assume has energy if check fails
  }
}


// ----------------------------------------------------------------------------
// Audio capture
// ----------------------------------------------------------------------------
async function startAudioCapture() {
  if (stream) return;
  console.log("[PTT] Requesting microphone...");
  stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  audioChunks = [];
  mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
  mediaRecorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) {
      audioChunks.push(e.data);
      // NOTE: This logs chunk sizes so you can see live progress.
      console.log(`[PTT] chunk received: ${e.data.size} bytes`);
    }
  };
  // THIS PUTS THE TIME STAMP FOR THE TRANSCRIPT
  pushSpeakTime();
  mediaRecorder.start();
  console.log("[PTT] MediaRecorder started");
}

async function stopAudioCapture() {
  return new Promise((resolve) => {
    if (!mediaRecorder) return resolve(null);
    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: 'audio/webm' });
      __lastBlobBytes = blob.size;
      console.log(`[PTT] MediaRecorder stopped. blob=${__lastBlobBytes} bytes`);
      if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
      resolve(blob);
    };
    mediaRecorder.stop();
  });
}

// ----------------------------------------------------------------------------
// Whisper (via same-origin proxy; no Authorization header in browser)
// ----------------------------------------------------------------------------
// ----------------------------------------------------------------------------
// Whisper via proxy (final)
// ----------------------------------------------------------------------------
// ============================================================================
// SPEECH RECOGNITION REPLACEMENT CODE
// This replaces lines 1170-1209 in global.js
// Uses gpt-4o-transcribe with audio pre-processing for VHF quality
// ============================================================================

// ----------------------------------------------------------------------------
// Helper function: openaiForm for FormData submissions (ADD THIS NEW FUNCTION)
// ----------------------------------------------------------------------------
async function openaiForm(endpoint, formData) {
  const response = await fetch(`openai_proxy.php?path=${encodeURIComponent(endpoint)}`, {
    method: 'POST',
    body: formData  // FormData is sent directly, no Content-Type header needed
  });
  
  if (!response.ok) {
    let errorText = "";
    try {
      errorText = await response.text();
    } catch(e) {}
    console.log(`open ai error response: ${response.status} ${errorText}`);
    const err = new Error(`OpenAI API error: ${response.status} ${errorText}`);
    err.status = response.status;
    throw err;
  }
  
  return await response.json();
}

// ----------------------------------------------------------------------------
// Helper function: Pre-process audio for ATC/VHF quality
// This converts to 16kHz mono, applies band-pass filtering (300-3400 Hz),
// and automatic gain control for improved recognition
// ----------------------------------------------------------------------------
async function preprocessAudioForATC(audioBlob) {
  try {
    // Create audio context at 16kHz (optimal for speech recognition)
    const audioContext = new (window.AudioContext || window.webkitAudioContext)({
      sampleRate: 16000
    });
    
    // Convert blob to array buffer
    const arrayBuffer = await audioBlob.arrayBuffer();
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
    
    // Create offline context for processing
    const offlineContext = new OfflineAudioContext(
      1, // Force mono
      audioBuffer.length,
      16000 // 16 kHz output sample rate
    );
    
    // Source
    const source = offlineContext.createBufferSource();
    source.buffer = audioBuffer;
    
    // Band-pass filter for VHF radio frequencies (300-3400 Hz)
    const bandpass = offlineContext.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1850; // Center of VHF voice band
    bandpass.Q.value = 1.0;
    
    // High-pass to remove rumble/handling noise
    const highpass = offlineContext.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 300;
    
    // Low-pass to remove high-frequency noise/static
    const lowpass = offlineContext.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 3400;
    
    // Compressor for AGC (automatic gain control) - normalizes volume
    const compressor = offlineContext.createDynamicsCompressor();
    compressor.threshold.value = -24;
    compressor.knee.value = 30;
    compressor.ratio.value = 12;
    compressor.attack.value = 0.003;
    compressor.release.value = 0.25;
    
    // Connect audio processing chain
    source.connect(highpass);
    highpass.connect(bandpass);
    bandpass.connect(lowpass);
    lowpass.connect(compressor);
    compressor.connect(offlineContext.destination);
    
    source.start();
    const renderedBuffer = await offlineContext.startRendering();
    
    // Convert back to WAV blob
    const wavBlob = await audioBufferToWavBlob(renderedBuffer);
    console.log("[Audio] Pre-processing complete: 16kHz mono, filtered 300-3400Hz, AGC applied");
    
    return wavBlob;
    
  } catch (err) {
    console.error("[Audio] Pre-processing failed, using original audio:", err);
    return audioBlob; // Fallback to original if processing fails
  }
}

// ----------------------------------------------------------------------------
// Helper function: Convert AudioBuffer to WAV Blob
// ----------------------------------------------------------------------------
async function audioBufferToWavBlob(audioBuffer) {
  const numChannels = 1; // Mono
  const sampleRate = audioBuffer.sampleRate;
  const format = 1; // PCM
  const bitDepth = 16;
  
  const channelData = audioBuffer.getChannelData(0);
  const samples = new Int16Array(channelData.length);
  
  // Convert float32 samples to int16
  for (let i = 0; i < channelData.length; i++) {
    const s = Math.max(-1, Math.min(1, channelData[i]));
    samples[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
  }
  
  // Create WAV file buffer
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  
  // Write WAV header
  const writeString = (offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  
  writeString(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, format, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * bitDepth / 8, true);
  view.setUint16(32, numChannels * bitDepth / 8, true);
  view.setUint16(34, bitDepth, true);
  writeString(36, 'data');
  view.setUint32(40, samples.length * 2, true);
  
  // Write sample data
  const offset = 44;
  for (let i = 0; i < samples.length; i++) {
    view.setInt16(offset + i * 2, samples[i], true);
  }
  
  return new Blob([buffer], { type: 'audio/wav' });
}

// ----------------------------------------------------------------------------
// Main transcription function WITH audio pre-processing
// This replaces the existing transcribeWithWhisper function
// ----------------------------------------------------------------------------
/**
 * Transcribe audio with exponential backoff retry logic
 * Handles 503, 520, and other transient server errors
 */

/**
 * Sleep helper for delays
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


async function transcribeWithWhisper(audioBlob, maxRetries = 5) {
  console.log("[ASR] Sending audio to GPT-4o-transcribe…");
  document.getElementById('TxMsg').textContent = 'Transmitting Msg to ATC';
  
  // 1) Basic guards
  if (!audioBlob || !audioBlob.size) {
    console.warn("[ASR] No audio blob to transcribe.");
    return "";
  }
  
  // 2) ✅ CHECK AUDIO ENERGY FIRST (before expensive processing)
  const hasEnergy = await hasAudioEnergy(audioBlob, 0.01);
  if (!hasEnergy) {
    console.warn("[ASR] Audio has insufficient energy - treating as blank");
    return "";
  }
  
  // 3) ✅ PRE-PROCESS AUDIO (converts to 16kHz mono, filters VHF band, applies AGC)
  const processedBlob = await preprocessAudioForATC(audioBlob);
  
  // 4) Retry loop with exponential backoff
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      // Build FormData
      const fd = new FormData();
      const fileName = "speech.wav";
      const mime = "audio/wav";
      const fileObj = (typeof File === "function")
        ? new File([processedBlob], fileName, { type: mime })
        : processedBlob;
      
      fd.append("file", fileObj, fileName);
      fd.append("model", "gpt-4o-transcribe");
      fd.append("language", "en");
      fd.append("service_tier", "priority");
      
      // ✅ IMPROVED PROMPT
      fd.append("prompt",
        "Indian aviation ATC Communication with Indian English accent. Cities: Delhi, Mumbai, Kolkata, Chennai, Hyderabad, Bangalore. Airlines: United, Redbird, Diamond, Speedbird, Citation, Global, Jetbird. Waypoints: Rolbat, Boxyum, Yumbox, Jabtop, Cutman, Santar, Golnot, Palred, Teljob, Topjab, Mancut, Tarsan, Notgol, Redpal, Poptip, Badfol, Wetbox, Sadtop, Butcan, Sanbar, Gotnom, Palboy, Mobtal, Ratbol, Yumkol, Dadcot, Putcan, Wantap, Folnat, Walrat, Posig, Epkos, Bilan, Kakid, Otaba, Oguna, Nuvti, Kevib, Nikot, Idola, Begon, Aniro, Opamo, Dubox, Latid. Stations: Delivery, Ground, Tower, Departure, Control, Approach. ICAO: Climb, Level, Descend, Runway, Request, Right, Left, Heading, Holding, Position, Decimal, Cleared, From, Copied, Approach, Taxi, Continue, Traffic, Turn, Looking Out, Message, PanPan, Mayday, Squawk, Reset, Weather, PushBack, StartUp, Clear, Regain, Track, Go Ahead, Relay, Aircraft, Failure.");
      
      fd.append("temperature", "0");
      
      // 5) Call your helper with timeout
      const data = await openaiForm("/v1/audio/transcriptions", fd);
      
      // 6) Extract text - SUCCESS!
      const text = data?.text || "";
      console.log(`[ASR] GPT-4o-transcribe text: "${text}" (attempt ${attempt + 1})`);
      document.getElementById('TxMsg').textContent = 'Msg Received by ATC';
      gbl_WhisperText = text;
      return text;
      
    } catch (error) {
      const isRetryable = isRetryableError(error);
      const isLastAttempt = attempt === maxRetries - 1;
      
      console.error(`[ASR] Attempt ${attempt + 1}/${maxRetries} failed:`, error);
      
      if (!isRetryable || isLastAttempt) {
        // Non-retryable error or exhausted retries
        console.error("[ASR] Transcription failed permanently:", error);
        document.getElementById('TxMsg').textContent = 'ATC N/A, Reset Sit';
        
        // Optional: Try fallback to whisper-1 model
        if (isLastAttempt && isRetryable) {
          console.log("[ASR] Attempting fallback to whisper-1...");
          try {
            return await transcribeWithFallback(processedBlob);
          } catch (fallbackError) {
            console.error("[ASR] Fallback also failed:", fallbackError);
          }
        }
        
        return ""; // Return empty on permanent failure
      }
      
      // Calculate exponential backoff: 1s, 2s, 4s, 8s, 16s
      const waitTime = Math.min(Math.pow(2, attempt) * 1000, 16000);
      console.log(`[ASR] Retrying in ${waitTime / 1000}s... (Error: ${getErrorMessage(error)})`);
      document.getElementById('TxMsg').textContent = 'ATC Busy Trying Again, SBy';
      
      await sleep(waitTime);
    }
  }
  
  // Should never reach here, but just in case
  return "";
}

/**
 * Check if error is retryable (server-side errors)
 */
function isRetryableError(error) {
  // Check HTTP status codes
  if (error.status) {
    const retryableStatuses = [429, 500, 502, 503, 504, 520, 521, 522, 524];
    return retryableStatuses.includes(error.status);
  }
  
  // Check error message for common patterns
  const errorMessage = getErrorMessage(error).toLowerCase();
  const retryablePatterns = [
    'timeout',
    'network',
    'connection',
    'econnreset',
    'econnrefused',
    'service unavailable',
    'bad gateway',
    'gateway timeout'
  ];
  
  return retryablePatterns.some(pattern => errorMessage.includes(pattern));
}

/**
 * Extract error message from various error formats
 */
function getErrorMessage(error) {
  if (typeof error === 'string') return error;
  if (error.message) return error.message;
  if (error.error?.message) return error.error.message;
  if (error.statusText) return error.statusText;
  return JSON.stringify(error);
}

/**
 * Sleep helper for delays
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Fallback transcription using whisper-1 model (more stable)
 */
async function transcribeWithFallback(processedBlob) {
  console.log("[ASR] Using fallback whisper-1 model...");
  
  const fd = new FormData();
  const fileName = "speech.wav";
  const mime = "audio/wav";
  const fileObj = (typeof File === "function")
    ? new File([processedBlob], fileName, { type: mime })
    : processedBlob;
  
  fd.append("file", fileObj, fileName);
  fd.append("model", "whisper-1"); // Fallback to more stable model
  fd.append("language", "en");
  
  fd.append("prompt",
    "Indian aviation ATC Communication with Indian English accent. Cities: Delhi, Mumbai, Kolkata, Chennai, Hyderabad, Bangalore. Airlines: United, Redbird, Diamond, Speedbird, Citation, Global, Jetbird. Waypoints: Rolbat, Boxyum, Yumbox, Jabtop, Cutman, Santar, Golnot, Palred, Teljob, Topjab, Mancut, Tarsan, Notgol, Redpal, Poptip, Badfol, Wetbox, Sadtop, Butcan, Sanbar, Gotnom, Palboy, Mobtal, Ratbol, Yumkol, Dadcot, Putcan, Wantap, Folnat, Walrat, Posig, Epkos, Bilan, Kakid, Otaba, Oguna, Nuvti, Kevib, Nikot, Idola, Begon, Aniro, Opamo, Dubox, Latid. Stations: Delivery, Ground, Tower, Departure, Control, Approach. ICAO: Climb, Level, Descend, Runway, Request, Right, Left, Heading, Holding, Position, Decimal, Cleared, From, Copied, Approach, Taxi, Continue, Traffic, Turn, Looking Out, Message, PanPan, Mayday, Squawk, Reset, Weather, PushBack, StartUp, Clear, Regain, Track, Go Ahead, Relay, Aircraft, Failure");
  
  fd.append("temperature", "0");
  
  const data = await openaiForm("/v1/audio/transcriptions", fd);
  const text = data?.text || "";
  console.log(`[ASR] Fallback whisper-1 text: "${text}"`);
  
  return text;
}

/* async function transcribeWithWhisper(audioBlob) {
  console.log("[ASR] Sending audio to GPT-4o-transcribe…");
  document.getElementById('TxMsg').textContent = 'Transmitting Msg to ATC';

  // 1) Basic guards
  if (!audioBlob || !audioBlob.size) {
    console.warn("[ASR] No audio blob to transcribe.");
    return "";
  }

  // 2) ✅ CHECK AUDIO ENERGY FIRST (before expensive processing)
  const hasEnergy = await hasAudioEnergy(audioBlob, 0.01);
  if (!hasEnergy) {
    console.warn("[ASR] Audio has insufficient energy - treating as blank");
    return "";
  }

  // 3) ✅ PRE-PROCESS AUDIO (converts to 16kHz mono, filters VHF band, applies AGC)
  const processedBlob = await preprocessAudioForATC(audioBlob);

  // 4) Build FormData
  const fd = new FormData();
  const fileName = "speech.wav"; // Using WAV format after processing
  const mime = "audio/wav";
  const fileObj = (typeof File === "function")
    ? new File([processedBlob], fileName, { type: mime })
    : processedBlob;
  fd.append("file", fileObj, fileName);

  fd.append("model", "gpt-4o-transcribe");
  fd.append("language", "en");
  fd.append("service_tier", "priority");
  
  // ✅ IMPROVED PROMPT - less likely to hallucinate, explicit instruction for silence
fd.append("prompt", 
  "Indian aviation ATC Communication with Indian English accent. Cities: Delhi, Mumbai, Kolkata, Chennai, Hyderabad, Bangalore. Airlines: United, Redbird, Diamond, Speedbird, Citation, Global, Jetbird. Waypoints: Rolbat, Boxyum, Yumbox, Jabtop, Cutman, Santar, Golnot, Palred, Teljob, Topjab, Mancut, Tarsan, Notgol, Redpal, Poptip, Badfol, Wetbox, Sadtop, Butcan, Sanbar, Gotnom, Palboy, Mobtal, Ratbol, Yumkol, Dadcot, Putcan, Wantap, Folnat, Walrat, Posig, Epkos, Bilan, Kakid, Otaba, Oguna, Nuvti, Kevib, Nikot, Idola, Begon, Aniro, Opamo, Dubox, Latid. Stations: Delivery, Ground, Tower, Departure, Control, Approach. ICAO: Climb, Level, Descend, Runway, Request, Right, Left, Heading, Holding, Position, Decimal, Cleared, From, Copied, Approach, Taxi, Continue, Traffic, Turn, Looking Out, Message, PanPan, Mayday, Squawk, Reset, Weather, PushBack, StartUp, Clear, Regain, Track, Go Ahead, Relay, Aircraft, Failure.");
  
  // ✅ Temperature 0 for deterministic output
  fd.append("temperature", "0");

  // 5) Call your helper
  const data = await openaiForm("/v1/audio/transcriptions", fd);

  // 6) Extract text
  const text = data?.text || "";
  console.log(`[ASR] GPT-4o-transcribe text: "${text}"`);
  document.getElementById('TxMsg').textContent = 'Msg Received by ATC';
  gbl_WhisperText = text;
  return text;
} */




// ----------------------------------------------------------------------------
// Web Speech API–like shim
// ----------------------------------------------------------------------------
var recognition = {
  lang: 'en-IN',
  continuous: true,
  interimResults: true,
  grammars: null,

  onstart: function(){},
  onerror: function(_e){},
  onresult: function(_e){},
  onend: function(){},

  // PTT press → start capturing mic
  start: async function () {
    try {
      ignore_onend = false;
      recognizing = true;
      __isBlankCall = false;          // reset for this turn
      __blankReason = "";
      __recordingStartedAt = performance.now();

      if (typeof recognition.onstart === 'function') { try { recognition.onstart(); } catch(_){} }
      // Progress visuals
      progressValue = 10;
      try { progress('10%'); } catch(e) {}
      console.log("[PTT] START: progress=10%");
      startProgressTicker(60, 30, 350);

      await startAudioCapture();
    } catch (err) {
      recognizing = false;
      console.error("[PTT] start() failed:", err);
      if (typeof recognition.onerror === 'function') {
        try { recognition.onerror({ error: 'audio-capture', message: err && err.message }); } catch(_){}
      }
      ignore_onend = true;
      if (typeof recognition.onend === 'function') { try { recognition.onend(); } catch(_){} }
    }
  },

  // PTT release → stop, send to Whisper, set final_transcript, fire onend
  stop: async function () {
    try {
      stopProgressTicker();
      const blob = await stopAudioCapture();
      __lastDurationMs = Math.max(0, Math.round(performance.now() - __recordingStartedAt));
      console.log(`[PTT] STOP: duration=${__lastDurationMs}ms, bytes=${__lastBlobBytes}`);

      if (!blob) {
        __isBlankCall = true;
        __blankReason = "no_blob";
        final_transcript = ""; // IMPORTANT: keep empty so legacy onend blank logic triggers
        console.warn("[ASR] No audio blob captured → treating as blank");
      } else {
        try {
          startFastPulse();
          const txt = await transcribeWithWhisper(blob);
          stopFastPulse();
          // Decide blank using robust heuristic
          const verdict = isLikelyBlankCall(txt, __lastDurationMs, __lastBlobBytes);
          __isBlankCall = verdict.yes;
          __blankReason = verdict.why;

          if (__isBlankCall) {
            final_transcript = "";  // IMPORTANT: empty to trigger your onend blank handler
            console.warn(`[ASR] Blank call flagged (${__blankReason})`);
          } else {
            final_transcript = (txt || "").trim();
          }
        } catch (whisperErr) {
          console.error("[ASR] Whisper failed:", whisperErr);
          if (typeof recognition.onerror === 'function') {
            try { recognition.onerror({ error: 'network', message: whisperErr && whisperErr.message }); } catch(_){}
          }
          __isBlankCall = true;
          __blankReason = "whisper_error";
          final_transcript = ""; // keep empty so Captain flow engages
        }
      }
    } finally {
      recognizing = false;
      gblSpeechRecognised = final_transcript;
      if (typeof recognition.onend === 'function') { try { recognition.onend(); } catch(_){} }
    }
  }
};

// ----------------------------------------------------------------------------
// Smooth progress while recording (unchanged behavior)
// ----------------------------------------------------------------------------
function startProgressTicker(max = 60, resetTo = 30, intervalMs = 350) {
  if (__progressTicker) return;
  __progressTicker = setInterval(() => {
    progressValue += 1;
    if (progressValue > max) progressValue = resetTo;
    try { progress(progressValue + '%'); } catch(e) {}
  }, intervalMs);
}
function stopProgressTicker() {
  if (__progressTicker) {
    clearInterval(__progressTicker);
    __progressTicker = null;
  }
}

// === FAST PULSE BETWEEN 10%–60% (for Whisper waiting) ===
let __pulseTicker = null;
function startFastPulse(min=10, max=60, interval=120) {
  if (__pulseTicker) return;
  let dir = 1, val = min;
  __pulseTicker = setInterval(() => {
    val += dir * 2;
    if (val >= max || val <= min) dir *= -1;
    try { progress(val + '%'); } catch(e) {}
  }, interval);
  console.log("[UI] Fast pulse started");
}
function stopFastPulse() {
  if (__pulseTicker) {
    clearInterval(__pulseTicker);
    __pulseTicker = null;
    console.log("[UI] Fast pulse stopped");
  }
}




// ----------------------------------------------------------------------------
// Original handlers preserved; onend is minimally tweaked to honor __isBlankCall
// and to SKIP enhancement when blank.
// ----------------------------------------------------------------------------
recognition.onstart = function () {
  recognizing = true;
  console.log("[ASR] Recognition started");
  try { progress('10%'); } catch(e) {}
};

recognition.onerror = function (event) {
  if (event.error == 'no-speech' || event.error == 'audio-capture' || event.error == 'not-allowed') {
    console.error("[ASR] Recognition error:", event.error);
    ignore_onend = true;
  }
};

recognition.onend = function () {
  recognizing = false;
  console.log("[ASR] Recognition ended");
  try { progress('60%'); } catch(e) {}

  // === KEY CHANGE: treat BOTH "" and __isBlankCall as blank, and log reason ===
  if (final_transcript === "" || __isBlankCall) {
    const reason = __blankReason || (final_transcript === "" ? "empty_text" : "unknown");
    console.warn(`[ASR] Blank call confirmed. reason=${reason}; duration=${__lastDurationMs}ms; bytes=${__lastBlobBytes}`);

    var whatspk = gbl_FO_Name + "," + " Do not make blank transmissions. Release the P T T. This Situation Will now Restart.  ";
    progress('10%');
    say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
      document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n';
      addTranscriptLine("Captain", whatspk);
    }});

    // IMPORTANT: skip enhancement path on blank and restart immediately
    restartFunction();
    return;
  }

  // Normal (non-blank) path
  gblSpeechRecognised = final_transcript;
  console.log("[ASR] Recognised:", gblSpeechRecognised);
  getEnhancedAndAddTrancript();
};

// ----------------------------------------------------------------------------
// PTT toggle (unchanged except for logs)
// ----------------------------------------------------------------------------
function PTT_change() {
  const checkbox = document.getElementById("PTT");
  const textarea = document.getElementById('Flt_Message');

  if (checkbox.checked) {
    gbl_PTT = "ON";
    final_transcript = "";
    enhancedTranscript = "";
    console.log("[PTT] Pressed");

    PTT_Pressed();
    textarea.value += '\r\nTRANSMITTING\r\n';

    if (!recognizing) {
      recognition.lang = 'en-IN';
      recognition.start();
      ignore_onend = false;
    }
  } else {
    gbl_PTT = "OFF";
    console.log("[PTT] Released");
    // PTT_Released(); // (comment preserved as in your code)
    textarea.value += '\r\nRECEIVING\r\n';

    if (recognizing) {
      recognition.stop();
    }
  }
  textarea.scrollTop = textarea.scrollHeight;
}

/// END OF SPEECH PART

/// THE CODE BELOW WAS REPLACED TO REDUCE LATENCY

/* async function getEnhancedAndAddTrancript() {
        console.log("OpenAI Enhanced Script Requested");
        AwaitedReplyFromOpenAi = "YES";
        isFinalizing = true;

        try {
            enhancedTranscript = await retryEnhanceTranscript(gblSpeechRecognised, gbl_LastExpectedResponseFromPilot, maxRetries = 3, retryDelay = 7000)
            // enhancedTranscript = await enhanceTranscriptWithOpenAI(gblSpeechRecognised,gbl_LastExpectedResponseFromPilot ); // OLD FUNCTION BEING REPLACED
            progress('80%');
            console.log("OpenAI Enhanced Script Recieved 80%");
            enhancedTranscript = validateTranscript(gblSpeechRecognised, enhancedTranscript);

            if (enhancedTranscript) {
                await addTranscriptLine("Pilot", enhancedTranscript);
                progress('85%');
                console.log("OpenAI Enhanced Script Added To Transcript 85%");
                // REMOVING NUMERIC SCORE
                // const score = await getSimilarityScore(gbl_LastExpectedResponseFromPilot, enhancedTranscript);
                // progress('90%');
                console.log("OpenAI Semantic Score Requested");
                var score_semantic = await semanticCheckWithDebrief(gbl_LastExpectedResponseFromPilot, cleanSentence(enhancedTranscript));
                progress('90%');
                console.log("OpenAI Semantic Check Recieved 90%");
              // if the rep url parameter is Y then add the Expected Call To Transcript
              if (gbl_Report == "Y"){
                await addTranscriptLine("Reff Call", gbl_LastExpectedResponseFromPilot);
                console.log("OpenAI Semanctic Score Added To Transcript");
              }

              var biasForUnrecognizedWords = countUnrecognized(enhancedTranscript) * 5;

              // ADDING 5 MARKS TO SCORE FOR ERRORS
                score_semantic = score_semantic + biasForUnrecognizedWords + gbl_QuestionBias;
                if (score_semantic > 100) score_semantic = 100;

                gbl_Score += score_semantic; // Add up the SEMANTIC scores one by one
                gbl_ScoreCounter += 1; // Increment the Score Counter
                gbl_ScorePercentageMarks = Math.ceil(gbl_Score / gbl_ScoreCounter);

                // var str_score = score.toString();
                var str_score_semantic = score_semantic.toString();
                var both_Scores = str_score_semantic  + "%" ;// + " Semantic" ; // str_score + " Numeric " ;
                await addTranscriptLine("Score", both_Scores); // await addTranscriptLine("SCORE", score);
                await addTranscriptLine("Debrief", gbl_CallDebrief);
                progress('95%');
                console.log("OpenAI Semantic Check Recieved 95%");
            } else {
                // If enhancement fails, use the original transcript
                await addTranscriptLine("Pilot", final_transcript);
            }
        } catch (error) {
            console.error("Error enhancing transcript:", error);

            // If any error occurs, fallback to using the original transcript
            await addTranscriptLine("Pilot", final_transcript);
        } finally {
            AwaitedReplyFromOpenAi = "NO";
            isFinalizing = false;
            progress('100%');
            console.log("PTT Released 100%");
            PTT_Released();

}
};
 */

async function getEnhancedAndAddTrancript() {
    console.log("OpenAI Enhanced Script Requested");
    AwaitedReplyFromOpenAi = "YES";
    isFinalizing = true;

    try {
        // ✅ Single combined call - uses default knownWaypoints from function definition
        const result = await enhanceAndScoreWithOpenAI({
            transcript: gblSpeechRecognised,
            checkFirstText: gbl_LastExpectedResponseFromPilot,
            reference: gbl_LastExpectedResponseFromPilot
            // knownWaypoints: [...] - NOT needed, uses default
        });

        enhancedTranscript = result.corrected;
        progress('80%');
        console.log("OpenAI Enhanced Script Received 80%");

        // Validate transcript
        enhancedTranscript = validateTranscript(gblSpeechRecognised, enhancedTranscript);

        if (enhancedTranscript) {
            // await addTranscriptLine("Pilot", gbl_WhisperText);
            await addTranscriptLine("Pilot", enhancedTranscript);
            progress('85%');
            console.log("OpenAI Enhanced Script Added To Transcript 85%");

            // Score already obtained from the same call
            var score_semantic = result.score;
            gbl_CallDebrief = result.debrief;
            
            progress('90%');
            console.log("OpenAI Semantic Check Received 90%");

            // Add reference call if report mode enabled
            if (gbl_Report == "Y") {
                await addTranscriptLine("Reff Call", gbl_LastExpectedResponseFromPilot);
                console.log("OpenAI Semantic Score Added To Transcript");
            }

            // Apply bias for unrecognized words
            var biasForUnrecognizedWords = countUnrecognized(enhancedTranscript) * 5;
            score_semantic = score_semantic + biasForUnrecognizedWords + gbl_QuestionBias;
            if (score_semantic > 100) score_semantic = 100;

            // Update global scores
            gbl_Score += score_semantic;
            gbl_ScoreCounter += 1;
            //gbl_ScorePercentageMarks = Math.ceil(gbl_Score / gbl_ScoreCounter);
            gbl_ScorePercentageMarks = Math.ceil((gbl_Score + gbl_Examiner_Interjection_Marks)/ (gbl_ScoreCounter)+1);
            // Add score and debrief to transcript
            var str_score_semantic = score_semantic.toString();
            var both_Scores = str_score_semantic + "%";
            await addTranscriptLine("Score", both_Scores);
            await addTranscriptLine("Debrief", gbl_CallDebrief);
            progress('95%');

            console.log("OpenAI Semantic Check Received 95%");
        } else {
            // If enhancement fails, use original transcript
            await addTranscriptLine("Pilot", final_transcript);
        }
    } catch (error) {
        console.error("Error enhancing transcript:", error);
        // Fallback to original transcript on error
        await addTranscriptLine("Pilot", final_transcript);
    } finally {
        AwaitedReplyFromOpenAi = "NO";
        isFinalizing = false;
        progress('100%');
        console.log("PTT Released 100%");
        // document.getElementById('TxMsg').textContent = 'ATC Tx Coming In....';
        PTT_Released();
    }
}

/// LOWER RETRY FUNCTION ALSO COMMENTED OUT WHEN THE ABOVE FUNCTION WAS CHANGED
// THIS FUNCTION IS TO FORCE A RETRY FOR A RETURN FROM OPENAI FOR TRANSCRIPT ENHANCEMENT

/* async function retryEnhanceTranscript(gblSpeechRecognised, gbl_LastExpectedResponseFromPilot, maxRetries = 3, retryDelay = 10000) {
    let attempts = 0;
    let enhancedTranscript = gblSpeechRecognised; // Initialize with original transcript as a fallback

    while (attempts < maxRetries) {
        try {
            console.log(`Attempt ${attempts + 1} to enhance transcript...`);
            const result = await enhanceTranscriptWithOpenAI(gblSpeechRecognised, gbl_LastExpectedResponseFromPilot);

            // Assuming enhanceTranscriptWithOpenAI returns the improved transcript or the original if it couldn't enhance
            // We consider a successful enhancement if the result is different from the original transcript
            // Or if you have a more robust way to determine success (e.g., if it's not 'UNRECOGNIZED' everywhere)
            if (result && result !== gblSpeechRecognised) {
                console.log('Transcript enhanced successfully!');
                return result; // Success!
            } else {
                // If the function returned the original transcript, it means it failed to enhance
                // Or if it returned 'UNRECOGNIZED' extensively, you might consider it a soft failure
                console.log('Enhancement attempt resulted in original transcript or an unenhanced state. Retrying...');
                attempts++;
                if (attempts < maxRetries) {
                    await new Promise(resolve => setTimeout(resolve, retryDelay));
                }
            }
        } catch (error) {
            console.error(`Error during transcript enhancement attempt ${attempts + 1}:`, error);
            attempts++;
            if (attempts < maxRetries) {
                console.log(`Retrying in ${retryDelay / 1000} seconds...`);
                await new Promise(resolve => setTimeout(resolve, retryDelay));
            }
        }
    }

    console.warn(`Failed to enhance transcript after ${maxRetries} attempts. Returning original transcript.`);
    return enhancedTranscript; // Return the original transcript if all retries fail
}

// How you would call it:
(async () => {
    // Assume gblSpeechRecognised and gbl_LastExpectedResponseFromPilot are defined
    // let gblSpeechRecognised = "client to 240";
    // let gbl_LastExpectedResponseFromPilot = "Climb To Level 240";

    const enhancedTranscript = await retryEnhanceTranscript(gblSpeechRecognised, gbl_LastExpectedResponseFromPilot);
    console.log("Final Enhanced Transcript:", enhancedTranscript);
    // Your subsequent code lines will execute after this has completed,
    // whether successfully or after all retries.
})(); */

// END OF RETRY FUNCTION TO GET RESPONSE FROM OPENAI

// Validation function for enhanced transcript
function validateTranscript(original, enhanced) {
    const originalWords = original.split(" ");
    const enhancedWords = enhanced.split(" ");

    // If enhanced words exceed original words by a significant margin, it's adding phrases
    if (enhancedWords.length > originalWords.length + 5) {
        console.warn("Enhanced transcript seems to add extra words. Reverting to original.");
        return original;
    }

    return enhanced;
}

// ── TRANSCRIPT LINE ID COUNTER ─────────────────────────────────────────────
let transcriptLineId = 0;

// ── FORMAT OFFSET AS [MM:SS] ───────────────────────────────────────────────
function formatOffset(offsetSeconds) {
  if (offsetSeconds === null || offsetSeconds === undefined) return '[--:--]';
  const m = Math.floor(offsetSeconds / 60).toString().padStart(2, '0');
  const s = Math.floor(offsetSeconds % 60).toString().padStart(2, '0');
  return `[${m}:${s}]`;
}

// ── MAIN TRANSCRIPT LINE ADDER ─────────────────────────────────────────────
async function addTranscriptLine(speaker, message) {
  const pretty = formatTranscriptMessage(message);

  let offset;

  if (window.gbl_SpeakTimeQueue && window.gbl_SpeakTimeQueue.length > 0) {
    // Consume the oldest queued speak-time — this is when audio actually started
    offset = window.gbl_SpeakTimeQueue.shift();
  } else {
    // Queue empty — calculate from now (safe fallback for TTS/Captain lines
    // that are immediate and never push to the queue)
    const epoch = window.gbl_RecordingStartEpoch ?? null;
    offset = epoch ? parseFloat(((Date.now() - epoch) / 1000).toFixed(2)) : null;
  }

  const entry = {
    id      : ++transcriptLineId,
    offset  : offset,
    speaker : speaker,
    text    : pretty,
  };

  transcriptLines.push(entry);
  console.log(`Transcript [${formatOffset(offset)}] ${speaker}: ${pretty}`);
}

// ── SAVE TRANSCRIPT JSON (called from generateReport) ─────────────────────
async function saveTranscriptJSON() {

  // Build filename directly from globals — avoids dependency on the inner
  // baseFilename() function that is scoped inside generateReport()
  const sessionName = `${window.gbl_firstName ?? 'Unknown'}_${window.gbl_lastName ?? 'Unknown'}_${window.gbl_computerNumber ?? '000'}_${window.gbl_date ?? 'nodate'}`;

  const payload = {
    sessionId           : sessionName,
    candidateId         : window.gbl_computerNumber ?? '',
    recordingStartEpoch : window.gbl_RecordingStartEpoch ?? null,
    videoFile           : window.obsRTR?.sessionInfo?.obsVideoFile ?? null,
    videoPath           : window.obsRTR?.sessionInfo?.obsVideoPath ?? null,
    generatedAt         : new Date().toISOString(),
    lines               : transcriptLines,
  };

  const json     = JSON.stringify(payload, null, 2);
  const blob     = new Blob([json], { type: 'application/json' });
  const filename = `${sessionName}_transcript.json`;

  // Local download
  const a    = document.createElement('a');
  a.href     = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);

  // Server upload
  await uploadTranscriptJSONToServer(blob, filename);

  console.log(`[TRANSCRIPT-JSON] Saved: ${filename}`);
  return payload;
}

// ── UPLOAD TRANSCRIPT JSON TO SERVER ──────────────────────────────────────
async function uploadTranscriptJSONToServer(blob, filename) {
return;
}

// ---------- Helper: pretty-print a radio call for printing ----------
function formatTranscriptMessage(raw) {
  if (!raw) return "";
  let s = String(raw).trim();

  // 0) Normalize whitespace around punctuation; collapse spaces
  s = s.replace(/\s*([,.:;])\s*/g, "$1 "); // one space after punctuation
  s = s.replace(/\s+/g, " ");

  // 1) Collapse spaced-out numbers: "1 0 0 2" -> "1002"
  s = s.replace(/(?<!\d)(\d(?:\s+\d){1,})(?!\d)/g, m => m.replace(/\s+/g, ""));

  // 2) Normalize common aviation acronyms (allow internal spaces/hyphens)
  const ACRONYMS = [
    "ATIS","QNH","QFE","ILS","VOR","DME","NDB","RNAV","VMC","IMC","IFR","VFR",
    "METAR","TAF","UTC","RWY","ADS-B","TCAS"
  ];
  for (const ac of ACRONYMS) {
    const plain = ac.replace(/-/g, "");                     // ADS-B -> ADSB
    const spaced = plain.split("").join("\\s*");            // A\\s*D\\s*S\\s*B
    const re = new RegExp(spaced, "ig");
    s = s.replace(re, ac);                                  // keep canonical form/case
  }

  // 3) Fix common lexical quirks
  s = s.replace(/\bScatterd\b/gi, "Scattered"); // sample typo in input

  // 4) Do NOT allow a comma between these labels and their numeric value/units
  const LABELS_JOIN_NO_COMMA = [
    "At Time","Runway In Use","Reporting Winds","Visibility",
    "Clouds Scattered At","Temperature","Dew Point Temperature",
    "QNH","Gusting","Heading","Flight Level","Level"
  ];
  for (const lbl of LABELS_JOIN_NO_COMMA) {
    // e.g., "At Time, 1002" -> "At Time 1002"
    const reDigit = new RegExp(`\\b(${lbl})\\b\\s*,\\s*(?=\\d)`, "gi");
    s = s.replace(reDigit, "$1 ");
    // e.g., "Heading, 350" -> "Heading 350"
    const reWordNum = new RegExp(`\\b(${lbl})\\b\\s*,\\s*(?=[A-Za-z]*\\s*\\d)`, "gi");
    s = s.replace(reWordNum, "$1 ");
  }

  // Label→unit tightening for winds: remove comma before "knots" or units
  s = s.replace(/(\d)\s*,\s*(knots?\b)/gi, "$1 $2");                   // "23, knots" -> "23 knots"
  s = s.replace(/(\b\d{3})\s*,\s*(\d+)\s+(knots?\b)/gi, "$1 $2 $3");   // "170, 8 knots" -> "170 8 knots"

  // 5) Insert commas BETWEEN segments (not inside label→value)
  // Segment starters (extend as needed)
  const SEGMENT_STARTS = [
    "Information","Runway In Use","Delhi","Reporting Winds","Visibility",
    "Clouds Scattered At","Temperature","Dew Point Temperature","QNH",
    "Climbing","Descending","Heading","Will Relay To","Copied","From"
  ];
  const segRegex = new RegExp(`(\\d|[A-Za-z)\\]])\\s+(?=(${SEGMENT_STARTS.join("|")})\\b)`, "g");
  s = s.replace(segRegex, "$1, ");

  // 6) Treat "From <A> To <B>" as one route block; add a comma AFTER it when followed by a segment
  s = s.replace(
    /\bFrom\s+[A-Za-z][A-Za-z\s]*?\s+To\s+[A-Za-z][A-Za-z\s]*?(?=\s+(Climbing|Descending|Heading|Will Relay To|Reporting Winds|Visibility|Temperature|Dew Point Temperature|QNH)\b)/gi,
    (m) => m + ","
  );

  // 7) Prefer a sentence break before "Will Relay To ..." if it follows a comma
  s = s.replace(/,\s+(Will Relay To\b)/g, ". $1");

  // 8) Title Case (preserve acronyms fully uppercase)
  function titleCase(text) {
    return text.replace(/\b([A-Za-z])([A-Za-z']*)\b/g, (m, a, b) => {
      const word = a + b;
      const upper = word.toUpperCase();
      if (ACRONYMS.includes(upper)) return upper;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });
  }
  s = titleCase(s);

  // 9) Final punctuation/spacing polish
  s = s.replace(/\s+([,.:;])/g, "$1");     // no space before punctuation
  s = s.replace(/\s*([,.:;])\s*/g, "$1 "); // one space after punctuation
  s = s.replace(/\s+/g, " ").trim();

  // Optional: tidy multiple periods
  s = s.replace(/\.{2,}/g, ".");

  return s;
}


// **********************************************************
// Download the transcript
function downloadTranscript() {
    const gbl_FullTranscript = transcriptLines.join('\r\n\r\n');
    const blob = new Blob([gbl_FullTranscript], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'transcript.txt';
    link.click();
    URL.revokeObjectURL(url);
}

// START OF OLD GENERATE REPORT FUNCTION BEFORE SPEECHMETRICS ADD ON
/* async function generateReport() {
  const { jsPDF } = window.jspdf;

  // ---- calls-only flag (global or URL param) ----
  function callsOnlyEnabled() {
    // 1) Try URL ?callsonly=
    let p = new URLSearchParams(window.location.search).get("callsonly");

    // Also support "#?callsonly=y" or "#callsonly=y" (some apps push state this way)
    if (p == null || p === "") {
      const hash = (window.location.hash || "").replace(/^#\?/, "").replace(/^#/, "");
      if (hash) p = new URLSearchParams(hash).get("callsonly");
    }

    // 2) Fall back to global ONLY if URL param is missing/empty
    const globalFlag =
      (typeof window.gbl_CallsOnly !== "undefined" && window.gbl_CallsOnly != null)
        ? String(window.gbl_CallsOnly)
        : "";

    const v = String((p && p !== "") ? p : globalFlag).trim().toLowerCase();

    // Accept common truthy values
    return v === "y" || v === "yes" || v === "1" || v === "true";
  }

  // ---------- Shared helpers ----------
  function addHeader(pdf, pageWidth, pageHeight) {
    let y = 10;
    const imgWidth = (216 / 96) * 72 / 2.5;
    const imgHeight = (148 / 96) * 72 / 2.5;
    pdf.addImage("img/DGCAheaderSml.jpg", "JPEG", (pageWidth - imgWidth) / 2, y, imgWidth, imgHeight);
    y += imgHeight + 10;

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.setTextColor(0, 0, 0);
    pdf.text("RTR(A) Practical Test Report", pageWidth / 2, y, { align: "center" });
    y += 15;
    return y;
  }

  function addReportInfoTable(pdf, pageWidth, pageHeight, yStart) {
    const tableStartX = 10;
    const keyColWidth = 60;
    const valueColStartX = tableStartX + keyColWidth + 20;
    const tableWidth = pageWidth - 20;
    const rowHeight = 10;
    let currentY = yStart;

    const reportInfo = [
      { key: "Date", value: gbl_date },
      { key: "Route Details", value: `${gbl_CALLSIGN} ---> ${gbl_DEP_AF} ${gbl_ROUTE} ${gbl_DEST_AF}` },
      { key: "First Name", value: gbl_firstName },
      { key: "Last Name", value: gbl_lastName },
      { key: "Computer Number", value: gbl_computerNumber },
      { key: "Role Number", value: gbl_roleNumber },
      { key: "Email Address", value: gbl_emailAddress },
      { key: "Mobile Number", value: gbl_mobileNumber },
      { key: "Pass/Fail", value: gbl_passFail },
      { key: "Radio Panel And TCAS Errors", value: gbl_RadioPanel_NotSet_Errors.toString() },
      { key: "Auto Score Marks", value: ` ${gbl_ScorePercentageMarks}% - ${(gbl_RadioPanel_NotSet_Errors * 2)}% Final Auto Score = ${gbl_ScorePercentageMarks - (gbl_RadioPanel_NotSet_Errors * 2)}% And Questions Completed = ${gbl_QuestionsCompleted} And Questions Skipped = ${gbl_QuestionsSkipped} So Final Score = ${Math.ceil((gbl_ScorePercentageMarks - (gbl_RadioPanel_NotSet_Errors * 2)) * (gbl_QuestionsCompleted/10))}` },
      { key: "Marks", value: gbl_marks },
      { key: "Remarks", value: gbl_remarks },
      { key: "Exam Time Start / End", value: ` ${gbl_ExamStart} / ${gbl_ExamEnd}` },
      { key: "Examiner", value: gbl_examiner },
      { key: "Exam Center", value: gbl_examCenter },
      { key: "Computer", value: gbl_computer },
    ];

    reportInfo.forEach((row) => {
      const wrappedValue = pdf.splitTextToSize(row.value, tableWidth - valueColStartX - 10);
      const textHeight = wrappedValue.length * 7;
      const currentRowHeight = Math.max(rowHeight, textHeight);

      if (currentY + currentRowHeight > pageHeight - 20) {
        pdf.addPage();
        currentY = 20;
      }

      pdf.rect(tableStartX, currentY, tableWidth, currentRowHeight);

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 139);
      pdf.text(`${row.key}:`, tableStartX + 5, currentY + 5);

      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(0, 0, 0);
      pdf.text(wrappedValue, valueColStartX, currentY + 5);

      currentY += currentRowHeight;
    });

    return currentY + 10;
  }

  // --- UPDATED: tighter margins + fixed first-column width for transcript ---
  function addTranscript(pdf, pageWidth, pageHeight, yStart, lines) {
    let yPosition = yStart;

    // Reduce left margin by ~1 cm (10 mm): 24 -> 14
    const marginLeft = 14;
    const marginRight = 14; // keep symmetry
    const innerWidth = pageWidth - marginLeft - marginRight;

    // Fix first column width to prevent spillover (using the 10 mm we freed)
    const labelColWidth = 40; // mm
    const gap = 2;            // small gap between columns
    const contentX = marginLeft + labelColWidth + gap;
    const contentWrapWidth = innerWidth - labelColWidth - gap;

    pdf.setFontSize(14);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(0, 128, 0);
    pdf.text("TRANSCRIPT", pageWidth / 2, yPosition, { align: "center" });
    yPosition += 10;

    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(0, 0, 0);

    const lineHeight = 6;

    lines.forEach((line) => {
      // page break check with some bottom padding
      if (yPosition > pageHeight - 30) {
        pdf.addPage();
        yPosition = 20;
      }

      const idx = (typeof line === "string") ? line.indexOf(": ") : -1;

      if (idx !== -1) {
        const label = line.slice(0, idx);
        const content = line.slice(idx + 2);

        // draw label in fixed-width column
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(128, 0, 128);
        // If a label is extremely long, allow it to wrap within the label column (keeps columns tidy)
        const wrappedLabel = pdf.splitTextToSize(label + ":", labelColWidth);
        pdf.text(wrappedLabel, marginLeft, yPosition);

        // content wraps strictly within remaining width
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(0, 0, 0);
        const wrappedContent = pdf.splitTextToSize(content, contentWrapWidth);
        pdf.text(wrappedContent, contentX, yPosition);

        // advance y by the taller of the two blocks
        const labelBlockHeight = wrappedLabel.length * lineHeight;
        const contentBlockHeight = wrappedContent.length * lineHeight;
        yPosition += Math.max(labelBlockHeight, contentBlockHeight);
      } else {
        const wrappedText = pdf.splitTextToSize(String(line || ""), innerWidth);
        pdf.text(wrappedText, marginLeft, yPosition);
        yPosition += (wrappedText.length * lineHeight);
      }
    });

    // page numbers from page 2 onwards
    const totalPages = pdf.getNumberOfPages();
    for (let i = 2; i <= totalPages; i++) {
      pdf.setPage(i);
      pdf.setFont("helvetica", "italic");
      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 0);
      pdf.text(`----Page No ${i}----`, pageWidth / 2, pdf.internal.pageSize.height - 10, { align: "center" });
    }
  }

  function baseFilename() {
    return `${gbl_firstName}_${gbl_lastName}_${gbl_computerNumber}_${gbl_date}`;
  }

  // ---------- PDF #1: Full report (always generated) ----------
  const pdf1 = new jsPDF(); // A4 portrait, units = mm
  const pageWidth1 = pdf1.internal.pageSize.width;
  const pageHeight1 = pdf1.internal.pageSize.height;

  let y1 = addHeader(pdf1, pageWidth1, pageHeight1);
  y1 = addReportInfoTable(pdf1, pageWidth1, pageHeight1, y1);

  pdf1.addPage();
  addTranscript(pdf1, pageWidth1, pageHeight1, 10, transcriptLines);

  const filename1 = `${baseFilename()}.pdf`;
  pdf1.save(filename1);
  uploadPdfToServer(pdf1, filename1);

  // ---------- PDF #2: Calls-only (only when enabled) ----------
  if (callsOnlyEnabled()) {
    const callsOnlyLines = transcriptLines.filter((line) => {
      const trimmed = (line || "").trim();
      return !/^(reff\s*call|score|debrief)\b/i.test(trimmed);
    });

    const pdf2 = new jsPDF();
    const pageWidth2 = pdf2.internal.pageSize.width;
    const pageHeight2 = pdf2.internal.pageSize.height;

    let y2 = addHeader(pdf2, pageWidth2, pageHeight2);
    y2 = addReportInfoTable(pdf2, pageWidth2, pageHeight2, y2);

    pdf2.addPage();
    addTranscript(pdf2, pageWidth2, pageHeight2, 10, callsOnlyLines);

    const filename2 = `${baseFilename()}_CALLS_ONLY_NO_SCORING.pdf`;
    pdf2.save(filename2);
    uploadPdfToServer(pdf2, filename2);
  }
} */
// END OF OLD GENERATE REPORT FUNCTION FULLY WORKING BEFORE SPEECHMETRICS ADDON

async function generateReport() {
  if (gbl_QuestionsCompleted >= 10) {
    gbl_QuestionsCompleted = 10;
  }
  const { jsPDF } = window.jspdf;

  // ---------- helper: get image dimensions from dataURL ----------
  function getImageDimensions(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl || typeof dataUrl !== "string") return resolve(null);
      const img = new Image();
      img.onload = () => resolve({ w: img.naturalWidth || img.width, h: img.naturalHeight || img.height });
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  // Preload candidate photo dims once (if photo exists)
  const candidatePhotoDataUrl = (typeof window.gbl_Candidate_Photo_Jpeg === "string" && window.gbl_Candidate_Photo_Jpeg.startsWith("data:image"))
    ? window.gbl_Candidate_Photo_Jpeg
    : "";
  const candidatePhotoDims = candidatePhotoDataUrl ? await getImageDimensions(candidatePhotoDataUrl) : null;

  // ---- calls-only flag (global or URL param) ----
  function callsOnlyEnabled() {
    let p = new URLSearchParams(window.location.search).get("callsonly");
    if (p == null || p === "") {
      const hash = (window.location.hash || "").replace(/^#\?/, "").replace(/^#/, "");
      if (hash) p = new URLSearchParams(hash).get("callsonly");
    }
    const globalFlag =
      (typeof window.gbl_CallsOnly !== "undefined" && window.gbl_CallsOnly != null)
        ? String(window.gbl_CallsOnly)
        : "";
    const v = String((p && p !== "") ? p : globalFlag).trim().toLowerCase();
    return v === "y" || v === "yes" || v === "1" || v === "true";
  }

  // ================== BEGIN BARCODE EXTENSION (SAFE TO DELETE) ==================
  function padMarks3(m) {
    const s = String(m ?? "").trim();
    const digits = s.replace(/\D+/g, "");
    return (digits === "" ? "000" : digits).padStart(3, "0").slice(-3);
  }

  function makeBarcodeValue(baseFilenameNoExt) {
    return `${baseFilenameNoExt}_MARKS-${padMarks3(window.gbl_marks)}`;
  }

  function renderBarcodeImagePng(barcodeValue, targetMmWidth, targetMmHeight) {
    if (typeof window.JsBarcode !== "function") {
      console.warn("[BARCODE] JsBarcode not loaded; skipping barcode.");
      return null;
    }

    const canvas = document.createElement("canvas");
    const pxPerMm = 6;
    const targetPxW = Math.max(300, Math.round(targetMmWidth * pxPerMm));
    const targetPxH = Math.max(80, Math.round(targetMmHeight * pxPerMm));

    const len = String(barcodeValue).length || 1;
    const quietZone = 10;
    const usableW = Math.max(100, targetPxW - quietZone * 2);

    const approxModules = Math.max(80, len * 11);
    const barThickness = Math.max(1, Math.floor(usableW / approxModules));

    try {
      canvas.width = targetPxW;
      canvas.height = targetPxH;

      window.JsBarcode(canvas, barcodeValue, {
        format: "CODE128",
        displayValue: false,
        margin: 0,
        height: targetPxH,
        width: barThickness
      });

      return canvas.toDataURL("image/png");
    } catch (e) {
      console.warn("[BARCODE] Failed to render barcode:", e);
      return null;
    }
  }
  // =================== END BARCODE EXTENSION (SAFE TO DELETE) ===================

  // ---------- Shared helpers ----------
  function addHeader(pdf, pageWidth, pageHeight) {
    let y = 10;
    const imgWidth = (216 / 96) * 72 / 2.5;
    const imgHeight = (148 / 96) * 72 / 2.5;
    pdf.addImage("img/DGCAheaderSml.jpg", "JPEG", (pageWidth - imgWidth) / 2, y, imgWidth, imgHeight);
    y += imgHeight + 10;

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.setTextColor(0, 0, 0);
    pdf.text("RTR(A) Practical Test Report", pageWidth / 2, y, { align: "center" });
    y += 15;
    return y;
  }

  function addReportInfoTable(pdf, pageWidth, pageHeight, yStart) {
    const tableStartX = 10;
    const keyColWidth = 60;
    const valueColStartX = tableStartX + keyColWidth + 20;
    const tableWidth = pageWidth - 20;
    const rowHeight = 10;
    let currentY = yStart;

    const reportInfo = [
      { key: "Date", value: gbl_date },
      { key: "Route Details", value: `${gbl_CALLSIGN} ---> ${gbl_DEP_AF} ${gbl_ROUTE} ${gbl_DEST_AF}` },
      { key: "First Name", value: gbl_firstName },
      { key: "Last Name", value: gbl_lastName },
      { key: "Computer Number", value: gbl_computerNumber },
      { key: "Role Number", value: gbl_roleNumber },
      { key: "Email Address", value: gbl_emailAddress },
      { key: "Mobile Number", value: gbl_mobileNumber },
      { key: "Pass/Fail", value: gbl_passFail },
      { key: "Radio Panel And TCAS Errors", value: gbl_RadioPanel_NotSet_Errors.toString() },
      { key: "Auto Score Marks", value: ` ${gbl_ScorePercentageMarks}% - ${(gbl_RadioPanel_NotSet_Errors * 2)}% Final Auto Score = ${gbl_ScorePercentageMarks - (gbl_RadioPanel_NotSet_Errors * 2)}% And Questions Completed = ${gbl_QuestionsCompleted} And Questions Skipped = ${gbl_QuestionsSkipped} So Final Score = ${Math.ceil((gbl_ScorePercentageMarks - (gbl_RadioPanel_NotSet_Errors * 2)) * (gbl_QuestionsCompleted/10))}` },
      { key: "Marks", value: gbl_marks },
      { key: "Remarks", value: gbl_remarks },
      { key: "Exam Time Start / End", value: ` ${gbl_ExamStart} / ${gbl_ExamEnd}` },
      { key: "Examiner", value: gbl_examiner },
      { key: "Exam Center", value: ` ${gbl_examCenter} :  ${gbl_Device_Location}` },
      { key: "Computer", value: gbl_computer },
      // ── NEW ROW: Video sync metadata ──────────────────────────────────────
      { key: "Video File (OBS)", value: window.obsRTR?.sessionInfo?.obsVideoFile ?? 'Not recorded' },
      { key: "Recording Start Epoch", value: window.gbl_RecordingStartEpoch ? String(window.gbl_RecordingStartEpoch) : 'N/A' },
    ];

    reportInfo.forEach((row) => {
      const wrappedValue = pdf.splitTextToSize(String(row.value ?? ''), tableWidth - valueColStartX - 10);
      const textHeight = wrappedValue.length * 7;
      const currentRowHeight = Math.max(rowHeight, textHeight);

      if (currentY + currentRowHeight > pageHeight - 20) {
        pdf.addPage();
        currentY = 20;
      }

      pdf.rect(tableStartX, currentY, tableWidth, currentRowHeight);

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 139);
      pdf.text(`${row.key}:`, tableStartX + 5, currentY + 5);

      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(0, 0, 0);
      pdf.text(wrappedValue, valueColStartX, currentY + 5);

      currentY += currentRowHeight;
    });

    // ================== BEGIN BARCODE EXTENSION (SAFE TO DELETE) ==================
    {
      const baseNoExt = baseFilename();
      const barcodeValue = makeBarcodeValue(baseNoExt);

      const barcodeRowHeight = 24;
      if (currentY + barcodeRowHeight > pageHeight - 20) {
        pdf.addPage();
        currentY = 20;
      }

      pdf.rect(tableStartX, currentY, tableWidth, barcodeRowHeight);

      const pad = 2;
      const areaX = tableStartX + pad;
      const areaY = currentY + pad;
      const areaW = tableWidth - pad * 2;
      const areaH = barcodeRowHeight - pad * 2;

      const png = renderBarcodeImagePng(barcodeValue, areaW, areaH);
      if (png) {
        pdf.addImage(png, "PNG", areaX, areaY, areaW, areaH);
      }

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(24);
      pdf.setTextColor(0, 0, 0);

      currentY += barcodeRowHeight;
    }
    // =================== END BARCODE EXTENSION (SAFE TO DELETE) ===================

    // ================== BEGIN CANDIDATE PHOTO ROW ==================
    {
      const havePhoto = !!candidatePhotoDataUrl && !!candidatePhotoDims && candidatePhotoDims.w > 0 && candidatePhotoDims.h > 0;

      const photoRowHeight = 40;
      if (currentY + photoRowHeight > pageHeight - 20) {
        pdf.addPage();
        currentY = 20;
      }

      pdf.rect(tableStartX, currentY, tableWidth, photoRowHeight);

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 139);
      pdf.text("Candidate Photo:", tableStartX + 5, currentY + 10);

      if (havePhoto) {
        const pad = 2;
        const halfW = tableWidth / 2;
        const boxX = tableStartX + halfW + pad;
        const boxY = currentY + pad;
        const boxW = halfW - pad * 2;
        const boxH = photoRowHeight - pad * 2;

        const imgWpx = candidatePhotoDims.w;
        const imgHpx = candidatePhotoDims.h;
        const imgAR = imgWpx / imgHpx;

        let drawW = boxW;
        let drawH = drawW / imgAR;
        if (drawH > boxH) {
          drawH = boxH;
          drawW = drawH * imgAR;
        }

        const drawX = boxX + (boxW - drawW) / 2;
        const drawY = boxY + (boxH - drawH) / 2;

        pdf.addImage(candidatePhotoDataUrl, "JPEG", drawX, drawY, drawW, drawH);
      } else {
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        pdf.setTextColor(0, 0, 0);
        pdf.text("(No photo captured)", tableStartX + 5, currentY + 18);
      }

      currentY += photoRowHeight;
    }
    // =================== END CANDIDATE PHOTO ROW ===================

    return currentY + 10;
  }

  // ── FULLY UPDATED addTranscript — handles structured objects + legacy strings ──
  function addTranscript(pdf, pageWidth, pageHeight, yStart, lines) {
    let yPosition = yStart;

    const marginLeft = 14;
    const marginRight = 14;
    const innerWidth = pageWidth - marginLeft - marginRight;

    const timestampColWidth = 16;   // mm for [MM:SS]
    const labelColWidth     = 36;   // mm for speaker name
    const gap               = 2;
    const contentX          = marginLeft + timestampColWidth + gap + labelColWidth + gap;
    const contentWrapWidth  = innerWidth - timestampColWidth - labelColWidth - (gap * 2);

    pdf.setFontSize(14);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(0, 128, 0);
    pdf.text("TRANSCRIPT", pageWidth / 2, yPosition, { align: "center" });
    yPosition += 6;

    // Column header row
    pdf.setFontSize(8);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(80, 80, 80);
    pdf.text("TIME",    marginLeft,                                         yPosition);
    pdf.text("SPEAKER", marginLeft + timestampColWidth + gap,               yPosition);
    pdf.text("RADIO CALL / ATC MESSAGE", contentX,                          yPosition);
    yPosition += 8;

    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(0, 0, 0);

    const lineHeight = 6;

    lines.forEach((entry) => {
      if (yPosition > pageHeight - 30) {
        pdf.addPage();
        yPosition = 20;
      }

      let timestamp, label, content;

      // ── Structured object (new format) ──
      if (typeof entry === 'object' && entry !== null && 'speaker' in entry) {
        timestamp = formatOffset(entry.offset);
        label     = entry.speaker;
        content   = entry.text;
      } else {
        // ── Legacy plain string fallback ──
        const str = String(entry || '');
        const idx = str.indexOf(': ');
        timestamp = '[--:--]';
        label     = idx !== -1 ? str.slice(0, idx) : '';
        content   = idx !== -1 ? str.slice(idx + 2) : str;
      }

      // Timestamp [MM:SS] — grey, small
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8);
      pdf.setTextColor(110, 110, 110);
      pdf.text(timestamp, marginLeft, yPosition);

      // Speaker label — bold, purple
      const labelX = marginLeft + timestampColWidth + gap;
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(10);
      pdf.setTextColor(128, 0, 128);
      const wrappedLabel = pdf.splitTextToSize(label + ':', labelColWidth);
      pdf.text(wrappedLabel, labelX, yPosition);

      // Content — normal, black
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(0, 0, 0);
      const wrappedContent = pdf.splitTextToSize(content, contentWrapWidth);
      pdf.text(wrappedContent, contentX, yPosition);

      const labelBlockHeight   = wrappedLabel.length   * lineHeight;
      const contentBlockHeight = wrappedContent.length * lineHeight;
      yPosition += Math.max(labelBlockHeight, contentBlockHeight);
    });

    // Page numbers
    const totalPages = pdf.getNumberOfPages();
    for (let i = 2; i <= totalPages; i++) {
      pdf.setPage(i);
      pdf.setFont("helvetica", "italic");
      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 0);
      pdf.text(`----Page No ${i}----`, pageWidth / 2, pdf.internal.pageSize.height - 10, { align: "center" });
    }
  }

  function baseFilename() {
    return `${gbl_firstName}_${gbl_lastName}_${gbl_computerNumber}_${gbl_date}`;
  }

  // ---------- PDF #1: Full report (always generated) ----------
  const pdf1 = new jsPDF();
  const pageWidth1  = pdf1.internal.pageSize.width;
  const pageHeight1 = pdf1.internal.pageSize.height;

  let y1 = addHeader(pdf1, pageWidth1, pageHeight1);
  y1 = addReportInfoTable(pdf1, pageWidth1, pageHeight1, y1);

  pdf1.addPage();
  addTranscript(pdf1, pageWidth1, pageHeight1, 10, transcriptLines);

  // ================== AI OVERALL DEBRIEF ==================
  try {
    const overallPct = (typeof window.gbl_ScorePercentageMarks === "number") ? window.gbl_ScorePercentageMarks : null;
    console.log("[AI OVERALL] requesting... overallPct=", overallPct, "lines=", transcriptLines?.length);

    const aiDebrief = await AI_GenerateOverallDebriefFromTranscript(transcriptLines, overallPct);

    console.log("[AI OVERALL] received type=", typeof aiDebrief, "keys=", aiDebrief && typeof aiDebrief === "object" ? Object.keys(aiDebrief) : "(n/a)");

    if (aiDebrief && aiDebrief.lines && aiDebrief.lines.length) {
      console.log("[AI OVERALL] rendering page. lines=", aiDebrief.lines.length);
      pdf1.addPage();
      AI_RenderOverallDebriefPage(pdf1, pageWidth1, pageHeight1, aiDebrief, overallPct);
    } else {
      console.warn("[AI OVERALL] no lines to render:", aiDebrief);
    }
  } catch (e) {
    console.warn("[AI OVERALL] Failed to generate overall debrief (fail-open):", e);
  }

  // ================== SPEECH METRICS ==================
  try {
    if (window.SpeechMetrics && typeof window.SpeechMetrics.renderMetricsSection === 'function') {
      pdf1.addPage();
      window.SpeechMetrics.renderMetricsSection(pdf1, pageWidth1, pageHeight1, {
        title: 'Pilot Speech Metrics and Accent Report',
        includeAccent: true,
      });
    } else {
      console.warn('[SPEECHMETRICS] speechmetrics.js not loaded; skipping metrics page.');
    }
  } catch (e) {
    console.warn('[SPEECHMETRICS] Failed to render metrics page:', e);
  }

  // ── SAVE TRANSCRIPT JSON before PDF (so JSON is always paired with PDF) ──
  await saveTranscriptJSON();

  const filename1 = `${baseFilename()}.pdf`;
  pdf1.save(filename1);
  uploadPdfToServer(pdf1, filename1);

  // ---------- PDF #2: Calls-only (only when enabled) ----------
  if (callsOnlyEnabled()) {
    const callsOnlyLines = transcriptLines.filter((entry) => {
      // Handle both object and legacy string
      const text = (typeof entry === 'object' && entry !== null)
        ? `${entry.speaker}: ${entry.text}`
        : String(entry || '');
      return !/^(reff\s*call|score|debrief)\b/i.test(text.trim());
    });

    const pdf2 = new jsPDF();
    const pageWidth2  = pdf2.internal.pageSize.width;
    const pageHeight2 = pdf2.internal.pageSize.height;

    let y2 = addHeader(pdf2, pageWidth2, pageHeight2);
    y2 = addReportInfoTable(pdf2, pageWidth2, pageHeight2, y2);

    pdf2.addPage();
    addTranscript(pdf2, pageWidth2, pageHeight2, 10, callsOnlyLines);

    try {
      if (window.SpeechMetrics && typeof window.SpeechMetrics.renderMetricsSection === 'function') {
        pdf2.addPage();
        window.SpeechMetrics.renderMetricsSection(pdf2, pageWidth2, pageHeight2, {
          title: 'Pilot Speech Metrics and Accent Report',
          includeAccent: true,
        });
      }
    } catch (e) {
      console.warn('[SPEECHMETRICS] Failed to render metrics page in calls-only PDF:', e);
    }

    const filename2 = `${baseFilename()}_CALLS_ONLY_NO_SCORING.pdf`;
    pdf2.save(filename2);
    uploadPdfToServer(pdf2, filename2);
  }
}



// upload the pdf transcript report to server
function uploadPdfToServer(pdf, filename) {
  // Convert the PDF to a Blob
  const pdfBlob = pdf.output('blob');

  // Create a FormData object to send the file
  const formData = new FormData();
  formData.append('file', pdfBlob, filename);

  // Send the file to the server using fetch API
  fetch('upload_pdf.php', {
      method: 'POST',
      body: formData,
  })
      .then(response => response.json())
      .then(data => {
          if (data.status === 'success') {
              console.log('PDF uploaded successfully:', data.message);
              alert('PDF uploaded successfully!');
          } else {
              console.error('Failed to upload PDF:', data.message);
              alert('Failed to upload PDF.');
          }
      })
      .catch(error => {
          console.error('Error uploading PDF:', error);
          alert('An error occurred while uploading the PDF.');
      });
} 

var gbl_CallDebrief = ""; // Global variable for detailed debrief

// Cache the most recent result so we don't call OpenAI twice
const __enhanceScoreCache = new Map(); 
// key: `${reference}|||${correctedTranscript}`  -> value: { score, debrief }


// -----------------------------------------------------------------------------
// ONE CALL: Correct + Score + Debrief (uses your fine-tuned 4o model)
// Returns { corrected, score, debrief }
// -----------------------------------------------------------------------------
// USING MODEL gpt-4.1-nano
// -----------------------------------------------------------------------------
// NOT USING HELPER BELOW NOW
// Helper: Smart dispatcher for GPT-4o / fine-tuned models and GPT-5 family
// -----------------------------------------------------------------------------
// Helper function for OpenAI API calls through PHP proxy
async function openaiJSON(endpoint, payload) {
    const response = await fetch(`openai_proxy.php?path=${encodeURIComponent(endpoint)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    return await response.json();
}

// Main function: Aviation radio call pronunciation correction and scoring
async function enhanceAndScoreWithOpenAI({
    transcript,
    checkFirstText = "",
    reference = "",
    knownWaypoints = [
        "Rolbat", "Boxyum", "Yumbox", "Jabtop", "Cutman", "Santar", "Golnot", "Palred",
        "Teljob", "Topjab", "Mancut", "Tarsan", "Notgol", "Redpal", "Poptip", "Badfol",
        "Wetbox", "Sadtop", "Butcan", "Sanbar", "Gotnom", "Palboy", "Mobtal", "Ratbol",
        "Yumkol", "Dadcot", "Putcan", "Wantap", "Folnat", "Walrat", "Posig", "Gurti",
        "Epkos", "Mabta", "Legos", "Agrom", "Lagam", "Laxik", "Bopri", "Xivil",
        "Gunri", "Bilan", "Kakid", "Otaba", "Oguna", "Nuvti", "Kevib", "Ismon",
        "Nikot", "Kamva", "Tamid", "Palko", "Dosat", "Sadev", "Vemdi", "Susik",
        "Sadgu", "Idola", "Saleg", "Nitag", "Vinep", "Pukir", "Pegta", "Davir",
        "Kamya", "Sapum", "Begon", "Tepal", "Aniro", "Opamo", "Sugli", "Dubox",
        "Mepiip", "Aktim", "Latid"
    ],
    knownAirports = [
        "Delhi", "Mumbai", "Kolkata", "Chennai", "Hyderabad", "Bangalore"		
    ],	
    
    knownStations = [
        "Delivery", "Ground", "Tower", "Departure", "Control", "Approach"
    ],
    
    knownCallsigns = [
        "United", "Redbird", "Diamond", "Speedbird", "Citation", "Global", "Jetbird"
    ]
}) {
    try {
        const waypointList = knownWaypoints.length > 0 ? knownWaypoints.join(", ") : "";
        const airportsList = knownAirports.length > 0 ? knownAirports.join(", ") : "";
        const stationsList = knownStations.length > 0 ? knownStations.join(", ") : "";
        const callsignsList = knownCallsigns.length > 0 ? knownCallsigns.join(", ") : "";

        // ===================== NEW SIMPLIFIED PROMPT =====================
        const systemPrompt = `You are a qualified aviation radio telephony examiner. Evaluate the trainee's radio call against the reference.

Your task:
1. Give a score from 0 to 100 based on how well the structure, intent, phraseology, and data (heading, levels, call signs) match.
2. Use these scoring guidelines:
  - Score 95–100: Excellent match with ICAO phraseology, no critical omissions.
  - Deduct 5–10 points for minor omissions (e.g. "T-CAS R A" vs "T-CAS R").
  - Deduct 10 points for every missing word other than flight levels, directions, call signs, or headings which are critical omissions.
  - Deduct 20–40 points if flight levels, directions, call signs, headings, squawk codes or speeds differ AND/OR are missing.
  - Cap score to 60 if any critical change or omission (e.g. wrong FL, heading, direction). In case of multiple critical changes or omissions, cap score to 30.
  - Do not penalize ICAO-compliant variations in phrasing or word order.
  - If the trainee uses the word "correction" followed by the correct amendment, treat the corrected portion as valid and disregard the original error for scoring, unless the same critical element (flight level, heading, call sign, direction) is still incorrect in the correction.
  - Award at least 70 points if a correction is properly made and the final corrected call is acceptable, unless there is a gross mistake in critical information repeated even after correction.

When evaluating, use the provided vocabulary lists (waypoints, airports, stations, callsigns) to help with pronunciation and accent variations - do not penalize pronunciation differences or if the words have acoustic similarity and phonetic closeness, if the intent is clear.  

3. Respond **ONLY in this format**:
Score: [number]
Debrief: [One line explanation of your assessment for the student. If the trainee included extra/superfluous but not incorrect information, acknowledge it as noted but clarify it did not reduce the score.]`;

        const userPrompt = `Reference Call: "${reference}"

Trainee Call: "${transcript}"

Known Waypoints (for pronunciation reference): ${waypointList}
Known Airports (for pronunciation reference): ${airportsList}
Known Stations (for pronunciation reference): ${stationsList}
Known Callsigns (for pronunciation reference): ${callsignsList}`;

        // ===================== API CALL =====================
        const resp = await fetch("openai_proxy.php?path=/v1/chat/completions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "gpt-4o",
                temperature: 0,
                service_tier: "priority",
                top_p: 1,
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: userPrompt }
                ],
                max_tokens: 300
            })
        });

        if (!resp.ok) {
            const error = await resp.text();
            console.error("OpenAI API error:", resp.status, error);
            return {
                corrected: transcript,
                score: 0,
                debrief: `API error: ${resp.status}`
            };
        }

        const data = await resp.json();
        let raw = data?.choices?.[0]?.message?.content ?? "";

        // ===================== SIMPLE PARSING =====================
        // Extract Score and Debrief from the response
        let score = 0;
        let debrief = "No response received.";

        const scoreMatch = raw.match(/Score:\s*(\d+)/i);
        const debriefMatch = raw.match(/Debrief:\s*(.+?)(?:\n|$)/is);

        if (scoreMatch) {
            score = parseInt(scoreMatch[1], 10);
            score = Math.max(0, Math.min(100, score)); // Clamp to 0-100
        }

        if (debriefMatch) {
            debrief = debriefMatch[1].trim();
        }

        // Return in the format expected by the rest of the code
        return {
            corrected: transcript, // Keep original transcript as "corrected"
            score: score,
            debrief: debrief
        };

    } catch (err) {
        console.error("enhanceAndScoreWithOpenAI error:", err.message);
        return {
            corrected: transcript,
            score: 0,
            debrief: `Error: ${err.message}`
        };
    }
}

// -----------------------------------------------------------------------------
// BACK-COMPAT WRAPPER #1 (KEEP YOUR CALLERS UNCHANGED):
// enhanceTranscriptWithOpenAI(transcript, checkFirstText) -> string (corrected)
// -----------------------------------------------------------------------------
async function enhanceTranscriptWithOpenAI(transcript, checkFirstText) {
  const { corrected, score, debrief } = await enhanceAndScoreWithOpenAI({
    transcript,
    checkFirstText,
    reference: checkFirstText || ""
  });
  console.log("Enhanced Transcript:", corrected);

  // Store to cache under the exact args wrapper #2 will use later:
  const ref = checkFirstText || "";
  const key = `${ref}|||${corrected}`;
  __enhanceScoreCache.set(key, { score, debrief });

  return corrected;
}


// -----------------------------------------------------------------------------
// BACK-COMPAT WRAPPER #2 (KEEP YOUR CALLERS UNCHANGED):
// semanticCheckWithDebrief(reference, input) -> number (sets gbl_CallDebrief)
// -----------------------------------------------------------------------------
async function semanticCheckWithDebrief(reference, input) {
  const key = `${reference || ""}|||${input || ""}`;

  // If wrapper #1 already ran this turn, we should have it cached:
  const cached = __enhanceScoreCache.get(key);
  if (cached) {
    window.gbl_CallDebrief = cached.debrief;
    return cached.score;
  }

  // Fallback (e.g., if called standalone or inputs differ):
  const { score, debrief } = await enhanceAndScoreWithOpenAI({
    transcript: input,
    checkFirstText: reference || "",
    reference
  });
  window.gbl_CallDebrief = debrief;
  return score;
}


/* /// OLDER ENHANCE AND SEMANTIC SCORING WITH DEBRIEF FUNCTIONS BELOW 

// ----------------------------------------------------------------------------
// Enhance transcript using OpenAI (via openaiJSON helper; model unchanged)
// ----------------------------------------------------------------------------
async function enhanceTranscriptWithOpenAI(transcript, checkFirstText) {
  try {
    const systemPrompt = `
You are an aviation communication assistant specializing in correcting input transcripts to strictly adhere to ICAO radiotelephony phraseology. Your task is to correct misrecognized words in the given transcription returning the closest matching word from ICAO radiotelephony phraseology. 

**IMPORTANT GUIDELINES**:
1. When attempting to find the best match for a word in the given transcript, check this **sentence** "${checkFirstText}" for an appropriate word first, because this is what the transcript should be if spoken correctly. 
2. Do NOT add, assume, or generate any new words that are not in the original transcript. Make sure that the text returned has all the words separated by a space. Make sure all the words are separate in the returned text.
3. Every Word in the input transcript must be checked and corrected if required, to ensure that all the returned words adhere to ICAO radiotelephony phraseology
4. You can also use a Phonetic Match to determine the best option to correct the transcript and determine which word it is in the ICAO Radio Telephony phraseology
- Some Examples of Phonetic Corrections follow, note these also include some examples when entire phrases i.e equal to or more than 2 words may need to be replaced for correction to meet ICAO radiotelephony phraseology: 
  "Aur BSM"  Corrected to : "RVSM"
  "aur VSM" corrected to : "RVSM"
  "are BSM" Corrected to : "RVSM"
  "For the"  Corrected to : "Further"
  "Besant"   Corrected to : "Descent"
  "I did'nt" Corrected to : "Ident"
  "Kokada"   Corrected to : "Kolkata"
  "Client To" Corrected to : "Climb To"
  "Tee Cash R A" Corrected To "T-CAS R A"
  "T Cash R A" Corrected To "T-CAS R A"
  "P Cash R A" Corrected To "T-CAS R A"
  "Pushpak" Corrected to "Push Back"
  "Taxi" Corrected to "Taxy"
  "Kolkata" Corrected to "KolKatta"
  "Turbo" Corrected to "Tower"
  "Apron To" Corrected to "Apron 2"
  "for the" Corrected to "Further"
  "send" corrected to "Descend"
  "collection corrected to Correction"
  "enable corrected to unable"

**Original Transcript**:
"${transcript}"

Please correct the transcription strictly based on the above guidelines.
`;

    const data = await openaiJSON("/v1/chat/completions", {
      model: "ft:gpt-4o-2024-08-06:personal:polaris03:Ah8apzPh",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: `
Correct this transcript to strictly adhere to ICAO Radio Telephony phraseology. Return only the corrected transcription as plain text. Donot add any extra words to the returned transcript. Also, Donot return any part of this message.
"${transcript}"

**Critical Rules**:
- In all probability the required word need to correct the incorrectly recognised word will exist in the sentence "${checkFirstText}". Give these the highest priority. Use Phonetic Matching To Ensure Better Correction.
- All words must be checked and returned. If a word cannot be corrected , return the word "UNRECOGNIZED" followed by the same word in brackets like this (Place The Unrecognised Word Here) in its place.
- The returned text must not contain the words "Corrected Transcript:" or any word other than those in the original transcript and the words corrected and thus replaced by you by you.

**Key Rules:**
- If a direct match to correct the aviation transcript is not found, use the context of a typical airline flight and standardized ICAO radio telephony Phraseology to determine the best match to correct it.
- Finally ensure that the first character of every word is capitalized before returning the text. i.e a sentence like climb level 240 , is returned as Climb Level 240.
`
        }
      ],
      max_tokens: 200,
      temperature: 0.0,
      presence_penalty: 0.0,
      frequency_penalty: 0.8
    });

    if (data.choices && data.choices.length > 0) {
      const improvedTranscript = data.choices[0].message.content.trim();
      console.log('Enhanced Transcript:', improvedTranscript);
      return improvedTranscript;
    } else {
      console.error('No valid response from OpenAI API.');
      return transcript; // fallback
    }
  } catch (error) {
    console.error("Error with OpenAI API:", error);
    return transcript; // fallback
  }
}


// ----------------------------------------------------------------------------
// GET SEMANTIC SCORE AND DEBRIEF (via openaiJSON helper; parsing unchanged)
// ----------------------------------------------------------------------------
async function semanticCheckWithDebrief(reference, input) {
  try {
    const data = await openaiJSON("/v1/chat/completions", {
      model: "gpt-4o",
      temperature: 0,
      messages: [
        {
          role: "system",
          content: `
You are a qualified aviation radio telephony examiner. Evaluate the trainee's radio call against the reference.

Your task:
1. Give a score from 0 to 100 based on how well the structure, intent, phraseology, and data (heading, levels, call signs) match.
2. Use these scoring guidelines:
  - Score 95–100: Excellent match with ICAO phraseology, no critical omissions.
  - Deduct 5–10 points for minor omissions (e.g. “T-CAS R A” vs “T-CAS R”).
  - Deduct 10 points for every missing word other than flight levels, directions, call signs, or headings which are critical omissions.
  - Deduct 20–40 points if flight levels, directions, call signs, or headings differ AND/OR are missing.
  - Cap score to 60 if any critical change or omission (e.g. wrong FL, heading, direction). In case of multiple critical changes or omissions, cap score to 30.
  - Do not penalize ICAO-compliant variations in phrasing or word order.
  - If the trainee uses the word “correction” followed by the correct amendment, treat the corrected portion as valid and disregard the original error for scoring, unless the same critical element (flight level, heading, call sign, direction) is still incorrect in the correction.
  - Award at least 70 points if a correction is properly made and the final corrected call is acceptable, unless there is a gross mistake in critical information repeated even after correction.
3. Respond ONLY in this format:

Score: [number]

Debrief: [One line explanation of your assessment for the student. If the trainee included extra/superfluous but not incorrect information, acknowledge it as noted but clarify it did not reduce the score.]
`
        },
        {
          role: "user",
          content: `Reference Call: "${reference}"\n\nTrainee Call: "${input}"`
        }
      ]
    });

    const result = data.choices[0].message.content.trim();

    const scoreMatch = result.match(/Score:\s*(\d{1,3})/i);
    const debriefMatch = result.match(/Debrief:\s*([\s\S]*)/i);

    const score = scoreMatch ? Math.max(0, Math.min(100, parseInt(scoreMatch[1], 10))) : 0;
    gbl_CallDebrief = debriefMatch ? debriefMatch[1].trim() : "No debrief provided.";

    return score;
  } catch (error) {
    console.error("Error in semanticCheckWithDebrief:", error);
    gbl_CallDebrief = "Error while processing call.";
    return 0;
  }
}
 */
/* =============================================================================
   AI OVERALL DEBRIEF (RUBRIC-STYLE, EVIDENCE-BASED)
   - Called at report generation time (generateReport) to insert a consolidated
     overall debrief page between TRANSCRIPT and SPEECH METRICS.
   - FAIL-OPEN: if AI call fails, report generation continues normally.
   - Keeps your existing deterministic scoring untouched.
   - UPDATED: handles structured transcript objects {id, offset, speaker, text}
     as well as legacy plain strings.
============================================================================= */

window.gbl_AI_OverallDebriefCache = window.gbl_AI_OverallDebriefCache || new Map();

/**
 * Normalise a single transcript entry to a plain string for AI consumption.
 * Handles both structured objects {id, offset, speaker, text} and legacy strings.
 * @param {object|string} entry
 * @returns {string}
 */
function _normaliseTranscriptEntry(entry) {
  if (typeof entry === 'object' && entry !== null && 'speaker' in entry) {
    const ts = (entry.offset !== null && entry.offset !== undefined)
      ? `[${String(Math.floor(entry.offset / 60)).padStart(2,'0')}:${String(Math.floor(entry.offset % 60)).padStart(2,'0')}] `
      : '';
    return `${ts}${entry.speaker}: ${entry.text}`;
  }
  return String(entry || '');
}

/**
 * Build a consolidated rubric debrief from the whole transcript.
 * @param {Array<object|string>} transcriptLines - typically window.transcriptLines
 * @param {number|null} overallPct - overall score percentage (0..100)
 * @returns {Promise<{title:string, lines:string[], rubric:Array, strictness:string}>}
 */
async function AI_GenerateOverallDebriefFromTranscript(transcriptLines, overallPct) {
  const lines = Array.isArray(transcriptLines) ? transcriptLines : [];
  const pct = (typeof overallPct === "number" && isFinite(overallPct))
    ? Math.max(0, Math.min(100, Math.round(overallPct)))
    : null;

  // Tone scaling
  let strictness = "NORMAL";
  if (pct != null && pct >= 80) strictness = "SUPPORTIVE";
  if (pct != null && pct < 60)  strictness = "STRICT";
  if (pct != null && pct < 40)  strictness = "VERY_STRICT";

  // ── NORMALISE all entries to plain strings before slicing and joining ──
  const normalisedLines = lines.map(_normaliseTranscriptEntry);

  // Reduce prompt size: keep last N lines, cap chars
  const lastN   = 220;
  const sliced  = normalisedLines.slice(Math.max(0, normalisedLines.length - lastN));
  let joined    = sliced.join("\n");
  const maxChars = 12000;
  if (joined.length > maxChars) joined = joined.slice(joined.length - maxChars);

  const cacheKey = strictness + "||" + (pct == null ? "NA" : pct) + "||" + joined.length + "||" + joined.slice(0, 200);
  if (window.gbl_AI_OverallDebriefCache.has(cacheKey)) {
    console.log("[AI OVERALL] cache hit");
    return window.gbl_AI_OverallDebriefCache.get(cacheKey);
  }

  console.log("[AI OVERALL] Generating overall debrief...", { strictness, pct, lines: lines.length });

  const systemPrompt = `
You are an ICAO radiotelephony examiner and instructor.
Create an overall, evidence-based debrief for the trainee based on the full transcript.
Do NOT invent events that are not in the transcript. Cite evidence by quoting very short fragments (<= 12 words) from the transcript.

Tone must follow STRICTNESS:
- SUPPORTIVE: acknowledge strengths; 2-3 improvement points.
- NORMAL: balanced.
- STRICT / VERY_STRICT: more direct, highlight safety-critical errors, expectations, and consequences in training terms.

Return ONLY strict JSON:
{
  "title": "Overall Performance Debrief (AI)",
  "strictness": "SUPPORTIVE|NORMAL|STRICT|VERY_STRICT",
  "rubric": [
     {"category":"Correctness",      "score":0-100, "evidence":["...","..."]},
     {"category":"Completeness",     "score":0-100, "evidence":["..."]},
     {"category":"Phraseology",      "score":0-100, "evidence":["..."]},
     {"category":"Brevity & Clarity","score":0-100, "evidence":["..."]},
     {"category":"Professionalism",  "score":0-100, "evidence":["..."]}
  ],
  "key_findings": ["...", "...", "..."],
  "action_plan":  ["...", "...", "..."]
}`;

  const userPrompt = `OVERALL_SCORE_PERCENT: ${pct == null ? "UNKNOWN" : pct}
STRICTNESS: ${strictness}

TRANSCRIPT (most recent lines, with timestamps):
${joined}
`;

  const resp = await fetch("openai_proxy.php?path=/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "gpt-4o",
      temperature: 0,
      top_p: 1,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user",   content: userPrompt   }
      ],
      max_tokens: 650
    })
  });

  if (!resp.ok) {
    const t = await resp.text();
    console.warn("[AI OVERALL] OpenAI error", resp.status, t);
    return null;
  }

  const data = await resp.json();
  const raw  = (data?.choices?.[0]?.message?.content || "").trim();
  let obj    = null;

  try {
    obj = JSON.parse(
      raw.replace(/^```json\s*/i, "")
         .replace(/^```\s*/i, "")
         .replace(/```$/i, "")
         .trim()
    );
  } catch (e) {
    console.warn("[AI OVERALL] JSON parse failed:", e && e.message ? e.message : e, raw.slice(0, 200));
    return null;
  }

  // Build structured output
  const out = {
    title        : obj.title        || "Overall Performance Debrief (AI)",
    strictness   : obj.strictness   || strictness,
    rubric       : Array.isArray(obj.rubric)        ? obj.rubric        : [],
    key_findings : Array.isArray(obj.key_findings)  ? obj.key_findings  : [],
    action_plan  : Array.isArray(obj.action_plan)   ? obj.action_plan   : [],
  };

  // Build printable lines for PDF
  const printable = [];

  if (out.key_findings.length) {
    printable.push("Key findings:");
    out.key_findings.slice(0, 8).forEach(b => printable.push("• " + String(b)));
    printable.push("");
  }

  if (out.action_plan.length) {
    printable.push("Action plan:");
    out.action_plan.slice(0, 8).forEach(b => printable.push("• " + String(b)));
    printable.push("");
  }

  if (out.rubric.length) {
    printable.push("Rubric summary:");
    out.rubric.slice(0, 8).forEach(r => {
      const cat = String(r.category || "Category");
      const sc  = (typeof r.score === "number") ? Math.round(r.score) : "";
      printable.push(`• ${cat}: ${sc}`);
      const ev  = Array.isArray(r.evidence) ? r.evidence : [];
      ev.slice(0, 2).forEach(evi => printable.push(`   - Evidence: "${String(evi)}"`));
    });
  }

  // Safety fallback
  if (!printable.length) {
    console.warn("[AI OVERALL] AI returned empty content — inserting fallback lines.");
    printable.push("Overall summary: Consolidated AI debrief could not extract structured findings from the transcript.");
    printable.push("Recommendation: Review the individual call debriefs in the transcript for detailed feedback.");
  }

  console.log("[AI OVERALL] printable lines:", printable.length);

  const result = {
    title      : out.title,
    strictness : out.strictness,
    rubric     : out.rubric,
    lines      : printable,
  };

  window.gbl_AI_OverallDebriefCache.set(cacheKey, result);
  return result;
}
/**
 * Render the overall debrief into the PDF as a single page (auto-wrapping).
 */
function AI_RenderOverallDebriefPage(pdf, pageWidth, pageHeight, aiDebrief, overallPct) {
  const title = aiDebrief?.title || "Overall Performance Debrief (AI)";
  const strictness = aiDebrief?.strictness || "NORMAL";
  const lines = Array.isArray(aiDebrief?.lines) ? aiDebrief.lines : [];

  let y = 16;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(14);
  pdf.setTextColor(0, 128, 0);
  pdf.text(title, pageWidth / 2, y, { align: "center" });

  y += 8;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.setTextColor(0, 0, 0);

  const pct = (typeof overallPct === "number") ? Math.max(0, Math.min(100, Math.round(overallPct))) : null;
  const header = `Overall Score: ${pct == null ? "N/A" : (pct + "%")}   |   Strictness: ${strictness}`;
  pdf.text(header, 14, y);
  y += 8;

  const maxWidth = pageWidth - 28;
  const lineHeight = 5;

  for (const l of lines) {
    const wrapped = pdf.splitTextToSize(String(l), maxWidth);
    for (const wl of wrapped) {
      if (y > pageHeight - 18) {
        pdf.addPage();
        y = 16;
      }
      pdf.text(wl, 14, y);
      y += lineHeight;
    }
  }
}
// ================== AI TTS: ICAO NUMBER PRONUNCIATION (FOR AI CORRECTIONS ONLY) ==================
window.AI_FormatIcaoForTTS = function AI_FormatIcaoForTTS(input) {
  let s = String(input || "");

  const DIG = {
    "0":"zero","1":"one","2":"two","3":"tree","4":"fower",
    "5":"fife","6":"six","7":"seven","8":"eight","9":"niner"
  };
  const speakDigits = (str) => String(str).split("").map(ch => DIG[ch] || ch).join(" ");
  const padLeft = (str, n) => String(str).padStart(n, "0");

  // Frequencies: 116.2 -> one one six decimal two (ICAO digit words)
  s = s.replace(/\b(\d{3})\.(\d)\b/g, (_, a, b) => `${speakDigits(a)} decimal ${speakDigits(b)}`);

  // Squawk: squawk 1625 -> squawk one six two fife
  s = s.replace(/\b(squawk)\s+(\d{4})\b/gi, (_, k, code) => `${k} ${speakDigits(code)}`);

  // QNH: QNH 1005 -> QNH one zero zero fife
  s = s.replace(/\b(QNH)\s+(\d{4})\b/gi, (_, k, q) => `${k} ${speakDigits(q)}`);

  // Runway: Runway 09 / Runway 9 -> Runway zero niner ; Runway 25L -> Runway two fife left
  s = s.replace(/\b(Runway)\s+(\d{1,2})(\s*(Left|Right|Center|Centre|L|R|C))?\b/gi, (_, k, num, suf, side) => {
    const rw = speakDigits(padLeft(num, 2));
    let lr = "";
    if (side) {
      const t = side.trim().toUpperCase();
      if (t === "L" || t === "LEFT") lr = " left";
      if (t === "R" || t === "RIGHT") lr = " right";
      if (t === "C" || t === "CENTER" || t === "CENTRE") lr = " center";
    }
    return `${k} ${rw}${lr}`;
  });

  // Heading: heading 80 -> heading zero eight zero ; heading 230 -> heading two tree zero
  s = s.replace(/\b(heading)\s+(\d{1,3})\b/gi, (_, k, hdg) => `${k} ${speakDigits(padLeft(hdg, 3))}`);

  // Flight Level: Flight level 380 / FL380 -> Flight level tree eight zero
  s = s.replace(/\b(Flight\s*Level|FL)\s*(\d{2,3})\b/gi, (_, k, lvl) => {
    const v = (String(lvl).length === 2) ? padLeft(lvl, 3) : String(lvl);
    return `Flight level ${speakDigits(v)}`;
  });

  // Altitude in feet: altitude 6000 -> altitude six zero zero zero (only if explicit "feet" or "ft" not present, keep simple)
  s = s.replace(/\b(altitude)\s+(\d{3,5})\b/gi, (_, k, alt) => `${k} ${speakDigits(alt)}`);

  // Callsign numeric part: "Speedbird 683" -> "Speedbird six eight tree"
  // (safe: only if letters+space+digits)
  s = s.replace(/\b([A-Za-z]{2,})\s+(\d{1,4})\b/g, (m, a, n) => `${a} ${speakDigits(n)}`);

  // Ensure "decimal tree" if digit 3 (already handled by DIG mapping)

  return s.replace(/\s+/g, " ").trim();
};

// THIS PART BELOW IS FOR TIME STAMPING ON THE TRANSCRIPT
// Global speak-time queue — push a timestamp the instant any audio begins.
// addTranscriptLine shifts from this queue instead of using Date.now().
window.gbl_SpeakTimeQueue = [];

function captureNowOffset() {
  const epoch = window.gbl_RecordingStartEpoch ?? null;
  return epoch ? parseFloat(((Date.now() - epoch) / 1000).toFixed(2)) : null;
}

function pushSpeakTime() {
  const offset = captureNowOffset();
  window.gbl_SpeakTimeQueue.push(offset);
  console.log(`[SPEAK-TIME] Queued offset ${offset}s  queue length=${window.gbl_SpeakTimeQueue.length}`);
}
