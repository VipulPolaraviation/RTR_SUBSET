/*QUESTION
EACH MAIN QUESTION CALL NEEDS TO SETUP ENVIRONMENT, BEFORE CAPTAIN CALLS FOR ACTION EITHER AS MAIN QUESTION OR A SUB-QUESTION, ONE FUNCTION CALL FOR EACH

EACH QUESTION OR SUB-QUESTION WILL HAVE TWO PARTS IN THE PPT_PRESSED AND PTT_RELEASED FUNCTIONS
1. THE PART HANDING THE ATC ANSWER TO THE CALL
2. ON READBACK, THE INITIATION OF NEXT SUBSECTION, OR INDICATION THAT THE MAIN QUESTION AND ITS SUB -QUESTIONS ARE COMPLETE
*/
var wrongCodeCtr = 0; // Need Global Var To Track Wrong TCAS Code Set By User, In U/S R/T

let appState = {
    currentMainFunction: null, // e.g., "func_Q1"
};

function restartFunction() {
    if (INTCOM.checked){
        INTCOM.checked = false;
        $('#INTCOM').prop('checked', false).trigger('change');

    }
    if (appState.currentMainFunction) {
        addTranscriptLine("SIT REPEATED","Situation at " + appState.currentMainFunction + " Repeated");
        window[appState.currentMainFunction](); // Dynamically call the main function
    } else {
        console.log("No function to restart"); // Handle case where no function has been set
    }
}

 function func_Q0() {
    //document.getElementById('TxMsg').textContent = '';
    document.getElementById("PTT").disabled = false;
    console.log(document.getElementById("PTT").value);
    markQuestionActive('Q1');   // stop flashing, shows purple (active)
    gbl_QuestionBias = 0;

    const QuestionNum = "**************************************  Question 0  ****************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q0";

    // SECTION:- 0 RADIO CHECK
    gbl_Question_No = "Q0";
    gbl_Question_RtCall ="DO_RADIO_CHECK";

    gbl_Q1_ATC_CS = gbl_DEP_CS + " Delivery";

    var HDG = Number(gbl_COURSE_WPT_1);
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    const EfisQNH = Number(gbl_DEP_QNH);
    
    set_efis_params(0, 0, HDG, 1000, 30, 5000, 0, 30, EfisQNH);
   
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    
    
    //setTimeout(reset_map_disp(),1000);
    
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 2;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
    
    
    // set_map_disp(gbl_next_wpt_number, "N", "N", "N", "N","");
    
    
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 0; //WE ARE IN BAY
    set_phase_of_flight();

 
    //CAPTAIN INITIATES CALL ASKIN FOR GETTING ATIS AND DELIVERY
     


    var whatspk = gbl_FO_Name + "," + " Please carry out a Radio Check With  " + gbl_Q1_ATC_CS + " On Delivery Frequency of " + genSpacedNumberString(gbl_DEP_DEL) + ". Set On V H F 1, and Select V H F 1  For Transmission";
say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
  document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
}});

    
} // END FUNC Q0

 function func_Q1() {
    // markQuestionActive('Q1');   // stop flashing, shows purple (active)
    
        setTimeout(function() {
        document.getElementById('TxMsg').textContent = '';
       }, 2000);
    
    gbl_QuestionBias = 0;

    const QuestionNum = "**************************************  Question 01  ****************************************";
    addTranscriptLine("**********", QuestionNum);

document.getElementById('GetAtis').disabled =false;

    appState.currentMainFunction = "func_Q1";
    gbl_ATIS_TAKEN = "YES";

    if(gbl_ATIS_TAKEN != "YES") {
    var whatspk = gbl_FO_Name + "," + " Please ensure that V H F 2  is Powered On and then use the ATIS Button to get the ATIS on V H F 2 Frequency 1 1 1 decimal 1. Only Then Call " + gbl_Q1_ATC_CS + " for clearance";
    say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
    document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
}});

    }

    // SECTION:- 1 DELIVERY
    gbl_Question_No = "Q1";
    gbl_Question_RtCall ="ASK_DELIVERY";

    gbl_Q1_ATC_CS = gbl_DEP_CS + " Delivery";

    var HDG = Number(gbl_COURSE_WPT_1);
    //SET FLIGHT PARAMS
    const EfisQNH = Number(gbl_DEP_QNH);
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(0, 0, HDG, 1000, 30, 5000, 0, 30, EfisQNH);
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    
    
    //setTimeout(reset_map_disp(),1000);
    
    
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 2;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
    
    //set_map_disp(gbl_next_wpt_number, "N", "N", "N", "N","");
    
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 0; //WE ARE IN BAY
    set_phase_of_flight();

// CAPTAIN INITIATES CALL ASKING FOR GETTING ATIS AND DELIVERY
var whatspk = gbl_FO_Name + ", " + "Ensure ATIS has been taken, if not do so now, and only then take delivery clearance from " + gbl_Q1_ATC_CS;

say(whatspk, gbl_voice_captain, 1, 1, { 
  onStart: () => {
    document.getElementById('Flt_Message').value += 
      '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n';
    addTranscriptLine("Captain", whatspk);
  }
});

} // END FUNC Q1

 function func_Q1A(){
    document.getElementById('TxMsg').textContent = '';
    gbl_QuestionBias = 0;

    const QuestionNum = "**************************************  Question 01 A  ************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q1A";

    // SECTION:-1 STARTUP
    gbl_Question_No = "Q1A";
    gbl_Question_RtCall ="ASK_STARTUP";
    
    gbl_Q1_ATC_CS = gbl_DEP_CS + " Ground";
    
     


    var whatspk = gbl_FO_Name + "," + " Request Pushback and StartUp from " + gbl_Q1_ATC_CS;
say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
  document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
}});

    
} // END OF FUNC Q1A

 function func_Q1B(){
    document.getElementById('TxMsg').textContent = '';
    gbl_QuestionBias = 0;

    const QuestionNum = "**************************************  Question 01 B  ************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q1B";

    // SECTION:-1 TAXY
    gbl_Question_No = "Q1B";
    gbl_Question_RtCall ="ASK_TAXY";
    
    gbl_Q1_ATC_CS = gbl_DEP_CS + " Ground";
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 1; //WE ARE TAXYING
    set_phase_of_flight();
    
     


    var whatspk = gbl_FO_Name + "," + " Request for Taxi";
say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
  document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
}});

} // END OF FUNC Q1B

 function func_Q1C(){
    document.getElementById('TxMsg').textContent = '';
    gbl_QuestionBias = 0;

    const QuestionNum = "**************************************  Question 01 C  ************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q1C";

    // SECTION:-1 TAKE OFF
    gbl_Question_No = "Q1C";
    gbl_Question_RtCall ="ASK_TAKEOFF";
    
    gbl_Q1_ATC_CS = gbl_DEP_CS + " Tower";
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 2; //WE ARE TAKING OFF
    set_phase_of_flight();
    
     


    if (TCASSET != "TARA") {
        var whatspk = gbl_FO_Name + "," + "Please Ensure that V H F Two is on 1 2 1 decimal 5 and then Set T Cas mode to T A R A, after that, Inform Tower We are Ready For Departure";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
 
    } else {
        var whatspk = gbl_FO_Name + "," + " Inform Tower We are Ready For Departure";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
    }
    gbl_Question_RtCall ="ASK_TAKEOFF";
} // END OF FUNC Q1C

 function func_Q2() {
    document.getElementById('TxMsg').textContent = '';
    document.getElementById("PTT").disabled = false;
    markQuestionActive('Q2');
    gbl_QuestionBias = 0;

    

    const QuestionNum = "**************************************  Question 02  ****************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q2";

    // SECTION:- 2 CLIMB
    gbl_Question_No = "Q2";
    gbl_Question_RtCall ="ASK_CLIMB";

    gbl_Q1_ATC_CS = gbl_DEP_CS + " Departure";

    var HDG = Number(gbl_COURSE_WPT_1);

    var SETALT = AltLow[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" ");
    //SET FLIGHT PARAM
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(10, 0, HDG, SETALT, 120, 10000, 10, 150, 1013);
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 2;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
    set_map_disp(gbl_next_wpt_number, "N", "Y", "N", "N","wx_small_left");
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 3; //WE ARE IN CLIMB
    set_phase_of_flight();
    // Set Runway Index Numbner, Required For Getting Runway and Associated Taxy instructions
    

    //CAPTAIN INITIATES CALL
     


    var whatspk = gbl_FO_Name + "," + " Request Further Climb From " + gbl_Q1_ATC_CS;
say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
  document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
}});

} // END FUNC Q2

 function func_Q2A() {
    document.getElementById('TxMsg').textContent = '';
    gbl_QuestionBias = 0;

    const QuestionNum = "**************************************  Question 02 A  ************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q2A";

    // SECTION:- 2 CLIMB
    gbl_Question_No = "Q2A";
    gbl_Question_RtCall ="ASK_TRAFFIC";

    gbl_Q1_ATC_CS = gbl_DEP_CS + " Departure";

    var HDG = Number(gbl_COURSE_WPT_1);
    
    var SETALT = AltMid[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" ");
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(10, 5, HDG, SETALT, 250, 15000, 15, 280, 1013.2);
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 2;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    set_map_disp(gbl_next_wpt_number, "N", "N", "N", "N","wx_general");
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 3; //WE ARE IN CLIMB
    set_phase_of_flight();

    //CAPTAIN INITIATES CALL
     


    var whatspk = gbl_FO_Name + "," + " I can hear some military traffic on " + genSpacedNumberString(gbl_DEP_APP) + " trying to contact departure." + " Look Out For Traffic." ;
say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
  document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
}});

    setTimeout(function() {
        set_map_disp(gbl_next_wpt_number, "Y", "N", "Y", "N","wx_general"); //your code to be executed after 1 second
       }, 9000);
    
    //CAPTAIN INITIATES CALL
    setTimeout(function() {
     


    var whatspk = gbl_FO_Name + "," + " Inform " + gbl_Q1_ATC_CS + " of T Cas R A." ;
say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
  document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
}});

    }, 27000);
      
} // END FUNC Q2A

function func_Q3() {
    document.getElementById('TxMsg').textContent = '';
    document.getElementById("PTT").disabled = false;
    markQuestionActive('Q3');
    gbl_QuestionBias = 0;


    const QuestionNum = "**************************************  Question 03  ****************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q3";

    // SECTION:- 3 CRUISE
    gbl_Question_No = "Q3";
    gbl_Question_RtCall = "CALL_POSITION";
    gbl_Q1_ATC_CS = gbl_DEP_CS + " Control";

    var HDG = Number(gbl_COURSE_WPT_2);
    var SETALT = AltMid[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" ");
    set_efis_params(5, -5, HDG, SETALT, 250, 38000, 5, 270, 1013.2);
    

    setTimeout(reset_map_disp(), 1000);
    gbl_next_wpt_number = 3;

    set_map_disp(gbl_next_wpt_number, "N", "Y", "N", "N", "wx_small_right");
    gbl_flt_disp_index = 4;
    set_phase_of_flight();

    lcdvhf1.text(0,1, String(gbl_DEP_FIR));
    gbl_VHF1_FreqSet = gbl_DEP_FIR;

    if (gbl_VHF1_OnOff != "ON" || gbl_VHF1_FreqSet != gbl_DEP_FIR || gbl_VHF1_TxSel != "ON") {
        document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" + '\r\n';
        var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
        gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
        
    }

    // PAUSE AND WAIT for correct frequency before moving forward!
    if (gbl_VHF1_FreqSet != gbl_DEP_FIR) {
        // Try again in 5 seconds
        setTimeout(func_Q3, 10000);
        return; // Stop further execution until next run
    }

    // If the frequency is set correctly, proceed with the rest of the function:
    var ATC_Call_Cruise = gbl_CALLSIGN + " " + gbl_Q1_ATC_CS + " Report at Position " + NatoStr(gbl_RTE_WPT_2) + ", With Your Flight Level Climbing Through";
    say(ATC_Call_Cruise, gbl_voice_DEP_CRTL, 1, 1);
    addTranscriptLine(gbl_Q1_ATC_CS, ATC_Call_Cruise);
    gbl_LastCallGiven = ATC_Call_Cruise;
    gbl_LastExpectedResponseFromPilot = "Report at Position " + NatoStr(gbl_RTE_WPT_2) + ", With Flight Level Cimbing Through, " + gbl_CALLSIGN;
    gbl_Question_RtCall = "CALL_POSITION";
} // END FUNC Q3


 function func_Q3A() {
    document.getElementById('TxMsg').textContent = '';
    gbl_QuestionBias = 0;

    const QuestionNum = "**************************************  Question 03 A  ************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q3A";

    // SECTION:- 3 CRUISE
    gbl_Question_No = "Q3A";
    gbl_Question_RtCall ="GUARD_CALL";

    gbl_Q1_ATC_CS = gbl_DEP_CS + " Control";

    var HDG = Number(gbl_COURSE_WPT_2);
    var SETALT = AltMid[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" ");
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(5, 0, HDG, SETALT, 160, 23000, 5, 180, 1013.2);
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 3;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
    set_map_disp(gbl_next_wpt_number, "Y", "Y", "N", "N","wx_general");
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 4; //WE ARE IN CRUISE
    set_phase_of_flight();
    
	
    gbl_Calling_CS = CallSign[RndNum(20)];
    gbl_Relay_CS = CallSign[RndNum(20)];

        if (gbl_VHF2_OnOff === "OFF" || gbl_VHF2_FreqSet != "121.5" || gbl_VHF2_VolSet < 60 ) {
                       
            var ExtCall = gbl_CALLSIGN + " From " + gbl_Calling_CS + " " + gbl_Relay_CS + " is calling you on International Guard Frequency of 1 2 1 decimal 5";
            gbl_InternationalGuard_Monitoring = "International Guard Not Monitored, Was Reminded";
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1; // capture an error if the pilot does not maintain international guard

            say(ExtCall, gbl_voice_Calling, 1, 1); //Some Aircraft Calls
            addTranscriptLine(gbl_Calling_CS,ExtCall); //add the generated speech text to the script
            gbl_LastCallGiven = ExtCall;
            //gbl_LastExpectedResponseFromPilot = removeSpacesCS(gbl_Relay_CS) + " " + removeSpacesCS(gbl_CALLSIGN) + " Go ahead" ; //with your message, will relay to " + gbl_Q1_ATC_CS;

            var whatspk = gbl_FO_Name + "," + " Set V H F Two on International Guard Frequency of 1 2 1 decimal 5 and Call " + gbl_Relay_CS + " using V H F 2";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});

            gbl_LastCallGiven = ExtCall;
            gbl_Question_RtCall = "CAPT_SAY_CALL_RELAYAC_ON_GUARD";            
        } else {

            var Relay_CS_Message = gbl_CALLSIGN + " " + gbl_Relay_CS + " On Guard, 1 2 1 decimal 5 " + " Request Message Relay To " + gbl_Q1_ATC_CS;
            gbl_InternationalGuard_Monitoring = "International Guard Monitored";
            say(Relay_CS_Message, gbl_voice_Relay, 1, 1);
            addTranscriptLine(gbl_Relay_CS,Relay_CS_Message); //add the generated speech text to the script
            gbl_LastCallGiven = Relay_CS_Message;
            gbl_LastExpectedResponseFromPilot = removeSpacesCS(gbl_Relay_CS) + " " + removeSpacesCS(gbl_CALLSIGN) + " Go ahead with your message, will relay to " + gbl_Q1_ATC_CS;
            gbl_Question_RtCall = "GUARD_CALL_REC_FROM_RELAYAC";  
        } // END FUNC Q3A
}
function func_Q4(){
    document.getElementById('TxMsg').textContent = '';
    document.getElementById("PTT").disabled = false;
    markQuestionActive('Q4');
    gbl_QuestionBias = 0;



    const QuestionNum = "**************************************  Question 04  ****************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q4";

    // SECTION:- 4 CRUISE
    gbl_Question_No = "Q4";
    gbl_Question_RtCall ="ASK_MAYDAY";

    gbl_Q1_ATC_CS = gbl_DEP_CS + " Control";

    var HDG = Number(gbl_COURSE_WPT_3);
    var SETALT = AltHigh[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" ");    
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(-5, 15, HDG, SETALT, 180, 37000, -10, 200, 1013.2);
    // gbl_CurrLevel = "3 7 0";
    gbl_CurrHeading = gbl_COURSE_WPT_3;
    gbl_CurrSpeed = 180;
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 4;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
    set_map_disp(gbl_next_wpt_number, "Y", "Y", "N", "N","wx_squal");
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 4; //WE ARE IN CRUISE
    set_phase_of_flight();


    //FIRE WARNING
	gbl_warningtype = 3;
	set_wx();
    setTimeout(function() {
         

        
        var whatspk = gbl_FO_Name + "," + " Our Aircraft is on Fire. Give a Distress Call. We will return to " + gbl_DEP_CS ;// departure airport" ;
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
    }, 6000);
	gbl_Question_RtCall = "ASK_MAYDAY";
}

function func_Q4A() {
    document.getElementById('TxMsg').textContent = '';
    gbl_QuestionBias = 0;

    const QuestionNum = "**************************************  Question 04 A  ************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q4A";

    // SECTION:- 4 CRUISE
    gbl_Question_No = "Q4A";
    gbl_Question_RtCall ="ASK_REVOKE_MAYDAY";

    gbl_Q1_ATC_CS = gbl_DEP_CS + " Control";

    var HDG = Number(gbl_COURSE_WPT_3);
    var SETALT = AltHigh[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" "); 
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(-5, 5, HDG, SETALT, 180, 20000, -5, 200, 1013.2);
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 4;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    set_map_disp(gbl_next_wpt_number, "Y", "N", "N", "N","wx_squal");
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 4; //WE ARE IN CRUISE
    set_phase_of_flight();

    //FIRE WARNING
	gbl_warningtype = 15;
	reset_wx();
    //setTimeout(function() {
     

    
    var whatspk = gbl_FO_Name + "," + " The Fire has been extinguished, Revoke Mayday" ;
say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
  document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
}});

    //}, 5000);
	gbl_Question_RtCall ="ASK_REVOKE_MAYDAY";
}

function func_Q5(){
    document.getElementById('TxMsg').textContent = '';
    document.getElementById("PTT").disabled = false;
    markQuestionActive('Q5');
    gbl_QuestionBias = 0;



    const QuestionNum = "**************************************  Question 05  ****************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q5";

    // SECTION:- 5 CRUISE RADIO COMMUNICATION FALURE
    gbl_Question_No = "Q5";
    gbl_Question_RtCall ="ASK_RADIOFAIL";

    gbl_Q1_ATC_CS = gbl_DEP_CS + " control";

    var HDG = Number(gbl_COURSE_WPT_3);
    var SETALT = AltHigh[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" "); 
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(0, 0, HDG, SETALT, 180, 37000, 10, 240, 1013.2);
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 4;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
    set_map_disp(gbl_next_wpt_number, "N", "Y", "N", "N","wx_general");
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 4; //WE ARE IN CRUISE
    set_phase_of_flight();

    //RADIO RECEPTION FAILURE ONLY VHF2 WORKING
	gbl_warningtype = 6;
	set_wx();
    setTimeout(function() {
         
        var whatspk = gbl_FO_Name + "," + " We have Total Reception Failure, I cant hear any modulation on the radios. However, V H F two may be working. Set Communication Failure Squawk, and give a blind Call to " + gbl_Q1_ATC_CS +  " using V H F two and Announce our Squawk Code Set" ;
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
    }, 2000);
	gbl_Question_RtCall = "ASK_RADIOFAIL";
}

function func_Q6(){
    document.getElementById('TxMsg').textContent = '';
    document.getElementById("PTT").disabled = false;
    markQuestionActive('Q6');
    gbl_QuestionBias = 0;


    const QuestionNum = "**************************************  Question 06  ****************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q6";

    // SECTION:- 6 CRUISE SELCAL
    gbl_Question_No = "Q6";
    gbl_Question_RtCall = "ASK_ANSWER_SELCAL";

    gbl_Q1_ATC_CS = gbl_DEP_CS + " Radio";

    var HDG = Number(gbl_COURSE_WPT_3);
    var SETALT = AltHigh[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" "); 

    // SET FLIGHT PARAMS
    set_efis_params(0, 0, HDG, SETALT, 190, 39000, 0, 220, 1013.2);

    // MAP
    setTimeout(reset_map_disp(), 1000); // left as-is
    gbl_next_wpt_number = 4;
    set_map_disp(gbl_next_wpt_number, "Y", "Y", "N", "N", "wx_green");

    // PHASE OF FLIGHT
    gbl_flt_disp_index = 4; // CRUISE
    set_phase_of_flight();

    // ---- HF gating & SELCAL trigger ----
    const hfReady = () => (gbl_HF_OnOff === "ON" && gbl_HF_FreqSet == gbl_HF_PRI); // AND, not OR
    const armSelcal = () => {
        selcal.checked = true;
        selcal_change(); // TRIGGER SELCAL
        afterSelcalPrompt(); // only speak "answer the SELCAL" after SELCAL actually fires
    };

    // Captain’s “answer the SELCAL” prompt happens only AFTER SELCAL is triggered
    function afterSelcalPrompt() {
        setTimeout(function () {
            document.getElementById('Flt_Message').value += '\r\n' + gbl_FO_Name + ", The Captain is talking to you !!" + '\r\n';
            var whatspk = gbl_FO_Name + ", " + gbl_Q1_ATC_CS + " is Calling us. Answer the selcal";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
        }, 6000); // keep your original timing offset
    }

    // One-time warning if HF not ready; then poll until BOTH conditions are met
    if (!hfReady()) {
        var warn = gbl_FO_Name + "," + " Set Your H F set on and set the H F Primary Frequency";
        say(warn, gbl_voice_captain, 1, 1);
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + warn + '\r\n';

        (function waitForHF() {
            if (hfReady()) {
                armSelcal(); // SELCAL and then the captain’s “answer” line (delayed) 
            } else {
                setTimeout(waitForHF, 400); // poll quietly
            }
        })();
    } else {
        // Already good: trigger SELCAL now; captain’s “answer” line will follow after delay
        armSelcal();
    }

    gbl_Question_RtCall = "ASK_ANSWER_SELCAL";
}



function func_Q7() {
    document.getElementById('TxMsg').textContent = '';
    document.getElementById("PTT").disabled = false;
    markQuestionActive('Q7');
    gbl_QuestionBias = 0;



    const QuestionNum = "**************************************  Question 07  ****************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q7";

    // SECTION:- 7 CRUISE INSTRUCTIONS
    gbl_Question_No = "Q7";
    gbl_Question_RtCall ="PASS_MANO_INSTRUCTIONS";

    gbl_Q1_ATC_CS = gbl_DEST_CS + " control";

    var HDG = Number(gbl_COURSE_WPT_4);
    var SETALT = AltHigh[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" "); 
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(0, 0, HDG, SETALT, 180, 41000, 0, 240, 1013.2);
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 5;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
    set_map_disp(gbl_next_wpt_number, "Y", "Y", "N", "N","wx_general");
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 4; //WE ARE IN CRUISE
    set_phase_of_flight();
    lcdvhf1.text(0,1, String(gbl_DEST_FIR));
    gbl_VHF1_FreqSet = gbl_DEST_FIR;

    if (gbl_VHF1_OnOff != "ON" || gbl_VHF1_FreqSet != gbl_DEST_FIR || gbl_VHF1_TxSel != "ON") {
        document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" + '\r\n';
        var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
        gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
        
    }

    // PAUSE AND WAIT for correct frequency before moving forward!
    if (gbl_VHF1_FreqSet != gbl_DEST_FIR) {
        // Try again in 5 seconds
        setTimeout(func_Q7, 10000);
        return; // Stop further execution until next run
    }


    //ATC INITIATES CALL FOLLOWED BY CAPTAIN
	var deslevel = FltLev[RndNum(11)];
    gbl_sqawk_change1 = Sqawk[RndNum(20)];
    gbl_sqawk_change2 = Sqawk[RndNum(20)];
    var TurnLeftRight = RightLeft[RndNum(2)];
    var TurnHdg = Course[RndNum(36)];
    var ATC_Call_Mano = gbl_CALLSIGN + " " + gbl_Q1_ATC_CS + " Turn " + TurnLeftRight + " heading " + TurnHdg + ", descend flight level " + DescendLevel(gbl_CurrLevel) +  ", reset squawk, " + genSpacedNumberString(gbl_sqawk_change1) + ", Correction reset squawk, " + genSpacedNumberString(gbl_sqawk_change2) + ", and squawk I dent";
	
	say(ATC_Call_Mano, gbl_voice_DEST_CRTL, 1, 1);
    addTranscriptLine(gbl_Q1_ATC_CS,ATC_Call_Mano); //add the generated speech text to the script
	gbl_LastCallGivenForSquawk = ATC_Call_Mano;
    gbl_LastCallGiven = gbl_LastCallGivenForSquawk;
    gbl_LastExpectedResponseFromPilot = "Turn " + TurnLeftRight + " heading " + removeSpaces(TurnHdg) + ", descend flight level " + removeSpaces(DescendLevel(gbl_CurrLevel)) +  ", reset squawk, "  + genSpacedNumberString(gbl_sqawk_change2) + ", and squawk I dent " + gbl_CALLSIGN ;
	gbl_Question_RtCall = "PASS_MANO_INSTRUCTIONS";  
	

} // END FUNC Q7

function func_Q8() {
    document.getElementById('TxMsg').textContent = '';
    document.getElementById("PTT").disabled = false;
    markQuestionActive('Q8');
    gbl_QuestionBias = 0;



    const QuestionNum = "**************************************  Question 08  ****************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q8";

    // SECTION:- 8 WEATHER DIVERSION
    gbl_Question_No = "Q8";
    gbl_Question_RtCall ="ASK_WX_DIVERSION";

    gbl_Q1_ATC_CS = gbl_DEST_CS + " control";

    var HDG = Number(gbl_COURSE_WPT_4);
    var SETALT = AltHigh[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" "); 
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(-5, 15, HDG, SETALT, 180, 39000, -5, 220, 1013.2);
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 5;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
    set_map_disp(gbl_next_wpt_number, "N", "Y", "N", "N","wx_bad");
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 4; //WE ARE IN CRUISE
    set_phase_of_flight();
 
    //CAPTAIN INITIATES CALL FOR WX DIVERSION
     

    gbl_WxLeftRight = RightLeft[RndNum(2)];
    gbl_WxDist = WxDist[RndNum(4)];
    var whatspk = gbl_FO_Name + "," + " It Looks Like We Have Bad Weather Ahead. Request " + gbl_WxLeftRight + " deviation " + gbl_WxDist + " to avoid weather, from, " + gbl_Q1_ATC_CS;
say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
  document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
}});

    gbl_Question_RtCall ="ASK_WX_DIVERSION";
} // END FUNC Q8

function func_Q8A(){
    document.getElementById('TxMsg').textContent = '';
    gbl_QuestionBias = 0;

    const QuestionNum = "**************************************  Question 08 A  ************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q8A";

    // SECTION:- 8 ENGINE FAILURE
    gbl_Question_No = "Q8A";
    gbl_Question_RtCall ="ASK_PANPAN";

    gbl_Q1_ATC_CS = gbl_DEST_CS + " Control";

    var HDG = Number(gbl_COURSE_WPT_4);
    var SETALT = AltHigh[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" "); 
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(-5, -5, HDG, SETALT, 160, 39000, -5, 200, 1013.2);
    // gbl_CurrLevel = "3 9 0";
    gbl_CurrHeading = gbl_COURSE_WPT_4;
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 5;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
    set_map_disp(gbl_next_wpt_number, "Y", "Y", "N", "N","wx_general");
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 4; //WE ARE IN CRUISE
    set_phase_of_flight();

    //FIRE WARNING
	gbl_warningtype = 1;
	set_wx();
    setTimeout(function() {
         


        var whatspk = gbl_FO_Name + "," + " We have an Engine Failure. Give an urgency Call, We need to immediately descend to Flight Level 2 4 0 or Lower" ;
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
    }, 6000);
	gbl_Question_RtCall = "ASK_PANPAN";    
}

function func_Q9() {
    document.getElementById('TxMsg').textContent = '';
    document.getElementById("PTT").disabled = false;
    markQuestionActive('Q9');
    gbl_QuestionBias = 0;



    const QuestionNum = "**************************************  Question 09  ****************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q9";

    // SECTION:- 9 MEDICAL EMERGENCY PAN PAN PAN
    gbl_Question_No = "Q9";
    gbl_Question_RtCall ="CABIN_CALL";

    gbl_Q1_ATC_CS = gbl_DEST_CS + " control";

    var HDG = Number(gbl_COURSE_WPT_4);
    var SETALT = AltHigh[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" "); 
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(0, 5, HDG, SETALT, 180, 41000, 0, 220, 1013.2);
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 5;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
    set_map_disp(gbl_next_wpt_number, "Y", "Y", "", "N","wx_small_right");
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 4; //WE ARE IN CRUISE
    set_phase_of_flight();

// DIABLE PTT FOR THIS QUESTION

document.getElementById("PTT").disabled = true;

// CABIN CREW INITIATES CALL
var cabincallaudio = new Audio("snds/cabin_chime.mp3");

// Play the audio file
cabincallaudio.addEventListener('canplaythrough', function () {
    cabincallaudio.play();

    // Set a 3-second delay after the audio starts playing
    setTimeout(() => {
        console.log("This message is displayed after a 3-second delay.");
        
        // Update the message display
        document.getElementById('Flt_Message').value += '\r\n' + gbl_FO_Name + ", The Captain is talking to you !!" + '\r\n';
        
        // TTS message
        var whatspk = gbl_FO_Name + "," + " The Cabin Crew Are Calling on the intercom, Ask Them Whats Up ";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
    }, 3000); // 3-second delay
});


    gbl_Question_RtCall ="CABIN_CALL";

} // END FUNC Q9

function func_Q9A(){
    document.getElementById('TxMsg').textContent = '';
    gbl_QuestionBias = 0;

    const QuestionNum = "**************************************  Question 09 A  ************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q9A";

    // SECTION:- 9 CRUISE NON RVSM
    gbl_Question_No = "Q9A";
    gbl_Question_RtCall ="ASK_NON_RVSM";

    gbl_Q1_ATC_CS = gbl_DEST_CS + " Control";

    var HDG = Number(gbl_COURSE_WPT_4);
    var SETALT = AltHigh[RndNum(5)];
    gbl_CurrLevel = String(SETALT / 100).padStart(3, "0").split("").join(" "); 
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(-5, 0, HDG, SETALT, 170, 39000, -10, 210, 1013.2);
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 5;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
    set_map_disp(gbl_next_wpt_number, "Y", "Y", "N", "N","wx_general");
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 5; //WE ARE IN DESCENT
    set_phase_of_flight();

    //TCAS FAILURE = NON RVSM
	gbl_warningtype = 11;
	set_wx();
    setTimeout(function() {
         


        var whatspk = gbl_FO_Name + "," + "We have T-CAS failure, we cannot maintain current R V S M level, inform " + gbl_Q1_ATC_CS;
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
    }, 2000);
	gbl_Question_RtCall = "ASK_NON_RVSM";
}

function func_Q10() {
    document.getElementById('TxMsg').textContent = '';
    document.getElementById("PTT").disabled = false;
    markQuestionActive('Q10');
    gbl_QuestionBias = 0;



    const QuestionNum = "**************************************  Question 10  ****************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q10";

    // SECTION:- 10 WINDSHEAR ON APPROACH
    gbl_Question_No = "Q10";
    gbl_Question_RtCall ="ASK_GOAROUND";

    gbl_Q1_ATC_CS = gbl_DEST_CS + " Tower";

    var HDG = Number(gbl_RunwayHdgILS);
    //SET FLIGHT PARAMS
    // pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh
    set_efis_params(-5, -15, HDG, 1000, 140, 4000, -8, 160, 1009);
    // SET UP MAP DISPLAY TO SHOW MAP, next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx
    setTimeout(reset_map_disp(),1000);
    // Set Map Route Wpt and then call the map display function
    gbl_next_wpt_number = 5;
    // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type

    // set_map_disp(gbl_next_wpt_number, "N", "Y", "N", "N","wx_shear");
    setILS_map_disp();
    // SET UP STATUS OF PHASE OF FLIGHT
    gbl_flt_disp_index = 6; //WE ARE IN CRUISE
    set_phase_of_flight();
 
    //CAPTAIN INITIATES CALL FOR WX DIVERSION
     


    var whatspk = gbl_FO_Name + "," + " Monitor Instruments Carefully, We Have Bad Weather Ahead. Inform tower we are established on I L S, Runway " + gbl_DEP_RWY;
say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
  document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
}});

    gbl_Question_RtCall ="INFO_ATC_ESTB_ILS";
} // END FUNC Q10

function func_Q10A() {
    document.getElementById('TxMsg').textContent = '';
    gbl_QuestionBias = 30;

    const QuestionNum = "**************************************  Question 10 A ************************************";
    addTranscriptLine("**********", QuestionNum);

    appState.currentMainFunction = "func_Q10A";

    gbl_Question_No = "Q10A";
    gbl_Question_RtCall ="SEE_EVENT";
    // setTimeout(reset_map_disp(),1000);

    set_efis_params(0, 0, 45, 0, 20, 4000, 0, 20, 1009);

    var eventInject = document.getElementById("svg-container");
    eventInject.parentNode.removeChild(eventInject); //remove the svg div

    const eventNum = RndNum(10);
    var eventfile = gbl_event[eventNum];
    document.getElementById("eventPicImg").src = eventfile;

    gbl_Q1_ATC_CS = gbl_DEST_CS + " Tower";

        //CAPTAIN INITIATES CALL NAD TELLS FO TO INFORM ATC OF EVENT
         


        var whatspk = gbl_FO_Name + "," + " Look At That. Inform Tower Whats Happening" ;
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});

        switch(eventNum) {
            case 1:
                gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Extensive Bird Activity On Approach ";
                break;
            case 2:
                gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " A Container Has Been Injested into the Air Intake of an Aircraft ";
                break;
            case 3:
                gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Nose Wheel Of Landing Aircraft On Fire ";
                break;
            case 4:
                gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Windshear At Threshold, Aircraft Severely Destablized Going Around";
                break;
            case 5:
                gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Drone Flying Over Runway";
                break;
            case 6:
                gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Man Walking Towards Intake Of Spicejet Aircraft ";
                break;
            case 7:
                gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Vehicle on Runway ";
                break;
            case 8:
                gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Dog Near Runway ";
                break;
            case 9:
                gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Ground Vehicle Has Hit Aircraft Intake ";
                break;
            case 10:
                gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Aircraft Of Fire On Runway ";
                break;
                    
        } 

        gbl_Question_RtCall ="SEE_EVENT";
} // End Func 10A

// ******************************************PTT RELEASED*********************************************************
//****************************************************************************************************************
async function PTT_Released() {
    try{

        const timeoutLimit = 10000; // Maximum wait time of 10 seconds
        const startTime = Date.now();

        while (AwaitedReplyFromOpenAi !== "NO") {  // Wait until OpenAI signals completion
            console.log("Waiting for OpenAI response to complete in PTT_Released...");
            await new Promise(resolve => setTimeout(resolve, 500));

            // Break if it's been too long
            if (Date.now() - startTime > timeoutLimit) {
                console.warn("OpenAI response taking too long, proceeding without it...");
                break;
            }
        }

        if (AwaitedReplyFromOpenAi === "NO") {
            // console.log("PTT Released: OpenAI processing complete, ready to proceed with TTS.");
            progress('0%');
        } else {
            console.warn("PTT Released: Timeout reached, proceeding with potential incomplete processing.");
        }
        
    // Before Delivery Call, first check that the RT is set up correctly
    if (gbl_Question_No == "Q0" && gbl_Question_RtCall == "RADIO_CHECK_REQUESTED") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEP_DEL || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    }

    // RADIO CHECK CALL REPLY BY DELIVERY
    if (gbl_Question_No == "Q0" && gbl_Question_RtCall == "RADIO_CHECK_REQUESTED") {
        var ATC_Reply_Delivery = gbl_CALLSIGN + " " + gbl_Q1_ATC_CS + " Reading you Four ";
        document.getElementById('TxMsg').textContent = 'ATC Tx Coming In....';                
        say(ATC_Reply_Delivery, gbl_voice_DEP_DEL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Reply_Delivery);
        gbl_LastCallGiven = ATC_Reply_Delivery;
        gbl_Question_RtCall = "RADIO_CHECK_GIVEN";
        func_Q1();
        } //  END OF Q0 RADIO_CHECK CALL

    // Before Delivery Call, first check that the RT is set up correctly
    if (gbl_Question_No == "Q1" && gbl_Question_RtCall == "DELIVERY_REQUESTED") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEP_DEL || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    }

    // DELIVERY CLEARANCE CALL
    if (gbl_Question_No == "Q1" && gbl_Question_RtCall == "DELIVERY_REQUESTED") {

        var ClimbAlt = LowerAltitude[RndNum(5)];
        var TransLevel = TransitionLevel[RndNum(5)];
/*         var ATC_Reply_Delivery = gbl_CALLSIGN + " " + gbl_Q1_ATC_CS + " " + "cleared to " + gbl_DEST_CS + " " + "via flight plan route " + 
                    " Flight Level " + gbl_FLTLEV + " . " + " Runway " + gbl_DEP_RWY + " " + " . Departure " + gbl_DEPARTURE + " . " + " initially climb, altitude " + ClimbAlt + 
                    ", transition level, " + TransLevel + ", further climb with departure radar on, " + genSpacedNumberString(gbl_DEP_APP) + " . Sqawk " + genSpacedNumberString(gbl_TCAS_CODE) + " Information " + gbl_DEP_ATIS +  " Q N H " + genSpacedNumberString(gbl_DEP_QNH); */

                    var ATC_Reply_Delivery = gbl_CALLSIGN + " " + gbl_Q1_ATC_CS + ". " + "cleared to " + gbl_DEST_CS + ". " + "via flight plan route. " + 
                    " Flight Level " + gbl_FLTLEV  + ". Runway " + gbl_DEP_RWY + ". " + " Departure " + gbl_DEPARTURE + ". Sqawk " + genSpacedNumberString(gbl_TCAS_CODE) + ". Information " + gbl_DEP_ATIS ;                    

        say(ATC_Reply_Delivery, gbl_voice_DEP_DEL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS , ATC_Reply_Delivery);
    
        gbl_LastCallGiven = ATC_Reply_Delivery;
        gbl_LastExpectedResponseFromPilot = "Cleared to " + gbl_DEST_CS + " " + "via flight plan route " + 
        " Flight Level " + removeSpaces(gbl_FLTLEV) + " . " + " Runway " + removeSpaces(gbl_DEP_RWY) + " " + " . Departure " + gbl_DEPARTURE + " . Sqawk " + removeSpaces(gbl_TCAS_CODE) + " Information " + gbl_DEP_ATIS + " " + removeSpacesCS(gbl_CALLSIGN);
    
        gbl_Question_RtCall = "DELIVERY_GIVEN";
    
    } //  END OF Q1 DELIVERY CALL

    // ON READBACK OF DELIVERY CLEARANCE THIS WILL BE CALLED
    if (gbl_Question_No == "Q1" && gbl_Question_RtCall == "DELIVERY_OVER_READBACK_COMPLETE") {
        func_Q1A();
    } // INITIATE NEXT SUB-QUESTION SEQUENCE

// Before Startup Call, first check that the RT is set up correctly
    if (gbl_Question_No == "Q1A" && gbl_Question_RtCall == "STARTUP_REQUESTED") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEP_GRD || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    } 
    // STARTUP CLEARANCE CALL
    if (gbl_Question_No == "Q1A" && gbl_Question_RtCall == "STARTUP_REQUESTED") {
        var TrafficForPushBack = PushBackTraffic[RndNum(5)];
        var DirnPushBack = PushBackDir[RndNum(8)];
        var TimePushback = TimeStr[RndNum(25)];

        switch(RndNum(3)) {
            case 1:
                var ATC_Reply_StartUp = gbl_CALLSIGN + ", Push back approved facing, " + DirnPushBack + ", call for taxi when ready";
                gbl_LastExpectedResponseFromPilot = " Push back approved facing, " + DirnPushBack + " call for taxi when ready " + removeSpacesCS(gbl_CALLSIGN);
                break;
            case 2:
                var ATC_Reply_StartUp = gbl_CALLSIGN +  ", Standby for push back, congestion at holding point" ;
                gbl_LastExpectedResponseFromPilot = " Standby for push back, congestion at holding point " + removeSpacesCS(gbl_CALLSIGN);
                break;
            case 3:
                var ATC_Reply_StartUp = gbl_CALLSIGN +  ", Push back approved facing, " + DirnPushBack + ", Stand By To Start";
                gbl_LastExpectedResponseFromPilot = " Push back approved facing, " + DirnPushBack + ", Stand By To Start " + removeSpacesCS(gbl_CALLSIGN);
                break;
            default:
            var ATC_Reply_StartUp = gbl_CALLSIGN + ", Push back approved facing, " + DirnPushBack + ", Startup at time " + TimePushback + ", call for taxi when ready";
            gbl_LastExpectedResponseFromPilot = "Push back approved facing, " + DirnPushBack + " Startup at time " + TimePushback + " call for taxi when ready " + removeSpacesCS(gbl_CALLSIGN) ; 
            }


        say(ATC_Reply_StartUp, gbl_voice_DEP_GRD, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS , ATC_Reply_StartUp);
        
        gbl_LastCallGiven = ATC_Reply_StartUp;
        gbl_Question_RtCall = "STARTUP_GIVEN";   
        } //  END OF Q1A STARTUP CALL

    // ON READBACK OF STARTUP CLEARANCE THIS WILL BE CALLED
    if (gbl_Question_No == "Q1A" && gbl_Question_RtCall == "STARTUP_OVER_READBACK_COMPLETE") {
        func_Q1B();
    } // INITIATE NEXT SUB-QUESTION SEQUENCE

    // TAXY CLEARANCE CALL
    if (gbl_Question_No == "Q1B" && gbl_Question_RtCall == "TAXY_REQUESTED") {
        var TrafficTaxy = TaxyTraffic[RndNum(4)];
        var ATC_Reply_Taxy = gbl_CALLSIGN + ", Taxi to holding point, " +  gbl_TAXY_HOLDING + ". Runway " + gbl_DEP_RWY + " Taxi From " + gbl_TAXY ;
        
        say(ATC_Reply_Taxy, gbl_voice_DEP_GRD, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS , ATC_Reply_Taxy);
        
        gbl_LastCallGiven = ATC_Reply_Taxy;
        gbl_LastExpectedResponseFromPilot = "Taxi to holding point, " +  gbl_TAXY_HOLDING + ". Runway " + gbl_DEP_RWY + " Taxi From " + gbl_TAXY + " " + removeSpacesCS(gbl_CALLSIGN);
        gbl_Question_RtCall = "TAXY_GIVEN";   
        } //  END OF Q1A STARTUP CALL

    // ON READBACK OF TAXY CLEARANCE THIS WILL BE CALLED
    if (gbl_Question_No == "Q1B" && gbl_Question_RtCall == "TAXY_INST_READBACK_COMPLETE") {
        
        var ATC_Reply_Taxy = gbl_CALLSIGN + " Stop. Hold Present Position. I say Again, Hold Present Position. " ; //+ HoldTraffic[RndNum(4)] ;
        
        say(ATC_Reply_Taxy, gbl_voice_DEP_GRD, 1, 1.2);
        addTranscriptLine(gbl_Q1_ATC_CS , ATC_Reply_Taxy);

        gbl_LastCallGiven = ATC_Reply_Taxy;
        gbl_LastExpectedResponseFromPilot = "Holding, " + removeSpacesCS(gbl_CALLSIGN); //+ gbl_CALLSIGN;
        gbl_Question_RtCall = "TAXY_STOP";   
        } //  END OF Q1A STARTUP CALL

        if (gbl_Question_No == "Q1B" && gbl_Question_RtCall == "TAXY_STOP_READBACK_COMPLETE") {
            func_Q1C();          
        }        
    // Before TakeOff Call, first check that the RT is set up correctly to TOWER
    if (gbl_Question_No == "Q1C" && gbl_Question_RtCall == "TAKEOFF_REQUESTED") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEP_TWR || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});            
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    } 
    // TAKE OFF CLEARANCE CALL
    if (gbl_Question_No == "Q1C" && gbl_Question_RtCall == "TAKEOFF_REQUESTED") {
        var DepLevel = LowerLevels[RndNum(5)];
        var DepRightLeft = RightLeft[RndNum(2)];
        var DepHdg = Course[RndNum(36)];
        var DepLineUpBehind = LineUpBehind[RndNum(5)];
        var ATC_LineUp = gbl_CALLSIGN + ", Revised Departure Instructions, Continue Climb Runway Heading, Till Passing, " + DepLevel + ", Then turn " + DepRightLeft +  " heading " + DepHdg ; //+ ", and Contact Departure Radar On, " + genSpacedNumberString(gbl_DEP_APP)+ " Break, Cleared to lineup Runway " + gbl_DEP_RWY + DepLineUpBehind + " Line Up Behind" +" and be ready for immediate departure"; 
        
        say(ATC_LineUp, gbl_voice_DEP_TWR, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_LineUp);
        
        gbl_LastCallGiven = ATC_LineUp;
        gbl_LastExpectedResponseFromPilot = "Revised Departure Instructions, Continue Climb Runway Heading, Till Passing, " + removeSpacesCS(DepLevel) + ", Then turn " + DepRightLeft +  " heading " + removeSpaces(DepHdg) + " " + removeSpacesCS(gbl_CALLSIGN); //+ " , and Contact Departure Radar On, " + genSpacedNumberString(gbl_DEP_APP)+ " Cleared to lineup Runway " + removeSpaces(gbl_DEP_RWY) + " " + DepLineUpBehind + " Line Up Behind and be ready for immediate departure" ; //+ " " + gbl_CALLSIGN;
        gbl_Question_RtCall = "LINEUP_GIVEN";   
        } //  END OF Q1C LINEUP CALL

    if (gbl_Question_No == "Q1C" && gbl_Question_RtCall == "LINEUP_READBACK_COMPLETE") {
        gbl_Question_RtCall = "TAKEOFF_GIVEN";
        var DirWinds = WindDir[RndNum(36)];
        var SpeedWinds = WindSpd[RndNum(10)];
        var ATC_TakeOff = gbl_CALLSIGN + ", Cleared for take off" + ", Runway " + gbl_DEP_RWY + ". Winds," + genSpacedNumberString(DirWinds) + "  " + SpeedWinds;
    
        say(ATC_TakeOff, gbl_voice_DEP_TWR, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_TakeOff);
        
        gbl_LastCallGiven = ATC_TakeOff;
        gbl_LastExpectedResponseFromPilot = "Cleared for take off " + " Runway " + removeSpaces(gbl_DEP_RWY) + " " + removeSpacesCS(gbl_CALLSIGN); // + " " + gbl_CALLSIGN ;
        gbl_Question_RtCall = "TAKEOFF_GIVEN";
    }


    // ON READBACK OF TAKEOFF CLEARANCE THIS WILL BE CALLED
    if (gbl_Question_No == "Q1C" && gbl_Question_RtCall == "TAKEOFF_OVER_READBACK_COMPLETE") {
        //document.getElementById("Q1").disabled = true;
        
        var ATC_Stop = gbl_CALLSIGN + " Hold Position, Cancel Take Off, I say Again, Cancel Take Off, " + StopTakeOff[RndNum(4)] ;
    
        say(ATC_Stop, gbl_voice_DEP_TWR, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Stop);
        
        gbl_LastCallGiven = ATC_Stop;
        gbl_LastExpectedResponseFromPilot = "Holding Position " + removeSpacesCS(gbl_CALLSIGN); // + gbl_CALLSIGN ;
        gbl_Question_RtCall = "STOP_TAKEOFF_BY_ATC";

     
    } // INITIATE NEXT SUB-QUESTION SEQUENCE

    // ON READBACK OF STOP TAKE OFF THIS WILL BE CALLED
    if (gbl_Question_No == "Q1C" && gbl_Question_RtCall == "ACK_STOP_TAKEOFF_BY_ATC") {
/*         document.getElementById("Q1").disabled = true;
        document.getElementById("Q1").style.backgroundColor = 'green';
        document.getElementById("Q2").disabled = false;
        
        document.getElementById("Q2").style.backgroundColor = "Aqua"; */
        markQuestionDone('Q1');       // turns green + disabled
        markQuestionReady('Q2');      // cyan + flashing (enabled)
        gbl_LastCallGiven = "";
        document.getElementById("PTT").disabled = true; //disable PTT during question Change
        gbl_QuestionsCompleted = gbl_QuestionsCompleted + 1;
        alert("Proceed To Next Question Q.2");

    } // INITIATE NEXT SUB-QUESTION SEQUENCE

    // Before Further Climb Call, first check that the RT is set up correctly to DEPARTURE
    if (gbl_Question_No == "Q2" && gbl_Question_RtCall == "CLIMB_REQUESTED") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEP_APP || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    }

    // CLIMB CALL
    if (gbl_Question_No == "Q2" && gbl_Question_RtCall == "CLIMB_REQUESTED") {
        switch(RndNum(3)) {
        case 1:
            var ATC_Reply_Climb = gbl_CALLSIGN + " Continue climb Flight Level " + gbl_FLTLEV + " Expedite Climb, Look Out For Military Traffic in the Area ";
            gbl_LastExpectedResponseFromPilot = "Continue climb Flight Level " + removeSpaces(gbl_FLTLEV) + " and Expedite Climb." + " Looking Out " + removeSpacesCS(gbl_CALLSIGN); 
            break;
        case 2:
            var ATC_Reply_Climb = gbl_CALLSIGN + " Stop climb Flight Level " + gbl_FLTLEV + " Un-identified traffic twelve o'clock 10 miles";
            gbl_LastExpectedResponseFromPilot = "Stop climb Flight Level " + removeSpaces(gbl_FLTLEV) + ". Looking Out " + removeSpacesCS(gbl_CALLSIGN) ; 
            break;
        case 3:
            var ATC_Reply_Climb = gbl_CALLSIGN + " Maintain Current Flight Level, Un-identified Military Traffic seen on radar squawking Mode A and without Mode Charlie ";
            gbl_LastExpectedResponseFromPilot = "Maintain Current Flight Level, Looking Out " + removeSpacesCS(gbl_CALLSIGN); 
            break;
        default:
            var ATC_Reply_Climb = gbl_CALLSIGN + " Recleared Flight Level " + gbl_FLTLEV + " Military Excercise in progress in restricted area on your left, Look Out For Traffic";
            gbl_LastExpectedResponseFromPilot = "Recleared Flight Level " + removeSpaces(gbl_FLTLEV) + ". Looking Out " + removeSpacesCS(gbl_CALLSIGN); 
        }
        
        say(ATC_Reply_Climb, gbl_voice_DEP_APP, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Reply_Climb); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_Reply_Climb;
        gbl_Question_RtCall = "CLIMB_GIVEN";   
        } //  END OF Q2 CLIMB CALL

    // ON READBACK OF CLIMB CALL THIS WILL BE CALLED
    if (gbl_Question_No == "Q2" && gbl_Question_RtCall == "CLIMB_OVER_READBACK_COMPLETE") {
        func_Q2A();
    } // INITIATE NEXT SUB-QUESTION SEQUENCE of TCAS

    // TRAFFIC CALL
    if (gbl_Question_No == "Q2A" && gbl_Question_RtCall == "TRAFFIC_REQUESTED") {
        var TcasLeftright = RightLeft[RndNum(2)];
        var TcasOffsetDist =  Dist[RndNum(2)];
        var TcasHdg = Course[RndNum(36)];
        switch(RndNum(3)) {
            case 1:
                var ATC_Reply_Tcas = gbl_CALLSIGN + ". Roger, When Clear of Conflict. Regain Track and Continue Climb Flight Level " + gbl_FLTLEV;
                gbl_LastExpectedResponseFromPilot = " When Clear of Conflict. Regain Track and Continue Climb Flight Level " + gbl_FLTLEV + " " + removeSpacesCS(gbl_CALLSIGN); 
                break;
            case 2:
                var ATC_Reply_Tcas = gbl_CALLSIGN + ". Roger, When Clear of Conflict. Regain Flight Plan Route and Fly " + TcasLeftright + " offset at " + TcasOffsetDist;
                gbl_LastExpectedResponseFromPilot = "When Clear of Conflict. Regain Flight Plan Route and Fly " + TcasLeftright + " offset at " + TcasOffsetDist + " " + removeSpacesCS(gbl_CALLSIGN); 
                break;
            case 3:
                var ATC_Reply_Tcas = gbl_CALLSIGN + ". Roger, When Clear of Conflict. turn " + TcasLeftright + " heading " + TcasHdg;
                gbl_LastExpectedResponseFromPilot = "When Clear of Conflict. turn " + TcasLeftright + " heading " + TcasHdg + " " + removeSpacesCS(gbl_CALLSIGN); 
            default:
                var ATC_Reply_Tcas = gbl_CALLSIGN + ". Roger, When Clear of Conflict. Continue Flight Plan Route and Climb as Cleared";
                gbl_LastExpectedResponseFromPilot = "When Clear of Conflict. Continue Flight Plan Route and Climb as Cleared " + removeSpacesCS(gbl_CALLSIGN); 
            }

        say(ATC_Reply_Tcas, gbl_voice_DEP_APP, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Reply_Tcas); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_Reply_Tcas;
        gbl_Question_RtCall = "TRAFFIC_GIVEN";   
        } //  END OF Q1A STARTUP CALL

    // ON READBACK OF TRAFFIC RA NOTED THIS WILL BE CALLED
    if (gbl_Question_No == "Q2A" && gbl_Question_RtCall == "TRAFFIC_OVER_READBACK_COMPLETE") {
        var ATC_changeover = gbl_CALLSIGN + " Change Over To " + gbl_DEP_CS + " Control," + " On " + genSpacedNumberString(gbl_DEP_FIR) ;
        
        say(ATC_changeover, gbl_voice_DEP_APP, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_changeover); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_changeover;
        gbl_LastExpectedResponseFromPilot = "Change Over To " + gbl_DEP_CS + " Control," + " On " + formatFreqForReffCall(gbl_DEP_FIR) + " " + removeSpacesCS(gbl_CALLSIGN); // +  gbl_CALLSIGN;
        gbl_Question_RtCall = "CHANGETO_CTRL";

    } // END OF CHANGETO_CTRL
   
    if (gbl_Question_No == "Q2A" && gbl_Question_RtCall == "CHANGETO_CTRL_READBACK") {
/*         document.getElementById("Q2").disabled = true;
        document.getElementById("Q2").style.backgroundColor = 'green';
        document.getElementById("Q3").disabled = false;

        document.getElementById("Q3").style.backgroundColor = "Aqua"; */
        markQuestionDone('Q2');       // turns green + disabled
        markQuestionReady('Q3');      // cyan + flashing (enabled)
        gbl_LastCallGiven = "";
        document.getElementById("PTT").disabled = true; //disable PTT during question Change
        gbl_QuestionsCompleted = gbl_QuestionsCompleted + 1;
        alert("Change Over To Departure Control Frequency only then Proceed to next question = Q.3");
    } //END OF Q2
    
    // CAPTAIN TELLS FO TO GIVE POSITION REPORT
	if (gbl_Question_No == "Q3" && gbl_Question_RtCall == "CALL_POSITION_ACK") {
        setTimeout(function() {
            set_map_disp(gbl_next_wpt_number, "Y", "N", "N", "N"); //your code to be executed after 1 second
        }, 5000);
         

        var whatspk = gbl_FO_Name + "," + " Call " + gbl_Q1_ATC_CS + " With our position and present Flight Level";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
        gbl_Question_RtCall = "GIVE_POSREP";
	}
	
    // Before Reply To PosRep Call, first check that the RT was set up correctly to Departure CONTROL, 1st Time Change
    if (gbl_Question_No == "Q3" && gbl_Question_RtCall == "POSREP_GIVEN") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEP_FIR || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    }

    //ATC ACK POSREP AND GIVES TRAFFIC
    if (gbl_Question_No == "Q3" && gbl_Question_RtCall == "POSREP_GIVEN") {
        switch(RndNum(3)) {
            case 1:
                var ATC_Reply_Cruise = gbl_CALLSIGN + " Overtaking Traffic, " + DirCard[RndNum(8)] + " bound " + " Boeing 7 3 7. Flight Level, " + TrafficLevel(gbl_CurrLevel) +  " Estimated, " + NatoStr(gbl_RTE_WPT_4) + " at time " + TimeStr[RndNum(25)];
                gbl_LastExpectedResponseFromPilot = "Overtaking Traffic Copied, Looking Out " + " " + removeSpacesCS(gbl_CALLSIGN);
                break;
            case 2:
            var ATC_Reply_Cruise = gbl_CALLSIGN + " Converging Traffic, " + DirCard[RndNum(8)] + " bound " + " Airbus 3 2 0. Flight Level, " + TrafficLevel(gbl_CurrLevel) +  " Estimated, " + NatoStr(gbl_RTE_WPT_4) + " at time " + TimeStr[RndNum(25)];
            gbl_LastExpectedResponseFromPilot = "Converging Traffic Copied, Looking Out " + removeSpacesCS(gbl_CALLSIGN); // + gbl_CALLSIGN;
            break;
            case 3:
            var ATC_Reply_Cruise = gbl_CALLSIGN + " Manoeuvering Military Traffic, Twelve O'Clock, Maintaining Flight Level, " + TrafficLevel(gbl_CurrLevel) +  " Squawk Mode Charlie Not Visible";
            gbl_LastExpectedResponseFromPilot = "Maoeuvering Military Traffic Copied, Looking Out " + removeSpacesCS(gbl_CALLSIGN); // + gbl_CALLSIGN;
            break;
            default:
            var ATC_Reply_Cruise = gbl_CALLSIGN + " Crossing Traffic, " + DirCard[RndNum(8)] + " bound " + " Boeing Triple Seven, Flight Level, " + TrafficLevel(gbl_CurrLevel) +  " Estimated, " + NatoStr(gbl_RTE_WPT_4) + " at time " + TimeStr[RndNum(25)];
            gbl_LastExpectedResponseFromPilot = "Crossing Traffic Copied, Looking Out " + removeSpacesCS(gbl_CALLSIGN); // + gbl_CALLSIGN;
        }
        say(ATC_Reply_Cruise, gbl_voice_DEP_CRTL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Reply_Cruise);
        gbl_LastCallGiven = ATC_Reply_Cruise;

        gbl_Question_RtCall = "CRUISE_TRAFFIC_GIVEN_BY_ATC";   
    } //  END OF Q3 CALL ATC PART

	//FO ACKS TRAFFIC, WE CAN GO TO NEXT QUESTION
    if (gbl_Question_No == "Q3" && gbl_Question_RtCall == "CRUISE_TRAFFIC_ACK_BY_FO") {
        var ATC_Reply_Cruise2 = gbl_CALLSIGN + " " + gbl_Q1_ATC_CS + ", Readability 2" + ", Say Again ";
        
        say(ATC_Reply_Cruise2, gbl_voice_DEP_CRTL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Reply_Cruise2); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_Reply_Cruise2;
        gbl_Question_RtCall = "READBACK_ASKED_BY_ATC";
    } //  END OF Q3 CALL ATC PART

	//FO REPEATS TRAFFIC ON REQ FOR SAY AGAIN BY ATC, WE CAN GO TO NEXT QUESTION
    if (gbl_Question_No == "Q3" && gbl_Question_RtCall == "SAYAGAIN_BY_FO") {
        document.getElementById("Q3").disabled = true;
        setTimeout({},3000);
        func_Q3A();
    } //  END OF Q3 CALL ATC PART

    // Before Guard Call, first check that the RT is set up correctly to VHF2 121.5 VOL > 50 CALLING_RELAYAC_ONGUARD
    if (gbl_Question_No == "Q3A" && gbl_Question_RtCall == "REPLIED_ON_GUARD") {
        if (gbl_VHF2_OnOff == "OFF" || gbl_VHF2_FreqSet != "121.5" || gbl_VHF2_VolSet < 60 || gbl_VHF2_TxSel == "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n';
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            gbl_Question_RtCall = "CAPT_SAY_CALL_RELAYAC_ON_GUARD";

        } 
    }
    // Before Guard Call, first check that the RT is set up correctly to VHF2 121.5 VOL > 50 CALLING_RELAYAC_ONGUARD
    if (gbl_Question_No == "Q3A" && gbl_Question_RtCall == "CALLING_RELAYAC_ONGUARD") {
        if (gbl_VHF2_OnOff == "OFF" || gbl_VHF2_FreqSet != "121.5" || gbl_VHF2_VolSet < 60 || gbl_VHF2_TxSel == "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n';
            
            var whatspk = gbl_FO_Name + "," + " Use V H F 2, TO Reply on 1 2 1 decimal 5"; // Your Radio Panel is Not Set Correctly
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            gbl_Question_RtCall = "CAPT_SAY_CALL_RELAYAC_ON_GUARD";

        } 
    }



    if (gbl_Question_No == "Q3A" && gbl_Question_RtCall == "CALLING_RELAYAC_ONGUARD") {    
        if (gbl_VHF2_OnOff == "ON" && gbl_VHF2_FreqSet == "121.5" && gbl_VHF2_TxSel == "ON") {
            //gbl_LastExpectedResponseFromPilot = removeSpacesCS(gbl_Relay_CS) + " " + removeSpacesCS(gbl_CALLSIGN) + " Go ahead" ; 
            gbl_Question_RtCall = "REPLIED_ON_GUARD";   
        }
    }

    if (gbl_Question_No == "Q3A" && gbl_Question_RtCall == "REPLIED_ON_GUARD") {    
        if (gbl_VHF2_OnOff == "ON" && gbl_VHF2_FreqSet == "121.5" && gbl_VHF2_TxSel == "ON") {
            RelayFromLevel  = LowerLevels[RndNum(5)];
            RelayLevelTo = FltLev[RndNum(14)];
            RelayHdg = Course[RndNum(36)];
            RelayTime = TimeStr[RndNum(25)];
            Relay_CS_Message = gbl_CALLSIGN + " " + gbl_Relay_CS + " From " + gbl_DEST_CS + " To " + gbl_DEP_CS + " Climbing Passing Level " + RelayFromLevel + " For Level "  + RelayLevelTo +  " Heading "  + RelayHdg + " Request Relay To " + gbl_Q1_ATC_CS;
            say(Relay_CS_Message, gbl_voice_Relay, 1, 1);
            addTranscriptLine(gbl_Relay_CS,Relay_CS_Message); //add the generated speech text to the script
            gbl_LastCallGiven = Relay_CS_Message;
            gbl_LastExpectedResponseFromPilot = removeSpacesCS(gbl_Relay_CS) + " " + removeSpacesCS(gbl_CALLSIGN) + ". Copied. " +   removeSpacesCS(gbl_Relay_CS) + " is From " + gbl_DEST_CS + " To " + gbl_DEP_CS + " Climbing Passing Level " + removeSpacesCS(RelayFromLevel) + " For Level "  + removeSpaces(RelayLevelTo) +  " Heading "  + removeSpaces(RelayHdg) + ", Will Relay To " + gbl_Q1_ATC_CS;
            gbl_Question_RtCall = "RELAY_AC_PASSES_MESSAGE";   
        }
    }

    //CAPTAIN TELLS FO TO RELAY TO ATC
    if (gbl_Question_No == "Q3A" && gbl_Question_RtCall == "RELAY_MESSAGE_ACK") {
        if (gbl_VHF2_OnOff == "ON" && gbl_VHF2_FreqSet == "121.5" ) {
        var whatspk = gbl_FO_Name + "," + " Pass that message to " + gbl_Q1_ATC_CS + " using V H F 1";
        // gbl_LastExpectedResponseFromPilot = removeSpacesCS(gbl_Relay_CS) + " " + removeSpacesCS(gbl_CALLSIGN) + " ." +   removeSpacesCS(gbl_Relay_CS) + " is From " + gbl_DEST_CS + " To " + gbl_DEP_CS + " Climbing Passing Level " + removeSpacesCS(RelayFromLevel) + " For Level "  + removeSpaces(RelayLevelTo) +  " Heading "  + removeSpaces(RelayHdg) + " Will Relay To " + gbl_Q1_ATC_CS;
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
        //gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Relaying For " + gbl_Relay_CS + " ." + gbl_Relay_CS + " is From " + gbl_DEST_CS + " To " + gbl_DEP_CS + " Climbing Passing Level " + removeSpacesCS(RelayFromLevel) + " For Level "  + removeSpaces(RelayLevelTo) +  " Heading "  + removeSpaces(RelayHdg) ;

        gbl_Question_RtCall = "CAPT_TELLS_FO_TO_PASS_MESSAGE_TO_ATC";
        }
    } 

    //ATC ACK RELAY
    if (gbl_Question_No == "Q3A" && gbl_Question_RtCall == "FO_STARTS_RELAY_TO_ATC") {
        if (gbl_VHF1_OnOff != "ON" || gbl_VHF1_FreqSet != gbl_DEP_FIR || gbl_VHF1_TxSel != "ON") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n';
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            gbl_Question_RtCall = "CAPT_TELLS_FO_TO_PASS_MESSAGE_TO_ATC";

        } 
    }


    if (gbl_Question_No == "Q3A" && gbl_Question_RtCall == "FO_STARTS_RELAY_TO_ATC") {
        if (gbl_VHF1_OnOff == "ON" && gbl_VHF1_FreqSet == gbl_DEP_FIR && gbl_VHF1_TxSel == "ON") {
        
        //gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Relaying For " + removeSpacesCS(gbl_Relay_CS) + " ." +   removeSpacesCS(gbl_Relay_CS) + " is From " + gbl_DEST_CS + " To " + gbl_DEP_CS + " Climbing Passing Level " + removeSpacesCS(RelayFromLevel) + " For Level "  + removeSpaces(RelayLevelTo) +  " Heading "  + removeSpaces(RelayHdg) ;
            var ATC_Reply_Relay = gbl_CALLSIGN + " " + gbl_Q1_ATC_CS + " Roger, Relay Message Noted, We have also established contact with " + gbl_Relay_CS + " on " + genSpacedNumberString(gbl_DEP_FIR);
        
        say(ATC_Reply_Relay, gbl_voice_DEP_CRTL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Reply_Relay); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_Reply_Relay;
        gbl_Question_RtCall = "RELAY_COMPLETE";
        setTimeout(function() {
            // Code to be executed after the delay
/*             console.log("Delayed code execution");
            document.getElementById("Q3").disabled = true;
            document.getElementById("Q3").style.backgroundColor = 'green';
            document.getElementById("Q4").disabled = false;

            document.getElementById("Q4").style.backgroundColor = "Aqua"; */
            markQuestionDone('Q3');       // turns green + disabled
            markQuestionReady('Q4');      // cyan + flashing (enabled)
            gbl_LastCallGiven = "";
            document.getElementById("PTT").disabled = true; //disable PTT during question Change
            gbl_QuestionsCompleted = gbl_QuestionsCompleted + 1;
            alert("Proceed to next question = Q.4");
          }, 13000);

        }
    } //  END OF Q3A 

    if (gbl_Question_No == "Q4" && gbl_Question_RtCall == "MAYDAY_GIVEN") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEP_FIR || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            gbl_Question_RtCall == "MAYDAY_GIVEN";
            return;
        }
    }

    // MAYDAY ACK CALL
    if (gbl_Question_No == "Q4" && gbl_Question_RtCall == "MAYDAY_GIVEN") {
        var ATC_Respond_MAYDAY = gbl_CALLSIGN + " " + gbl_Q1_ATC_CS + " Roger, Mayday. Break Break. All Stations, " +  gbl_Q1_ATC_CS + ". Stop, Transmitting, Mayday";
        say(ATC_Respond_MAYDAY, gbl_voice_DEP_CRTL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Respond_MAYDAY); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_Respond_MAYDAY;
        gbl_Question_RtCall = "MAYDAY_ATC_ACK";
        
        func_Q4A();
        } //  END OF Q1 DELIVERY CALL

    // MAYDAY ACK CALL
    if (gbl_Question_No == "Q4A" && gbl_Question_RtCall == "MAYDAY_REVOKED") {
        var ATC_Distress_Ended = gbl_CALLSIGN + " " + gbl_Q1_ATC_CS + " Roger, Cancelling Distress. Break Break. All Stations, "  + gbl_Q1_ATC_CS + ", Distress Traffic Ended";
        say(ATC_Distress_Ended, gbl_voice_DEP_CRTL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Distress_Ended); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_Distress_Ended;
        gbl_Question_RtCall = "MAYDAY_ATC_ACK";
        setTimeout(function() {
/*             document.getElementById("Q4").disabled = true;
            document.getElementById("Q4").style.backgroundColor = 'green';
            document.getElementById("Q5").disabled = false;

            document.getElementById("Q5").style.backgroundColor = "Aqua"; */
            markQuestionDone('Q4');       // turns green + disabled
            markQuestionReady('Q5');      // cyan + flashing (enabled)
            gbl_LastCallGiven = "";
            document.getElementById("PTT").disabled = true; //disable PTT during question Change
            gbl_QuestionsCompleted = gbl_QuestionsCompleted + 1;
            alert("Proceed To Next Question = Q.5");       
        }, 13000); //  END OF Q1 DELIVERY CALL
    }

	//IF ALL DONE WE CAN GO TO NEXT QUESTION
    if (gbl_Question_No == "Q5" && gbl_Question_RtCall == "TX_BLIND_CALL_GIVEN" && document.getElementById("TCASSET").value == "7600" ) {
        reset_wx();
        var whatspk = gbl_FO_Name + ", Hopefully Our Call has been Received";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
        document.getElementById("TCASSET").value = gbl_TCAS_CODE;
        //document.getElementById("TCASSET").style.backgroundColor = "rgb(202, 219, 33)";
        gbl_Question_RtCall = "";
/*         document.getElementById("Q5").disabled = true;
        document.getElementById("Q5").style.backgroundColor = 'green';
        document.getElementById("Q6").disabled = false;

        document.getElementById("Q6").style.backgroundColor = "Aqua"; */
        markQuestionDone('Q5');       // turns green + disabled
        markQuestionReady('Q6');      // cyan + flashing (enabled)
        gbl_LastCallGiven = "";
        setTimeout(() => {
            document.getElementById("PTT").disabled = true; //disable PTT during question Change
            gbl_QuestionsCompleted = gbl_QuestionsCompleted + 1;
            alert("Proceed to Next Question = Q.6");
            console.log("4 seconds delay completed");
        }, 4000);
    }  
/*     if (gbl_Question_No == "Q5" && gbl_Question_RtCall == "TX_BLIND_CALL_GIVEN" && document.getElementById("TCASSET").value != "7600" ) {
        //document.getElementById("TCASSET").style.backgroundColor = "rgb(255, 0, 0)";
        var whatspk = gbl_FO_Name + ", Please Set Transponder Code For Communication Failure";
        say(whatspk, gbl_voice_captain, 1, 1);
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk +'\r\n'
        addTranscriptLine("Captain",whatspk); //add the generated speech text to the script
        gbl_Question_RtCall = "ASK_RADIOFAIL"; 

        
        var codeToSet = prompt("Enter Radio Communication FAILURE Transponder Code, and MAKE THAT CALL AGAIN");
        document.getElementById("TCASSET").value = codeToSet;
        if (codeToSet != "7600") {
            //alert("Wrong Transponder Code For Communication Failure !!");
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            wrongCodeCtr = wrongCodeCtr + 1;
            if (wrongCodeCtr >= 3) {
                document.getElementById("TCASSET").value = "7600";
                alert("Transponder Mode Set For You By Captain !!, MAKE THAT CALL AGAIN");
            }
        }    
    } */
if (gbl_Question_No == "Q5" &&
    gbl_Question_RtCall == "TX_BLIND_CALL_GIVEN" &&
    document.getElementById("TCASSET").value != "7600") {

      var whatspk = gbl_FO_Name + ", Please Set Transponder Code For Communication Failure";
    say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
    document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
    }});
  gbl_Question_RtCall = "ASK_RADIOFAIL";

  (async () => {
    // STRICT modal prompt — ONLY 7600 allowed
    var codeToSet = await fsPromptRequired(
      "Enter Radio Communication FAILURE Transponder Code, and MAKE THAT CALL AGAIN",
      {
        titleText: 'Transponder Code',
        placeholder: '0000',
        pattern: /^7600$/, // <-- only 7600 accepted
        errorText: 'Must Set Correct Code For For COMMS FAILURE'
        // If you added inputMode support inside fsPromptRequired, you can also pass:
        // inputMode: 'numeric'
      }
    );

    document.getElementById("TCASSET").value = codeToSet;

    if (codeToSet !== "7600") {
      gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
      wrongCodeCtr = wrongCodeCtr + 1;
      if (wrongCodeCtr >= 3) {
        document.getElementById("TCASSET").value = "7600";
        alert("Transponder Mode Set For You By Captain !!, MAKE THAT CALL AGAIN");
      }
    }
  })();
}


    if (gbl_Question_No === "Q5" && gbl_Question_RtCall === "VHF2_NOT_USED_FOR_TX") {
        var whatspk = gbl_FO_Name + ", use V H F two please";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
          gbl_Question_RtCall = "ASK_RADIOFAIL";
      }

      if (gbl_Question_No === "Q5" && gbl_Question_RtCall === "DEP_CTRL_FREQ_NOT_SET") {
        var whatspk = gbl_FO_Name + ", We need to call " + gbl_Q1_ATC_CS + " set that frequency on V H F two and then call";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
          gbl_Question_RtCall = "ASK_RADIOFAIL";
      }

    // Before Reply To HF Call, first check that the RT was set up correctly to HF
    if (gbl_Question_No == "Q6" && gbl_Question_RtCall == "SELCAL_ANSWERED") {
        if (gbl_HF_OnOff === "OFF" || gbl_HF_FreqSet != gbl_HF_PRI || gbl_HF_VolSet < 60 || gbl_HF_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    }      

    if (gbl_Question_No == "Q6" && gbl_Question_RtCall == "SELCAL_ANSWERED") {

        var ATC_Radio_Call = gbl_CALLSIGN + " " + gbl_Q1_ATC_CS + " on Hotel Foxtrot. Primary. " + genSpacedNumberString(gbl_HF_PRI) +  ", " + " selcal " + addFullStop(convertToNato(gbl_HF_SELCAL)) + ", " + RndMsg[RndNum(5)];
        
        say(ATC_Radio_Call, gbl_voice_DEST_CRTL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Radio_Call); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_Radio_Call;
        gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " +  removeSpacesCS(gbl_CALLSIGN) + ", Message Copied, Over ";
        gbl_Question_RtCall = "RADIO_CALL_MESSAGE";    
    } //  END OF Q6 CALL ATC PART

    if (gbl_Question_No === "Q6" && gbl_Question_RtCall === "HF_NOT_USED_FOR_TX") {
        var whatspk = gbl_FO_Name + ", Use HF Radio For Replying";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
          gbl_Question_RtCall = "ASK_ANSWER_SELCAL";
          gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
      }
    //RADIO READBACK DONE, NEXT QUESTION
    if (gbl_Question_No == "Q6" && gbl_Question_RtCall == "RADIO_CALL_MESSAGE_READBACK_DONE") {
/*         document.getElementById("Q6").disabled = true;
        document.getElementById("Q6").style.backgroundColor = 'green';
        document.getElementById("Q7").disabled = false;

        document.getElementById("Q7").style.backgroundColor = "Aqua"; */
        markQuestionDone('Q6');       // turns green + disabled
        markQuestionReady('Q7');      // cyan + flashing (enabled)
        gbl_LastCallGiven = "";
        var whatspk = gbl_FO_Name + " , Change Over To Destination Control Frequency and Select V H F One For Transmission";
/*         say(whatspk, gbl_voice_captain, 1, 1);
        addTranscriptLine("Captain",whatspk); */
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
        document.getElementById("PTT").disabled = true; //disable PTT during question Change
        gbl_QuestionsCompleted = gbl_QuestionsCompleted + 1;
        alert("CHANGE OVER TO DESTINATION CONTROL FREQUENCY, Then Proceed to next question = Q.7")
    } //  END OF Q6 CALL ATC PART      

    // Before Reply To PosRep Call, first check that the RT was set up correctly to DESTINATION CONTROL, 1st Time Change TO DESTINATION CONTROL
    if (gbl_Question_No == "Q7" && gbl_Question_RtCall == "MANO_INSTRUCTIONS_READBACK") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEST_FIR || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
            gbl_LastCallGiven = gbl_LastCallGivenForSquawk;
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    }

    if (gbl_Question_No == "Q7" && gbl_Question_RtCall == "MANO_INSTRUCTIONS_READBACK") {
        var whatspk = gbl_FO_Name + ", Reset sqawk " + genSpacedNumberString(gbl_sqawk_change2) + " and then ident , after that call " + gbl_Q1_ATC_CS + " to confirm Sqawk and ident";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
          gbl_LastCallGiven = gbl_LastCallGivenForSquawk;
          gbl_Question_RtCall = "SQAWK_RESET_AND_IDENT";
    
    } //  END OF Q7 CALL ATC PART
    
    if (gbl_Question_No == "Q7" && gbl_Question_RtCall == "CONFIRM_IF_IDENT_OK" && TcasIdent.checked && TCASSET.value == gbl_sqawk_change2) {

        var ATC_Radio_Call = gbl_CALLSIGN + " Identified. Maintain With " + gbl_DEST_CS + " Control on, " + genSpacedNumberString(gbl_DEST_FIR) ;
        
        say(ATC_Radio_Call, gbl_voice_DEST_CRTL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Radio_Call); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_Radio_Call;
        gbl_LastExpectedResponseFromPilot = "Maintain With " + gbl_DEST_CS + " Control, on, " + formatFreqForReffCall(gbl_DEST_FIR) + " " + removeSpacesCS(gbl_CALLSIGN); 
        gbl_Question_RtCall = "CHANGE_TO_RADAR";
    }
    if (gbl_Question_No == "Q7" && gbl_Question_RtCall == "CONFIRM_IF_IDENT_OK" && TcasIdent.checked && TCASSET.value != gbl_sqawk_change2) {
        var ATC_Radio_Call = gbl_CALLSIGN + " Ident seen on old squawk. Reset Squawk, and Confirm";
    
        say(ATC_Radio_Call, gbl_voice_DEST_CRTL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Radio_Call); //add the generated speech text to the script
        gbl_LastCallGiven = gbl_LastCallGivenForSquawk;
        //gbl_LastCallGiven = ATC_Radio_Call;
        gbl_LastExpectedResponseFromPilot = "Squawk Set " + removeSpaces(gbl_sqawk_change2) + " " + removeSpacesCS(gbl_CALLSIGN); //+ gbl_CALLSIGN;
        gbl_Question_RtCall = "CONFIRM_IF_IDENT_OK";    
    }
    if (gbl_Question_No == "Q7" && gbl_Question_RtCall == "CONFIRM_IF_IDENT_OK" && TcasIdent.checked == false && TCASSET.value == gbl_sqawk_change2) {
        var ATC_Radio_Call = gbl_CALLSIGN + " Squawk is changed, but Squawk Ident is Not Visible.  Squawk Ident and Confirm";
    
        say(ATC_Radio_Call, gbl_voice_DEST_CRTL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Radio_Call); //add the generated speech text to the script
        gbl_LastCallGiven = gbl_LastCallGivenForSquawk;
        //gbl_LastCallGiven = ATC_Radio_Call;
        gbl_LastExpectedResponseFromPilot = "Squawking Ident" + " " + removeSpacesCS(gbl_CALLSIGN); //+ gbl_CALLSIGN;
        gbl_Question_RtCall = "CONFIRM_IF_IDENT_OK";    
    }
    if (gbl_Question_No == "Q7" && gbl_Question_RtCall == "CONFIRM_IF_IDENT_OK" && TcasIdent.checked == false && TCASSET.value != gbl_sqawk_change2) {
        var ATC_Radio_Call = gbl_CALLSIGN + " Reset Sqawk, and Sqawk Ident again. ";
    
        say(ATC_Radio_Call, gbl_voice_DEST_CRTL, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Radio_Call); //add the generated speech text to the script
        gbl_LastCallGiven = gbl_LastCallGivenForSquawk;
        // gbl_LastCallGiven = ATC_Radio_Call;
        gbl_LastExpectedResponseFromPilot = "Squawk Set " + removeSpaces(gbl_sqawk_change2) + " and Squawking Ident " + " " + removeSpacesCS(gbl_CALLSIGN); //+ gbl_CALLSIGN;
        gbl_Question_RtCall = "CONFIRM_IF_IDENT_OK";    
    }  

    if(gbl_Question_No =="Q7" && gbl_Question_RtCall =="CHANGE_TO_RADAR_READBACK") {
        TcasIdent.checked = false;
/*         document.getElementById("Q7").disabled = true;
        document.getElementById("Q7").style.backgroundColor = 'green';
        document.getElementById("Q8").disabled = false;

        document.getElementById("Q8").style.backgroundColor = "Aqua"; */
        markQuestionDone('Q7');       // turns green + disabled
        markQuestionReady('Q8');      // cyan + flashing (enabled)
        gbl_LastCallGiven = "";
        document.getElementById("PTT").disabled = true; //disable PTT during question Change
        gbl_QuestionsCompleted = gbl_QuestionsCompleted + 1;
        alert("Proceed To Next Question = Q.8");
    } // Q7 PASS_MANO_INSTRUCTIONS

    // Before Reply To wX dIV Call, first check that the RT was set up correctly to DESTINATION CONTROL, 1st Time Change TO DESTINATION CONTROL
    if (gbl_Question_No == "Q8" && gbl_Question_RtCall == "WX_DIVERSION_REQUESTED") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEST_FIR || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
        }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    }

    if (gbl_Question_No == "Q8" && gbl_Question_RtCall == "WX_DIVERSION_REQUESTED") {
        var WxLeftRight = RightLeft[RndNum(2)];
        var WxDist = Dist[RndNum(10)];
        var ATC_WxDiv_Call = gbl_CALLSIGN + ", weather deviation approved. Fly " + WxLeftRight + " offset,  " + WxDist + " unable any weather deviation to opposite side due to restricted airspace ";
        
        say(ATC_WxDiv_Call, gbl_voice_DEST_APP, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_WxDiv_Call); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_WxDiv_Call;
        gbl_LastExpectedResponseFromPilot = "Weather deviation approved. Fly " + WxLeftRight + " offset, " + WxDist + " " + removeSpacesCS(gbl_CALLSIGN); //+ " " + gbl_CALLSIGN;
        gbl_Question_RtCall = "ATC_WX_DIV_APPROVED";
 
    } //  END OF Q8 CALL ATC PART

    if (gbl_Question_No == "Q8" && gbl_Question_RtCall == "WX_DIV_APPROVED_READBACK") {
        
        var ATC_WxDiv_Call = gbl_CALLSIGN + " when clear of weather, regain planned track to " + NatoStr(gbl_RTE_WPT_4) ;
        
        say(ATC_WxDiv_Call, gbl_voice_DEST_APP, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_WxDiv_Call); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_WxDiv_Call;
        gbl_LastExpectedResponseFromPilot = "When clear of weather, regain planned track to " + NatoStr(gbl_RTE_WPT_4) + " " + removeSpacesCS(gbl_CALLSIGN); // + gbl_CALLSIGN;
        gbl_Question_RtCall = "ATC_CALL_ON_TRACK";
    } //  END OF Q8 CALL ATC CALLBACK

    if (gbl_Question_No == "Q8" && gbl_Question_RtCall == "CALL_ON_TRACK_READBACK") {
        func_Q8A();
    } //  END OF Q8

    if (gbl_Question_No == "Q8A" && gbl_Question_RtCall == "PANPAN_CALL_GIVEN") {
       var EngFailLev = EngFailLevel[RndNum(5)];
         var ATC_PanNoted = gbl_CALLSIGN + " Roger, Panpan, Engine Failure. Descend " + EngFailLev;

        say(ATC_PanNoted , gbl_voice_DEST_APP, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_PanNoted); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_PanNoted ;
        gbl_LastExpectedResponseFromPilot = "Descend " + removeSpacesCS(EngFailLev) + " " + removeSpacesCS(gbl_CALLSIGN); // + gbl_CALLSIGN;
        gbl_Question_RtCall = "ATC_PAN_DESCENTLOWER";
 
    } //  END OF Q8A CALL ATC PART

    if (gbl_Question_No == "Q8A" && gbl_Question_RtCall == "PAN_DESCENTLOWER_READBACK") {
        reset_wx();
/*         document.getElementById("Q8").disabled = true;
        document.getElementById("Q8").style.backgroundColor = 'green';
        document.getElementById("Q9").disabled = false;

        document.getElementById("Q9").style.backgroundColor = "Aqua"; */
        markQuestionDone('Q8');       // turns green + disabled
        markQuestionReady('Q9');      // cyan + flashing (enabled)
        gbl_LastCallGiven = "";
        document.getElementById("PTT").disabled = true; //disable PTT during question Change
        gbl_QuestionsCompleted = gbl_QuestionsCompleted + 1;
        alert("Proceed To Next Question = Q.9");
    } //  END OF Q8

    if (gbl_Question_No == "Q9" && gbl_Question_RtCall == "FO_GIVES_URGENCY_CALL") {
        var MedicalLevel = FltLev[RndNum(4)];
        var MedicalLeftRight = RightLeft[RndNum(2)];
        var MedicalHdg = Course[RndNum(36)];
        var MedicalRunway = Runway[RndNum(4)];
        var ATC_Pan_Call = gbl_CALLSIGN + " Roger, Medical Urgency Noted. Descend Level " + DescendLevelMed(gbl_CurrLevel) + ". Turn " + MedicalLeftRight + ", heading," + MedicalHdg + ". Expect Radar Vectors for ILS approach runway " + gbl_DEP_RWY + ", With " + gbl_DEST_CS +  " Approach";
        
        say(ATC_Pan_Call, gbl_voice_DEST_APP, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_Pan_Call); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_Pan_Call;
        gbl_LastExpectedResponseFromPilot = "Descend Level " + removeSpaces(DescendLevelMed(gbl_CurrLevel)) + ". Turn " + MedicalLeftRight + ", heading, " + MedicalHdg + ". Radar Vectors for ILS approach runway " + removeSpaces(gbl_DEP_RWY) + ", With " + gbl_DEST_CS +  " Approach " + removeSpacesCS(gbl_CALLSIGN); 
        gbl_Question_RtCall = "ATC_PANPAN_ACK_VECTORS";
 
    } // Q9  ATC_PANPAN_ACK_VECTORS
    
    if (gbl_Question_No == "Q9" && gbl_Question_RtCall == "FO_ACK_VECTORS") {
        func_Q9A();
    } //  END OF Q9

    if (gbl_Question_No == "Q9A" && gbl_Question_RtCall == "FO_GIVES_NON_RVSM_CALL") {
        var NonRvsmLevel = FltLevNonRVSM[RndNum(6)];
        var ATC_NON_RVSM_CALL = gbl_CALLSIGN + " Roger, unable R V S M , Due Equipment. Descend Flight Level, " + NonRvsmLevel;
        
        say(ATC_NON_RVSM_CALL, gbl_voice_DEST_APP, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_NON_RVSM_CALL); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_NON_RVSM_CALL;
        gbl_LastExpectedResponseFromPilot = "Descend Flight Level, " + removeSpaces(NonRvsmLevel) + " " + removeSpacesCS(gbl_CALLSIGN); //+ " " + gbl_CALLSIGN;
        gbl_Question_RtCall = "ATC_GIVES_NON_RVSM_LEVEL";
 
    } // Q9  ATC_PANPAN_ACK_VECTORS

    if (gbl_Question_No == "Q9A" && gbl_Question_RtCall == "FO_ACK_NON_RVSM_LEVEL") {
        reset_wx();
/*         document.getElementById("Q9").disabled = true;
        document.getElementById("Q9").style.backgroundColor = 'green';
        document.getElementById("Q10").disabled = false;

        document.getElementById("Q10").style.backgroundColor = "Aqua"; */
        markQuestionDone('Q9');       // turns green + disabled
        markQuestionReady('Q10');      // cyan + flashing (enabled)
        gbl_LastCallGiven = "";
        document.getElementById("PTT").disabled = true; //disable PTT during question Change
        gbl_QuestionsCompleted = gbl_QuestionsCompleted + 1;
        alert("Proceed to next question = Q.10");
    } //  END OF Q9A

    // Before Reply Established on ILS Call, first check that the RT was set up correctly to DESTINATION Tower, 1st Time Change TO DESTINATION Tower
    if (gbl_Question_No == "Q10" && gbl_Question_RtCall == "FO_GIVES_ESTB_ILS_CALL") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEST_TWR || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    }

    if (gbl_Question_No == "Q10" && gbl_Question_RtCall == "FO_GIVES_ESTB_ILS_CALL") {

        gbl_flt_disp_index = 8; //WE ARE IN CRUISE
        set_phase_of_flight();
        // next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx,wx_cloud_type
        setTimeout(function() {
            setILSShear_map_disp()//your code to be executed after 1 second
           }, 1000);
                      
        //CAPTAIN INITIATES CALL
        setTimeout(function() {        
        var whatspk = gbl_FO_Name + "," + " Inform tower we have a wind shear warning, we are initiating a go around" ;
        say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
        document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain",whatspk);
        }});
        }, 17000);
        
        gbl_Question_RtCall = "INITIATING_GOAROUND";
    } // Q9  ATC_PANPAN_ACK_VECTORS    

    // Before Reply Established on ILS Call, first check that the RT was set up correctly to DESTINATION Tower, 1st Time Change TO DESTINATION Tower
    if (gbl_Question_No == "Q10" && gbl_Question_RtCall == "FO_GIVES_INITIATING_GOAROUND_CALL") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEST_TWR || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        } else {
            var HDG = Number(gbl_COURSE_WPT_4);
            set_efis_params(10, 0, HDG, 500, 160, 4000, 10, 180, 1018);
            var GoAroundPt = HoldPt[RndNum(10)];
            var GoAroundHdg = Course[RndNum(36)];
            var GoAroundLeftRight = RightLeft[RndNum(2)];
            var GoAroundTime = TimeStr[RndNum(25)];


/*             var ATC_GA_Call = gbl_CALLSIGN + " " + gbl_Q1_ATC_CS + " Roger, Go Around. Cancel Missed Approach Procedure, Runway " + gbl_DEP_RWY + " Proceed to " + NatoStr(GoAroundPt) +  " and then join the hold at " + NatoStr(GoAroundPt) + " inbound track " + GoAroundHdg + " " + GoAroundLeftRight + " hand. Expected Approach Time " + GoAroundTime ;
            gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " " +  "Cancel Missed Approach Procedure, Runway " + removeSpaces(gbl_DEP_RWY) + " Proceed to " + NatoStr(GoAroundPt) +  " and then join the hold at " + NatoStr(GoAroundPt) + " inbound track " + removeSpaces(GoAroundHdg) + " " + GoAroundLeftRight + " hand. Expected Approach Time " + GoAroundTime ; // + " " + gbl_CALLSIGN;
 */

            var ATC_GA_Call = gbl_CALLSIGN + " Roger, Go Around. Cancel Missed Approach Procedure.  Proceed to " + NatoStr(GoAroundPt) +  " and join the hold";
            gbl_LastExpectedResponseFromPilot = "Cancel Missed Approach Procedure. Proceed to " + NatoStr(GoAroundPt) +  " and join the hold" + " " + removeSpacesCS(gbl_CALLSIGN);

            gbl_flt_disp_index = 8; //WE ARE IN CRUISE
            set_phase_of_flight();

            say(ATC_GA_Call, gbl_voice_DEST_TWR, 1, 1);
            addTranscriptLine(gbl_Q1_ATC_CS,ATC_GA_Call); //add the generated speech text to the script
            gbl_LastCallGiven = ATC_GA_Call;
         
            gbl_Question_RtCall = "ATC_HOLDING_INST";
    }
    } // Q10 ATC REPLIES TO GOAROUND CALL BY FO

    // check RT set Correctly To TWR
    if (gbl_Question_No == "Q10" && gbl_Question_RtCall == "FO_ACK_HOLDING_INST") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEST_TWR || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    }

    if (gbl_Question_No == "Q10" && gbl_Question_RtCall == "FO_ACK_HOLDING_INST") {
        setTimeout({},7000);
        var ATC_GA_Call = gbl_CALLSIGN + " Revised Instructions, Cleared For Left Hand Visual Circuit, Runway " + gbl_DEP_RWY + ". Maintain With " + gbl_DEST_CS + " Tower on " + genSpacedNumberString(gbl_DEST_TWR);

        gbl_flt_disp_index = 7; //WE ARE IN CRUISE
        set_phase_of_flight();
        gbl_LastExpectedResponseFromPilot = "Cleared For Left Hand Visual Circuit, Runway " + removeSpaces(gbl_DEP_RWY) + ". Maintain With " + gbl_DEST_CS + " Tower on " + formatFreqForReffCall(gbl_DEST_TWR) + " " + removeSpacesCS(gbl_CALLSIGN); // + " " + gbl_CALLSIGN;
        say(ATC_GA_Call, gbl_voice_DEST_TWR, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_GA_Call); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_GA_Call;
        gbl_Question_RtCall = "CHANGE_TO_TWR_AND_CALL";
     //  Q10 CHANGE TO TWR    
    }

    if (gbl_Question_No == "Q10" && gbl_Question_RtCall == "FO_ACK_CHANGE_TO_TWR_AND_CALL") {
    //CAPTAIN INITIATES CALL
    setTimeout(function() {
         

        
        var whatspk = gbl_FO_Name + "," + " Call Tower and Inform them that we are left downwind now" ;
         
                // setup downwind display
                var DWHdg = getReciprocalHeading(gbl_RunwayHdgILS);
                var HDG = Number(DWHdg);
                set_efis_params(-5, 15, HDG, 1000, 140, 4000, -8, 160, 1009)
                reset_map_disp() ;
                setCircuit_map_disp();

                say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
                document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
                }});
                gbl_Question_RtCall = "LEFT_DOWNWIND";
        }, 3000);


    }

    // check RT set Correctly To TWR
    if (gbl_Question_No == "Q10" && gbl_Question_RtCall == "FO_REPORTS_LEFT_DOWNWIND") {
        if (gbl_VHF1_OnOff === "OFF" || gbl_VHF1_FreqSet != gbl_DEST_TWR || gbl_VHF1_VolSet < 60 || gbl_VHF1_TxSel === "OFF") {
            document.getElementById('Flt_Message').value += '\r\n' + "The Captain is talking to you...@!#$%@# !!" +'\r\n'
            
            var whatspk = gbl_FO_Name + "," + " Your Radio Panel is Not Set Correctly";
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n'; addTranscriptLine("Captain", whatspk);
            }});
            gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
            return;
        }
    }

    if (gbl_Question_No == "Q10" && gbl_Question_RtCall == "FO_REPORTS_LEFT_DOWNWIND") {
        var ATC_GA_Call = gbl_CALLSIGN + " Call Finals, Runway " + gbl_DEP_RWY + ", No Traffic";

        gbl_flt_disp_index = 7; //WE ARE LANDING
        set_phase_of_flight();

        say(ATC_GA_Call, gbl_voice_DEST_TWR, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_GA_Call); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_GA_Call;
        gbl_LastExpectedResponseFromPilot = "Call Finals, Runway " + gbl_DEP_RWY + " " + removeSpacesCS(gbl_CALLSIGN); //+ gbl_CALLSIGN;
        gbl_Question_RtCall = "CALL_FINALS";
     //  Q10 CHANGE TO TWR    
    }
    if (gbl_Question_No == "Q10" && gbl_Question_RtCall == "FO_ACK_CALL_FINALS") {
        var HDG = Number(gbl_COURSE_WPT_4);
        set_efis_params(-5, 0, HDG, 800, 140, 4000, -7, 160, 1018);
        var ATC_LAND_Call = gbl_CALLSIGN + " Cleared to Land, Runway " + gbl_DEP_RWY + ". Winds, " + genSpacedNumberString(WindDir[RndNum(36)]) + "  " + WindSpd[RndNum(10)];

        gbl_flt_disp_index = 7; //WE ARE LANDING
        set_phase_of_flight();

        say(ATC_LAND_Call, gbl_voice_DEST_TWR, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_LAND_Call); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_LAND_Call;
        gbl_LastExpectedResponseFromPilot = "Cleared To Land Runway "+ removeSpaces(gbl_DEP_RWY) + " " + removeSpacesCS(gbl_CALLSIGN); //+ " " + gbl_CALLSIGN;
        gbl_Question_RtCall = "CLEARED_TO_LAND";
     //  Q10 CHANGE TO TWR  
    //alert("RTR Test Over. Inform the Examiner and Await Further Instructions");
     //  Q10 CHANGE TO TWR    
    }

    if (gbl_Question_No == "Q10" && gbl_Question_RtCall == "FO_ACK_CLEARED_TO_LAND") {
        func_Q10A(); 
    //alert("RTR Test Over. Inform the Examiner and Await Further Instructions");
    //<script> document.getElementById('svg-container').src = gbl_event[RndNum(10)];</script>
     //  Q10 OVER    
    }

    if (gbl_Question_No == "Q10A" && gbl_Question_RtCall == "FO_TRANSMIT_EVENT_TO_ATC") {
        var ATC_EVENT_Call = gbl_CALLSIGN + " Roger, Message Copied, We are despatching a team to investigate";

        say(ATC_EVENT_Call, gbl_voice_DEST_TWR, 1, 1);
        addTranscriptLine(gbl_Q1_ATC_CS,ATC_EVENT_Call); //add the generated speech text to the script
        gbl_LastCallGiven = ATC_EVENT_Call;

/*         setTimeout(() => {
            console.log("4 seconds delay completed");
        }, 4000); */
/*         document.getElementById("Q10").disabled = true;
        document.getElementById("Q10").style.backgroundColor = 'green'; */
        markQuestionDone('Q10'); 
/*         alert("RTR Test Over. Inform the Examiner and Await Further Instructions. \n DONOT CLICK(OK) FOR THIS MESSAGE") */

gbl_QuestionsCompleted = gbl_QuestionsCompleted + 1;


	var time = new Date();
    gbl_ExamEnd = ("0" + time.getHours()).slice(-2)   + ":" + ("0" + time.getMinutes()).slice(-2);

        setTimeout(() => {
            document.getElementById("PTT").disabled = true;
            alert("RTR Test Over. Inform the Examiner and Await Further Instructions. \n DONOT CLICK(OK) FOR THIS MESSAGE")
            
        }, 4000);    
    //  Q10 CHANGE TO TWR    
    }

} catch (error) {
    console.error("Error in PTT_Released:", error);
    alert("An error occurred in the PTT_Released process. Please review the console for details.");
}

  isPTTPressed = false;

  if (!isTTSTalking) {
    startIdleTimer();
  }

} // end function PTT_Released ****************************************************************************************************
//**********************************************************************************************************************************

function PTT_Pressed() {

  isPTTPressed = true;
  stopRandomCall();

   // PILOT ON BEING TOLD BY CAPTAIN CALLS DELIVERY FOR RADIO CHECK
   if (gbl_Question_No == "Q0" && gbl_Question_RtCall == "DO_RADIO_CHECK") {
    gbl_Question_RtCall = "RADIO_CHECK_REQUESTED";
    gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Radio Check on " + formatFreqForReffCall(gbl_DEP_DEL);
    } //  Q0 RADIO CHECK CALL


   // PILOT ON BEING TOLD BY CAPTAIN CALLS ATC FOR DELIVERY CLEARANCE
    if (gbl_Question_No == "Q1" && gbl_Question_RtCall == "ASK_DELIVERY" && gbl_ATIS_TAKEN=="YES") {
    gbl_Question_RtCall = "DELIVERY_REQUESTED";
    gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Request Clearance to " + gbl_DEST_CS + " Requested Level " + removeSpaces(gbl_FLTLEV) + " Information " + gbl_DEP_ATIS + " Q N H, " + removeSpaces(gbl_DEP_QNH) ;

    } //  Q1 DELIVERY CALL

   // On READBACK of DELIVERY CLEARANCE CALL this indicates that the DELIVERY CLEARANCE call is complete and we are ready for the next SUB-QUESTION
    if (gbl_Question_No == "Q1" && gbl_Question_RtCall == "DELIVERY_GIVEN") {
        gbl_Question_RtCall = "DELIVERY_OVER_READBACK_COMPLETE";   
        } //  END OF Q1 DELIVERY CALL

   // PILOT ON BEING TOLD BY CAPTAIN CALLS ATC FOR STARTUP CLEARANCE
    if (gbl_Question_No == "Q1A" && gbl_Question_RtCall == "ASK_STARTUP") {
    gbl_Question_RtCall = "STARTUP_REQUESTED";
    gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Request Push Back And Startup";
    } //  Q1A STARTUP CALL

   // On READBACK of STARTUP CLEARANCE CALL this indicates that the STARTUP CLEARANCE call is complete and we are ready for the next SUB-QUESTION
    if (gbl_Question_No == "Q1A" && gbl_Question_RtCall == "STARTUP_GIVEN") {
        gbl_Question_RtCall = "STARTUP_OVER_READBACK_COMPLETE";   
    } //  END OF Q1A STARTUP CALL

   // PILOT ON BEING TOLD BY CAPTAIN CALLS ATC FOR TAXY CLEARANCE
    if (gbl_Question_No == "Q1B" && gbl_Question_RtCall == "ASK_TAXY") {
    gbl_Question_RtCall = "TAXY_REQUESTED";
    gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Request Taxi";
    } //  Q1B TAXY CALL

   // On READBACK of STARTUP CLEARANCE CALL this indicates that the STARTUP CLEARANCE call is complete and we are ready for the next SUB-QUESTION
    if (gbl_Question_No == "Q1B" && gbl_Question_RtCall == "TAXY_GIVEN") {
        gbl_Question_RtCall = "TAXY_INST_READBACK_COMPLETE";   
    } //  END OF Q1B TAXY CALL

   // On READBACK of STARTUP CLEARANCE CALL this indicates that the STARTUP CLEARANCE call is complete and we are ready for the next SUB-QUESTION
   if (gbl_Question_No == "Q1B" && gbl_Question_RtCall == "TAXY_STOP") {
    gbl_Question_RtCall = "TAXY_STOP_READBACK_COMPLETE";   
    } //  END OF Q1B TAXY CALL

   // PILOT ON BEING TOLD BY CAPTAIN TELLS ATC REEADY FOR DEPARTURE
   if (gbl_Question_No == "Q1C" && gbl_Question_RtCall == "ASK_TAKEOFF") {
    gbl_Question_RtCall = "TAKEOFF_REQUESTED";
    gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Ready For Departure";
    } //  Q1C TAKEOFF CALL

   // On READBACK of LINEUP CLEARANCE CALL this indicates that WE EXPECT TAKE OFF NEXT
   if (gbl_Question_No == "Q1C" && gbl_Question_RtCall == "LINEUP_GIVEN") {
    gbl_Question_RtCall = "LINEUP_READBACK_COMPLETE";   
} //  END OF Q1C TAKEOFF CALL

   // On READBACK of STARTUP CLEARANCE CALL this indicates that the STARTUP CLEARANCE call is complete and we are ready for the next SUB-QUESTION
    if (gbl_Question_No == "Q1C" && gbl_Question_RtCall == "TAKEOFF_GIVEN") {
        gbl_Question_RtCall = "TAKEOFF_OVER_READBACK_COMPLETE";   
    } //  END OF Q1C TAKEOFF CALL

   // On READBACK of STARTUP CLEARANCE CALL this indicates that the STARTUP CLEARANCE call is complete and we are ready for the next SUB-QUESTION
   if (gbl_Question_No == "Q1C" && gbl_Question_RtCall == "STOP_TAKEOFF_BY_ATC") {
    gbl_Question_RtCall = "ACK_STOP_TAKEOFF_BY_ATC";   
} //  END OF Q1C TAKEOFF CALL

   // PILOT ON BEING TOLD BY CAPTAIN TELLS ATC REQUESTING FURTHER CLIMB
   if (gbl_Question_No == "Q2" && gbl_Question_RtCall == "ASK_CLIMB") {
    gbl_Question_RtCall = "CLIMB_REQUESTED";
    gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Request Further Climb";
    } //  Q2 CLIMB CALL

   // On READBACK of STARTUP CLEARANCE CALL this indicates that the STARTUP CLEARANCE call is complete and we are ready for the next SUB-QUESTION
    if (gbl_Question_No == "Q2" && gbl_Question_RtCall == "CLIMB_GIVEN") {
        gbl_Question_RtCall = "CLIMB_OVER_READBACK_COMPLETE";   
    } //  END OF Q2 CLIMB CALL

   // PILOT ON BEING TOLD BY CAPTAIN TELLS ATC OF TCAS RA
   if (gbl_Question_No == "Q2A" && gbl_Question_RtCall == "ASK_TRAFFIC") {
    gbl_Question_RtCall = "TRAFFIC_REQUESTED";
    gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " T-CAS R A";
    } //  Q2A TRAFFIC CALL

    if (gbl_Question_No == "Q2A" && gbl_Question_RtCall == "CHANGETO_CTRL") {
        gbl_Question_RtCall = "CHANGETO_CTRL_READBACK";
        } //  Q2A TRAFFIC CALL

   // On READBACK of ATC ACK OF TCAS CALL this indicates that the TCAS call is complete and we are ready for the next QUESTION
    if (gbl_Question_No == "Q2A" && gbl_Question_RtCall == "TRAFFIC_GIVEN") {
        gbl_Question_RtCall = "TRAFFIC_OVER_READBACK_COMPLETE";   
    } //  END OF Q2A TRAFFIC CALL

 
   // FO GIVES POSITION REPORT
    if (gbl_Question_No == "Q3" && gbl_Question_RtCall == "CALL_POSITION") {
        gbl_Question_RtCall = "CALL_POSITION_ACK";
    } //  POSREP GIVEN BY FO
	
   // FO READBACK POSREP ACK AND TRAFFIC INFO
    if (gbl_Question_No == "Q3" && gbl_Question_RtCall == "GIVE_POSREP") {
        gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Position, " + NatoStr(gbl_RTE_WPT_2) + " Flight Level " + removeSpaces(gbl_CurrLevel);
        gbl_Question_RtCall = "POSREP_GIVEN";
    } //  POSREP GIVEN BY FO	CRUISE_TRAFFIC_GIVEN_BY_ATC

    // FO READBACK POSREP ACK AND TRAFFIC INFO
   if (gbl_Question_No == "Q3" && gbl_Question_RtCall == "CRUISE_TRAFFIC_GIVEN_BY_ATC") {
    gbl_Question_RtCall = "CRUISE_TRAFFIC_ACK_BY_FO";
    } //  POSREP GIVEN BY FO 

    //FO FORCED TO SAY AGAIN
    if (gbl_Question_No == "Q3" && gbl_Question_RtCall == "READBACK_ASKED_BY_ATC") {
    gbl_Question_RtCall = "SAYAGAIN_BY_FO";
    } //  SAYAGAIN GIVEN BY FO

    // FO GIVES GUARD CALL
    if (gbl_Question_No == "Q3A" && gbl_Question_RtCall == "CAPT_SAY_CALL_RELAYAC_ON_GUARD") {
         gbl_LastExpectedResponseFromPilot = removeSpacesCS(gbl_Relay_CS) + " " + removeSpacesCS(gbl_CALLSIGN) + " Go ahead" ; 
        gbl_Question_RtCall = "CALLING_RELAYAC_ONGUARD"; 
    } //  FO CALLS ON GAURD TO AC CALLING FOR RELAY

    // FO GIVES GUARD CALL
   if (gbl_Question_No == "Q3A" && gbl_Question_RtCall == "GUARD_CALL_REC_FROM_RELAYAC") {
    gbl_Question_RtCall = "REPLIED_ON_GUARD"; 
} //  FO CALLS ON GAURD TO AC CALLING FOR RELAY

// RELAY AC PASSES MESSAGE
if (gbl_Question_No == "Q3A" && gbl_Question_RtCall == "RELAY_AC_PASSES_MESSAGE") {
    gbl_Question_RtCall = "RELAY_MESSAGE_ACK"; 
} //  POSREP GIVEN BY FO

    // FO RELAYS MESSAGE
if (gbl_Question_No == "Q3A" && gbl_Question_RtCall == "CAPT_TELLS_FO_TO_PASS_MESSAGE_TO_ATC") {
    gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Relaying For " + removeSpacesCS(gbl_Relay_CS) + " ." + removeSpacesCS(gbl_Relay_CS) + " is From " + gbl_DEST_CS + " To " + gbl_DEP_CS + " Climbing Passing Level " + removeSpacesCS(RelayFromLevel) + " For Level "  + removeSpaces(RelayLevelTo) +  " Heading "  + removeSpaces(RelayHdg) ;
    gbl_Question_RtCall = "FO_STARTS_RELAY_TO_ATC"; 
} //  POSREP GIVEN BY FO

    // PILOT ON BEING TOLD BY CAPTAIN GIVES MAYDAY CALL
    if (gbl_Question_No == "Q4" && gbl_Question_RtCall == "ASK_MAYDAY") {
    gbl_Question_RtCall = "MAYDAY_GIVEN";
    gbl_LastExpectedResponseFromPilot = "MAYDAY MAYDAY MAYDAY " + gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " " +   "Aircraft On Fire. Returning To " + gbl_DEP_CS +  " Position " + NatoStr(gbl_curr_wpt_txt) + " Flight Level " + removeSpaces(gbl_CurrLevel) + " Heading " + removeSpaces(gbl_CurrHeading) ;
    } //  Q1 DELIVERY CALL

	// PILOT ON BEING TOLD BY CAPTAIN REVOKES MAYDAY CALL
    if (gbl_Question_No == "Q4A" && gbl_Question_RtCall == "ASK_REVOKE_MAYDAY") {
        gbl_Question_RtCall = "MAYDAY_REVOKED";
        gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Cancelling Distress";
    } //  Q4A REVOKE MAYDAY CALL

// PILOT ON BEING TOLD BY CAPTAIN GIVES A TRANSMITTING BLIND CALL TWICE
    if (gbl_Question_No == "Q5" && gbl_Question_RtCall == "ASK_RADIOFAIL" ) {
        if(vhf2tx.checked && gbl_VHF2_FreqSet == gbl_DEP_FIR) {
        gbl_Question_RtCall = "TX_BLIND_CALL_GIVEN";
        gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Transmitting Blind Due Reception Failure , Squawk Reset 7600";
        }
        if(vhf2tx.checked && gbl_VHF2_FreqSet != gbl_DEP_FIR) {
            gbl_Question_RtCall = "DEP_CTRL_FREQ_NOT_SET";
        }
        if(vhf2tx.checked == false) {
            gbl_Question_RtCall = "VHF2_NOT_USED_FOR_TX";
        }                

    } //  Q5 BLIND CALL DONE 

     if(gbl_Question_No =="Q6" && gbl_Question_RtCall =="ASK_ANSWER_SELCAL") {
        if(hftx.checked) {
            gbl_Question_RtCall = "SELCAL_ANSWERED";
            gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " on Hotel Foxtrot. Primary. " + gbl_HF_PRI + ", selcal " + convertToNato(gbl_HF_SELCAL) + ", Go Ahead With Your Message, Over " ;
            } else {
                gbl_Question_RtCall = "HF_NOT_USED_FOR_TX";
            }
    } // Q6 ASKANSWER

    if(gbl_Question_No =="Q6" && gbl_Question_RtCall =="RADIO_CALL_MESSAGE") {
        gbl_Question_RtCall = "RADIO_CALL_MESSAGE_READBACK_DONE";
    } // Q6 RADIO CALL

    if(gbl_Question_No =="Q7" && gbl_Question_RtCall =="PASS_MANO_INSTRUCTIONS") {
        gbl_Question_RtCall = "MANO_INSTRUCTIONS_READBACK";
    } // Q7 PASS_MANO_INSTRUCTIONS
 
    if(gbl_Question_No =="Q7" && gbl_Question_RtCall =="SQAWK_RESET_AND_IDENT") {
        gbl_Question_RtCall = "CONFIRM_IF_IDENT_OK";
        gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Squawk Reset "  + removeSpaces(gbl_sqawk_change2) +  " Squawking ident";
    } // Q7 PASS_MANO_INSTRUCTIONS

    if(gbl_Question_No =="Q7" && gbl_Question_RtCall =="CHANGE_TO_RADAR") {
        gbl_Question_RtCall = "CHANGE_TO_RADAR_READBACK";
    } // Q7 PASS_MANO_INSTRUCTIONS
    
    if(gbl_Question_No =="Q8" && gbl_Question_RtCall =="ASK_WX_DIVERSION") {
        gbl_Question_RtCall = "WX_DIVERSION_REQUESTED";
        gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Request " + gbl_WxLeftRight + " deviation "  + gbl_WxDist + " to avoid weather";
    } // Q8 WX_DIVERSION_REQUESTED

    if(gbl_Question_No =="Q8" && gbl_Question_RtCall =="ATC_WX_DIV_APPROVED") {
        gbl_Question_RtCall = "WX_DIV_APPROVED_READBACK";
    } // Q8 WX_DIV_APPROVED_READBACK

    if(gbl_Question_No =="Q8" && gbl_Question_RtCall =="ATC_CALL_ON_TRACK") {
        gbl_Question_RtCall = "CALL_ON_TRACK_READBACK";
    } // Q8 CALL_ON_TRACK_READBACK

    if(gbl_Question_No =="Q8A" && gbl_Question_RtCall =="ASK_PANPAN") {
        gbl_Question_RtCall = "PANPAN_CALL_GIVEN";
        gbl_LastExpectedResponseFromPilot = "Panpan, Panpan, Panpan " + gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Engine Failure. Request Descent Flight Level 240 or Lower." + " Position " + NatoStr(gbl_curr_wpt_txt) + ", Flight Level " + removeSpaces(gbl_CurrLevel) + ", Heading " + removeSpaces(gbl_CurrHeading) ;
    } // Q8A PANPAN_CALL_GIVEN

    if(gbl_Question_No =="Q8A" && gbl_Question_RtCall =="ATC_PAN_DESCENTLOWER") {
        gbl_Question_RtCall = "PAN_DESCENTLOWER_READBACK";
    } // Q8A PPAN_DESCENTLOWER_READBACK

    if(gbl_Question_No =="Q9" && gbl_Question_RtCall =="ASK_DECLARE_URGENCY") {
        gbl_Question_RtCall = "FO_GIVES_URGENCY_CALL";
        gbl_LastExpectedResponseFromPilot = " Panpan, Panpan, Panpan, Medical, " + gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + ", Request Priority Landing, And Ambulance and Doctor on Arrival";
    } // Q9 FO_GIVES_URGENCY_CALL

    if(gbl_Question_No =="Q9" && gbl_Question_RtCall =="ATC_PANPAN_ACK_VECTORS") {
        gbl_Question_RtCall = "FO_ACK_VECTORS";
    } // Q9 FO_ACK_VECTORS

    if(gbl_Question_No =="Q9A" && gbl_Question_RtCall =="ASK_NON_RVSM") {
        gbl_Question_RtCall = "FO_GIVES_NON_RVSM_CALL";
        gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Unable RVSM, Due Equipment";
    } // Q9A FO_GIVES_NON_RVSM_CALL

    if(gbl_Question_No =="Q9A" && gbl_Question_RtCall =="ATC_GIVES_NON_RVSM_LEVEL") {
        gbl_Question_RtCall = "FO_ACK_NON_RVSM_LEVEL";
    } // Q9A FO_ACK_NON_RVSM_LEVEL

    if(gbl_Question_No =="Q10" && gbl_Question_RtCall =="INFO_ATC_ESTB_ILS") {
        gbl_Question_RtCall = "FO_GIVES_ESTB_ILS_CALL";
        gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Established I L S Runway " + removeSpaces(gbl_DEP_RWY) ;
    } // Q10 FO_GIVES_ESTB_ILS_CALL

    if(gbl_Question_No =="Q10" && gbl_Question_RtCall =="INITIATING_GOAROUND") {
        gbl_Question_RtCall = "FO_GIVES_INITIATING_GOAROUND_CALL";
        gbl_LastExpectedResponseFromPilot = gbl_Q1_ATC_CS + " " + removeSpacesCS(gbl_CALLSIGN) + " Wind shear on approach, going around";
    } // Q10 FO_GIVES_INITIATING_GOAROUND_CALL

    if(gbl_Question_No =="Q10" && gbl_Question_RtCall =="ATC_HOLDING_INST") {
        gbl_Question_RtCall = "FO_ACK_HOLDING_INST";
    } // Q10 FO_ACK_ATC_GO_AROUND_INST

    if(gbl_Question_No =="Q10" && gbl_Question_RtCall =="CHANGE_TO_TWR_AND_CALL") {
        gbl_Question_RtCall = "FO_ACK_CHANGE_TO_TWR_AND_CALL";
    } // Q10 FO_ACK_CHANGE_TO_TWR_AND_CALL

    if(gbl_Question_No =="Q10" && gbl_Question_RtCall =="LEFT_DOWNWIND") {

            if(gbl_VHF1_FreqSet == gbl_DEST_TWR) {
            gbl_Question_RtCall = "FO_REPORTS_LEFT_DOWNWIND";
            gbl_LastExpectedResponseFromPilot = "Left Downwind Runway " + removeSpaces(gbl_DEP_RWY) + " " + removeSpacesCS(gbl_CALLSIGN) ;
            } else {
            gbl_Question_RtCall = "LEFT_DOWNWIND";
            }
        } //  Q5 BLIND CALL DONE

    if(gbl_Question_No =="Q10" && gbl_Question_RtCall =="CALL_FINALS" ) {
        var HDG = Number(gbl_RunwayHdgILS);
        set_efis_params(0, 0, HDG, 0, 20, 800, 0, 20, 1009);
        setFinals_map_disp();
        gbl_Question_RtCall = "FO_ACK_CALL_FINALS";
    } // Q10 FO_ACK_CLEARED_TO_FINALS

    if(gbl_Question_No =="Q10" && gbl_Question_RtCall =="CLEARED_TO_LAND" ) {
        gbl_Question_RtCall = "FO_ACK_CLEARED_TO_LAND";
    } // Q10 FO_ACK_CLEARD_TO_LAND

    if(gbl_Question_No =="Q10A" && gbl_Question_RtCall =="SEE_EVENT" ) {


        gbl_Question_RtCall = "FO_TRANSMIT_EVENT_TO_ATC";
    } // Q10A FO_TRANSMIT_EVENT_TO_ATC

// PTT is Pressed So Start Recording For Voice Speech Recognition
// Record_AudioMain();
document.getElementById('TxMsg').textContent = '';
} // end function PTT_Pressed****************************************************************************************************

//*******************************************************************************************************************************

function INTCOM_Pressed(){

    if(gbl_Question_No =="Q9" && gbl_Question_RtCall =="CABIN_CALL") {
        gbl_Question_RtCall = "CABIN_CALL_RESPOND_BY_FO";
    } // Q9 CABIN_CALL_RESPOND_BY_FO
    if(gbl_Question_No =="Q9" && gbl_Question_RtCall =="CABIN_ANNOUNCE_MEDICAL") {
        gbl_Question_RtCall = "MEDICAL_NOTED_BY_FO";
    } // Q9 CABIN_CALL_RESPOND_BY_FO
}

// Make this function async so we can await TTS completion
async function INTCOM_Released() {

  if (gbl_Question_No === "Q9" && gbl_Question_RtCall === "CABIN_CALL_RESPOND_BY_FO") {
    // ensure user can't transmit while TTS is in progress
    document.getElementById("PTT").disabled = true;

    try {
      // 1) CABIN CREW SPEAKS
      var Cabin_Call = gbl_FO_Name + CabinMessage[RndNum(4)];
      const tts1 = say(Cabin_Call, gbl_voice_CABINCREW, 1, 1);  // returns a Promise
      addTranscriptLine("CABIN CREW", Cabin_Call);              // show transcript immediately
      gbl_LastCallGiven = Cabin_Call;
      gbl_Question_RtCall = "CABIN_ANNOUNCE_MEDICAL";
      await tts1;                                               // wait until TTS fully completes

      // 2) CAPTAIN SPEAKS
      var whatspk = gbl_FO_Name + " Inform " + gbl_Q1_ATC_CS +
        " That we have a Medical Emergency. Request Priority Landing, And Ambulance and Doctor on Arrival";

      const tts2 = say(whatspk, gbl_voice_captain, 1, 1, {
        onStart: () => {
          document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n';
          addTranscriptLine("Captain", whatspk);
        }
      });
      gbl_LastCallGiven = whatspk;
      gbl_Question_RtCall = "ASK_DECLARE_URGENCY";
      await tts2;                                               // wait until TTS fully completes

    } catch (err) {
      console.error("INTCOM_Released TTS sequence failed:", err);
    } finally {
      // ENABLE THE PTT NOW — only after BOTH TTS calls are done (or on error)
      document.getElementById("PTT").disabled = false;
    }
  } // END OF Q9 CALL ATC CALLBACK
}



/* function INTCOM_Released(){

    if (gbl_Question_No == "Q9" && gbl_Question_RtCall == "CABIN_CALL_RESPOND_BY_FO") {
        
        var Cabin_Call = gbl_FO_Name + CabinMessage[RndNum(4)];
        
        say(Cabin_Call, gbl_voice_CABINCREW, 1, 1);
        addTranscriptLine("CABIN CREW",Cabin_Call); //add the generated speech text to the script
        gbl_LastCallGiven = Cabin_Call;
        gbl_Question_RtCall = "CABIN_ANNOUNCE_MEDICAL";
 
        // CAPTAIN ALSO HEARS CALL AND ASKS FOR PAN PAN MEDICAL
        var whatspk = gbl_FO_Name + " Inform " + gbl_Q1_ATC_CS + " That we have a Medical Emergency. Request Priority Landing, And Ambulance and Doctor on Arrival" ;
        
            say(whatspk, gbl_voice_captain, 1, 1, { onStart: () => {
            document.getElementById('Flt_Message').value += '\r\n' + "CAPTAIN Says:: " + whatspk + '\r\n';
            addTranscriptLine("Captain", whatspk);
            }});

        gbl_LastCallGiven = whatspk;
        gbl_Question_RtCall = "ASK_DECLARE_URGENCY";

        // ENABLE THE PTT NOW
        document.getElementById("PTT").disabled = false;

    } //  END OF Q9 CALL ATC CALLBACK
} */

