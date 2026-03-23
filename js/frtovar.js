
    var GCall1 = [];
    var GCall2 = [];
    var GCall3 = [];
    var GCall4 = [];
    var GCall5 = [];
    var GCall6 = [];
    var GCall7 = [];
    var GCall8 = [];
    var GCall9 = [];

    var CallReceive = [];

    var FltLev = []; // flt level
    var Dist = [];  // distance
    var CallSign = []; //Your Callsign
    var SCCode = []; //Selcal Code
    var SCPFreq = []; // Selcal Pri Freq
    var SCSFreq = []; // Selcal Sec Freq
    var TrafficCS = []; // Traffic Callsign
    var DirCard = []; // Direction East, North etc
    var TimeStr = []; // Time 0900, 0915 etc
    var Course = []; // ourse 360, 120 etc
    var Emergency = []; // Types of emergency
    var Intent = []; // Intention of Pilot
    var Temp = []; // Temperature
    var DPTemp = []; // Dew Pt Temp
    var WindDir = []; // Wind Dir
    var WindSpd = []; // Wind Spd
    var WindGustSpd = [];
    var QNH = []; // QNH
    var Vis = []; // Visibility
    var WxQualifier = [];
    var WxPrecipitation = [];
    var WxObscuration = [];
    var WxDistribution = [];
    var WxSkyClouds = [];
    var WxCloudHeight = [];

    var WxTrend = []; //Wx trend
    var WxLdgInst = []; // Some rif call reply calls from Ground
    var Agency = []; // ie Twr, Approach, Radio, vdf etc
    var BearingType = []; // ie QTE, QDM etc
    var ToFromAt = []; // From To At
    var DesFreq = [];
    var AircraftType = []; // Type of Aircraft
    var ModCallSign; // To change VT-SNX to type VICTOR TANGO SEIRRA NOVEMBER XRAY
    var DepartureProcedure;

    var TaxiLinks = [] // FOR TAXY INSTRCUTIONS
    var TotalRoutes; // TO CALCULATE TOTAL ROUTES IN EXTERNAL ROUTE DATABASE FILE
    var RouteNumber; // THE ROUTE NUMBER TO DISPLAY IN THE GROUP BOX ON TOP FOR REFERENCE
    var RouteWPT = []; // THE FOUR REPORTING POINTS IS EACH ROUTE


    var RouteDepartureName;
    var RouteDestinationName;
    var RouteDepartureICAO;
    var RouteDestinationICAO;
    var RouteFIR;
    var RouteWPTList;
    var TypeOfFlight = [];
    var FlightRules = [];
    var WakeTurbulence = [];
    var Equipment = [];
    var FIR_Pt;
    //Info For Mandatory ReadBack Calls
    var LowerLevels = [];
    var LowerSpeeds = [];
    var Sqawk = [];
    var LowerAltitude = [];
    var TransitionLevel = [];
    var Information = [];
    var FrequencyChange = [];
    var Runway = [];
    var PushBackDir = [];
    var StartOrNot = [];
    var RightLeft = [];


    var VoiceNames = [];




        GCall1[1] = "Request Departure Information";
        GCall1[2] = "Request PushBack Permission";
        GCall1[3] = "Request StartUp Clearance";
        GCall1[4] = "Request Permission to Taxy";
        GCall1[5] = "Request Departure Instructions";
        GCall1[6] = "Request Landing Instructions";
        GCall1[7] = "Pass Departure Message";
        GCall1[8] = "Make Pre Flt SELCAL Check";
        GCall1[9] = "Carry Out Signal Check";

        GCall2[1] = "Make Position Report";
        GCall2[2] = "Make Air Report";
        GCall2[3] = "SELCAL Appears";
        GCall2[4] = "Request SELCAL Check";

        GCall3[1] = "Ask for True Bearing";
        GCall3[2] = "Make a Test Tansmission";
        GCall3[3] = "Carry Out Maintenance Check";
        GCall3[4] = "Carry Out Tuning Check";
        GCall3[5] = "Ask for True Bearing";
        GCall3[6] = "Ask for Magnetic Homing";
        GCall3[7] = "Report NDB Coding Defective";

        GCall4[1] = "FIR Rx Fail Make Position Report";
        GCall4[2] = "FIR Comm Fail Make Position Report";
        GCall4[3] = "Rx Fail Make Position Report";
        GCall4[4] = "Comm Fail Make Position Report";
        GCall4[5] = "Repeat FIR Pos Report Words Twice";
        GCall4[6] = "Make FIR Report";

        GCall5[1] = "External Distress Message Heard, Impose Silence, Later Revoke Imposition of Silence";
        GCall5[2] = "Transmit Mayday, then When all Normal Cancel Mayday";
        GCall5[3] = "Transmit Distress, then When all Normal Cancel Distress";
        GCall5[4] = "Relay Distress ";
        GCall5[5] = "Acknowledge Extrnal MayDay Message For Re-Transmission By You";

        GCall6[1] = "Obtain Destination Weather";
        GCall6[2] = "You Hear Air Oman Calling ACC with no response, Relay its Message";
        GCall6[3] = "You missed callsign of calling aircraft";
        GCall6[4] = "Inform of Techical Problem Requesting Diversion";// generate either type
        GCall6[5] = "Request Change of Runway Due Bird Activity";
        GCall6[6] = "You Need to Avoid Weather Inform ACC";
        GCall6[7] = "Request For Change In Level Due to Turbulence";

        GCall7[1] = "Request Traffic Information";
        GCall7[2] = "Weather Below Minima, initiate Diversion";
        GCall7[3] = "Inform ATC to ignore Previous Message";
        GCall7[4] = "Pass Message to Despatch asking for Rectification of Aircraft on Landing";
        GCall7[5] = "Go Around, Due Gear Problem, Request Flyby for Inspection";
        GCall7[6] = "Pass Message to ATC Requesting Medical Assistance For Sick Passenger";

        GCall8[1] = "On Asking for start up. You hear a loud hissing noise.";
        GCall8[2] = "60 nm out of VOTV, deviated left of track by 20 nm due weather. Want to maintain parallel to W25 till VOTR. Call approp auth";
        GCall8[3] = "You are descending from FL 50 to 3500 ft. 20 nm IB VOMM you experience VOR failure  and ILS not available. Take action";
        GCall8[4] = "You are on deviated tr left of W112 as you have become non compliant to RVSM due  transponder failure, could not obtain clearance from ATC at 150 nm South of DOPID. You  monitor AI 889 in contact with VECC. Arrange to return to tr by taking help from AI889";// generate either type
        GCall8[5] = "ATD 0650, Abeam BWR, That you see on your right ,, great water deluge due bursting of  Sutlej reservoir. Take action with the appropriate station for immdt action as you anticipate  great danger to men and property.";
        GCall8[6] = "A ctrl calls you. Answer the call and take imdt approp action.";
        GCall8[7] = "Time is 01:00:30, one VT-UIO req you for time check";
        GCall8[8] = "Ask for visibility, cancel IFR chg to VFR, Vis 3.5 km,  ask spl vfr and say ac certified and  pilot IR rated";
        GCall8[9] = "You are taxiing out for departure and experiencing TCAS failure. Call authority and  advise intentions. Seek further instructions.  [Call twr,inform them,ask for return to apron and taxi instrs]  If not told go to next q,then chg to dispatch and info them to send tech team to stand allotted. ";

        GCall9[1] = "On approaching runway, ATC clears you for take off. As you start rolling for t/o that rwy  incursion takes place by a vehicle. Take radio action and express consequences had you rolled on.";
        GCall9[2] = "At 70 DME to VOMM, you contact ATC to report passing FL 230 for FL 90 that RCF takes  place. Your revised ETA is 03:40, EAT given is 03:55";
        GCall9[3] = "You are airborne from gwl passing 3500 feet when flight crew informed you that fdtl will expire mid-flight give appropriate call and take suggestion given by ATC";
        GCall9[4] = "Communication is normal with ATC and you are still on deviated track . As you enter CTA  you start experiencing severe turbulence, ATC channel is heavily occupied";// generate either type
        GCall9[5] = "You are holding over VEGY FL 70 waiting for Runway to get cleared of a disabled aircraft that you are left with 7 minutes of fuel exhaustion for hold at destination.";
        GCall9[6] = "On finals you experience microburst";
        GCall9[7] = "You are approaching Runway holding position you see landing traffic boeing on short final  ,ATC permits you to line up after the traffic, acknowledge the clearance";
        GCall8[8] = "At 70 nm to VOPB, you are ready to descend from F270";
        GCall8[9] = "You experience rapid cabin depressurization and unable to take ATC clearance. Take  action. ";

        //********************Flt Levels*********************
        FltLev[0] = "2 9 0";
        FltLev[1] = "2 9 0";
        FltLev[2] = "3 1 0";
        FltLev[3] = "3 1 0";
        FltLev[4] = "3 2 0";
        FltLev[5] = "3 3 0";
        FltLev[6] = "3 4 0";
        FltLev[7] = "3 5 0";
        FltLev[8] = "3 6 0";
        FltLev[9] = "3 7 0";
        FltLev[10] = "3 8 0";
        FltLev[11] = "3 9 0";
        FltLev[12] = "4 0 0";
        FltLev[13] = "4 1 0";
        FltLev[14] = "4 1 0";

        var FltLevNonRVSM=[];
        FltLevNonRVSM[0] = "2 2 0";
        FltLevNonRVSM[1] = "2 3 0";
        FltLevNonRVSM[2] = "2 4 0";
        FltLevNonRVSM[3] = "2 5 0";
        FltLevNonRVSM[4] = "2 6 0";
        FltLevNonRVSM[5] = "2 7 0";
        FltLevNonRVSM[6] = "2 8 0";

        //********************Distance**********************
        Dist[1] = "5 Miles";
        Dist[2] = "10 Miles";
        Dist[3] = "15 Miles";
        Dist[4] = "20 Miles";
        Dist[5] = "25 Miles";
        Dist[6] = "30 Miles";
        Dist[7] = "35 Miles";
        Dist[8] = "40 Miles";
        Dist[9] = "45 Miles";
        Dist[10] = "50 Miles";

        //*******************CallSign*************************
        CallSign[1] = "I Fly 2 3 1";
        CallSign[2] = "I Fly 1 2 3";
        CallSign[3] = "I Fly 2 4 0";
        CallSign[4] = "I Fly 4 3 2";
        CallSign[5] = "I Fly 4 4 0";
        CallSign[6] = "Go Air 4 1 2";
        CallSign[7] = "Go Air 8 0 1";
        CallSign[8] = "Go Air 7 4 9";
        CallSign[9] = "Go Air 5 6 4";
        CallSign[10] = "Go Air 9 5 6";
        CallSign[11] = "Air Asia 7 1 6";
        CallSign[12] = "Air Asia 2 3 5";
        CallSign[13] = "Air Asia 2 3 2";
        CallSign[14] = "Air Asia 4 2 5";
        CallSign[15] = "Air Asia 3 4 5";
        CallSign[16] = "Speed Bird 5 6 7";
        CallSign[17] = "Speed Bird 6 5 3";
        CallSign[18] = "Speed Bird 4 5 6";
        CallSign[19] = "Speed Bird 8 7 6";
        CallSign[20] = "Speed Bird 2 3 8";
        CallSign[21] = "VT-QBD";
        CallSign[22] = "VT-KDF";
        CallSign[23] = "VT-VVB";
        CallSign[24] = "VT-VWS";
        CallSign[25] = "VT-FDE";
        CallSign[26] = "VT-HTY";
        CallSign[27] = "VT-KBD";
        CallSign[28] = "VT-LJK";
        CallSign[29] = "VT-RWD";
        CallSign[30] = "VT-XCW";

        //*************SELCAL CODE*******************
        SCCode[1] = "ABCD";
        SCCode[2] = "QSED";
        SCCode[3] = "AFRT";
        SCCode[4] = "SECD";
        SCCode[5] = "KJHD";
        SCCode[6] = "BNHY";
        SCCode[7] = "LKYT";
        SCCode[8] = "SETT";
        SCCode[9] = "BHNJ";
        SCCode[10] = "POUT";
        SCCode[11] = "CFDG";
        SCCode[12] = "WFGJ";
        SCCode[13] = "MVDE";
        SCCode[14] = "APIY";
        SCCode[15] = "QWED";
        SCCode[16] = "DSDR";
        SCCode[17] = "ATRW";
        SCCode[18] = "SFHF";
        SCCode[19] = "DWFW";
        SCCode[20] = "SWKG";

        //*********************SELCAL PRI FREQ****************
        SCPFreq[1] = "8948";
        SCPFreq[2] = "8891";
        SCPFreq[3] = "8909";
        SCPFreq[4] = "8861";
        SCPFreq[5] = "8906";
        SCPFreq[6] = "8428";
        SCPFreq[7] = "8286";
        SCPFreq[8] = "8754";
        SCPFreq[9] = "8115";
        SCPFreq[10] = "8404";
        //******************SELCAL SEC FREQ***************
        SCSFreq[1] = "5580";
        SCSFreq[2] = "5601";
        SCSFreq[3] = "6655";
        SCSFreq[4] = "6583";
        SCSFreq[5] = "5484";
        SCSFreq[6] = "5326";
        SCSFreq[7] = "7406";
        SCSFreq[8] = "6224";
        SCSFreq[9] = "6141";
        SCSFreq[10] = "5785";
        //******************Desptach FREQ***************
        DesFreq[1] = "126.2";
        DesFreq[2] = "126.4";
        DesFreq[3] = "126.6";
        DesFreq[4] = "126.8";
        DesFreq[5] = "127.0";
        DesFreq[6] = "126.2";
        DesFreq[7] = "126.4";
        DesFreq[8] = "126.6";
        DesFreq[9] = "126.8";
        DesFreq[10] = "127.0";
        //*******************Traffic TrafficCS*************************
        TrafficCS[1] = "Air India 2 3 1";
        TrafficCS[2] = "Air India 3 8 2";
        TrafficCS[3] = "Air India 9 5 0";
        TrafficCS[4] = "Air India 6 4 7";
        TrafficCS[5] = "Air India 5 8 9";
        TrafficCS[6] = "Victor Tango Hotel Tango Yankee";
        TrafficCS[7] = "Victor Tango Kilo Bravo Delta";
        TrafficCS[8] = "Victor Tango Qubec Mike November";
        TrafficCS[9] = "Victor Tango Papa Zulu Foxtrot";
        TrafficCS[10] = "Victor Tango Lima Charlie Romeo";

        //*****************Dir Card*******************************
        DirCard[1] = "North";
        DirCard[2] = "North East";
        DirCard[3] = "North West";
        DirCard[4] = "East";
        DirCard[5] = "South";
        DirCard[6] = "South East";
        DirCard[7] = "South West";
        DirCard[8] = "West";

        //*****************Time*********************************
        TimeStr[1] = "0 8 0 0";
        TimeStr[2] = "0 8 1 0";
        TimeStr[3] = "0 8 4 0";
        TimeStr[4] = "0 8 5 0";
        TimeStr[5] = "0 9 1 5";
        TimeStr[6] = "0 9 3 0";
        TimeStr[7] = "0 9 4 5";
        TimeStr[8] = "1 0 2 0";
        TimeStr[9] = "1 0 3 0";
        TimeStr[10] = "1 0 5 0";
        TimeStr[11] = "1 1 2 5";
        TimeStr[12] = "1 3 0 0";
        TimeStr[13] = "1 3 2 5";
        TimeStr[14] = "1 2 0 0";
        TimeStr[15] = "1 1 2 0";
        TimeStr[16] = "1 6 0 0";
        TimeStr[17] = "1 4 5 0";
        TimeStr[18] = "1 3 0 0";
        TimeStr[19] = "1 3 4 5";
        TimeStr[20] = "1 7 3 5";
        TimeStr[21] = "1 0 4 5";
        TimeStr[22] = "0 7 0 0";
        TimeStr[23] = "0 7 1 0";
        TimeStr[24] = "0 8 1 5";
        TimeStr[25] = "0 8 4 5";

        //***************Course*********************
        Course[1] = "0 1 0";
        Course[2] = "0 2 0";
        Course[3] = "0 3 0";
        Course[4] = "0 4 0";
        Course[5] = "0 5 0";
        Course[6] = "0 6 0";
        Course[7] = "0 7 0";
        Course[8] = "0 8 0";
        Course[9] = "0 9 0";
        Course[10] = "1 0 0";
        Course[11] = "1 1 0";
        Course[12] = "1 2 0";
        Course[13] = "1 3 0";
        Course[14] = "1 4 0";
        Course[15] = "1 5 0";
        Course[16] = "1 6 0";
        Course[17] = "1 7 0";
        Course[18] = "1 8 0";
        Course[19] = "1 9 0";
        Course[20] = "2 0 0";
        Course[21] = "2 1 0";
        Course[22] = "2 2 0";
        Course[23] = "2 3 0";
        Course[24] = "2 4 0";
        Course[25] = "2 5 0";
        Course[26] = "2 6 0";
        Course[27] = "2 7 0";
        Course[28] = "2 8 0";
        Course[29] = "2 9 0";
        Course[30] = "3 0 0";
        Course[31] = "3 1 0";
        Course[32] = "3 2 0";
        Course[33] = "3 3 0";
        Course[34] = "3 4 0";
        Course[35] = "3 5 0";
        Course[36] = "3 6 0";

        //************************Emergency*****************************
        Emergency[1] = "Engine is on Fire";
        Emergency[2] = "Both Engines Fail";
        Emergency[3] = "Aircraft on Fire";
        Emergency[4] = "Smoke From Port Engine";
        Emergency[5] = "Starboard Engine Failure";
        Emergency[6] = "Hydraulic Failure";
        Emergency[7] = "Electrical Failure";
        Emergency[8] = "One Passenger has an Heart Attack";
        Emergency[9] = "One Passenger is UnConcious";
        Emergency[10] = "One Engine Producing Less Power";
        Emergency[11] = "Inertial Navigation Failure";
        Emergency[12] = "One Helicopter Noticed Crashing";
        Emergency[13] = "One Aircraft seen on Fire and Crashing";
        Emergency[14] = "Engine Overheated";
        Emergency[15] = "Cabin Completely Depressurised";

        //**************Intent***************************
        Intent[1] = "You Plan to Return to Departure Airfield For Landing";
        Intent[2] = "You Plan to Continue as Per Flt Plan";
        Intent[3] = "You Plan to Make an Emergency Landing";
        Intent[4] = "You Will Probably Have to Crash Land";
        Intent[5] = "You Plan to  Divert";

        //***************Temp**************************
/*         Temp[1] = "minus 40 ";
        Temp[2] = "minus 35";
        Temp[3] = "minus 30";
        Temp[4] = "minus 25";
        Temp[5] = "minus 20";
        Temp[6] = "minus 15";
        Temp[7] = "minus 10";
        Temp[8] = "minus 05"; */
        Temp[1] = "0";
        Temp[2] = "05";
        Temp[3] = "10";
        Temp[4] = "15";
        Temp[5] = "20";
        Temp[6] = "25";
        Temp[7] = "30";
        Temp[8] = "35";
        Temp[9] = "40";
        Temp[10] = "45";

        //******************Dew Point Temp*******************
/*         DPTemp[1] = "minus 37";
        DPTemp[2] = "minus 33";
        DPTemp[3] = "minus 25";
        DPTemp[4] = "minus 23";
        DPTemp[5] = "minus 18";
        DPTemp[6] = "minus 12";
        DPTemp[7] = "minus 11";
        DPTemp[8] = "minus 02"; */
        DPTemp[1] = "0";
        DPTemp[2] = "02";
        DPTemp[3] = "07";
        DPTemp[4] = "11";
        DPTemp[5] = "15";
        DPTemp[6] = "19";
        DPTemp[7] = "14";
        DPTemp[8] = "28";
        DPTemp[9] = "33";
        DPTemp[10] = "38";

        //************************WindDir********************
        WindDir[1] = "010";
        WindDir[2] = "020";
        WindDir[3] = "030";
        WindDir[4] = "040";
        WindDir[5] = "050";
        WindDir[6] = "060";
        WindDir[7] = "070";
        WindDir[8] = "080";
        WindDir[9] = "090";
        WindDir[10] = "100";
        WindDir[11] = "110";
        WindDir[12] = "120";
        WindDir[13] = "130";
        WindDir[14] = "140";
        WindDir[15] = "150";
        WindDir[16] = "160";
        WindDir[17] = "170";
        WindDir[18] = "180";
        WindDir[19] = "190";
        WindDir[20] = "200";
        WindDir[21] = "210";
        WindDir[22] = "220";
        WindDir[23] = "230";
        WindDir[24] = "240";
        WindDir[25] = "250";
        WindDir[26] = "260";
        WindDir[27] = "270";
        WindDir[28] = "280";
        WindDir[29] = "290";
        WindDir[30] = "300";
        WindDir[31] = "310";
        WindDir[32] = "320";
        WindDir[33] = "330";
        WindDir[34] = "340";
        WindDir[35] = "350";
        WindDir[36] = "360";

        //**********************WindSpd************************
        WindSpd[1] = "5 knots";
        WindSpd[2] = "6 knots";
        WindSpd[3] = "7 knots";
        WindSpd[4] = "8 knots";
        WindSpd[5] = "9 knots";
        WindSpd[6] = "10 knots";
        WindSpd[7] = "11 knots";
        WindSpd[8] = "12 knots";
        WindSpd[9] = "13 knots";
        WindSpd[10] = "14 knots";
        WindGustSpd[1] = "15 knots";
        WindGustSpd[2] = "16 knots";
        WindGustSpd[3] = "17 knots";
        WindGustSpd[4] = "18 knots";
        WindGustSpd[5] = "19 knots";
        WindGustSpd[6] = "20 knots";
        WindGustSpd[7] = "21 knots";
        WindGustSpd[8] = "22 knots";
        WindGustSpd[9] = "23 knots";
        WindGustSpd[10] = "24 knots";
        //**********************QNH******************************
        QNH[1] = "1001";
        QNH[2] = "1002";
        QNH[3] = "1003";
        QNH[4] = "1004";
        QNH[5] = "1005";
        QNH[6] = "1006";
        QNH[7] = "1007";
        QNH[8] = "1008";
        QNH[9] = "1009";
        QNH[10] = "1010";
        QNH[11] = "1011";
        QNH[12] = "1012";
        QNH[13] = "1013";
        QNH[14] = "1014";
        QNH[15] = "1015";

        //*******************Visibility*************************
        Vis[1] = "500 meters";
        Vis[2] = "1500 meters";
        Vis[3] = "1800 meters";
        Vis[4] = "2000 meters";
        Vis[5] = "2500 meters";
        Vis[6] = "3000 meters";
        Vis[7] = "3500 meters";
        Vis[8] = "4000 meters";
        Vis[9] = "4500 meters";
        Vis[10] = "5 Kilo Meters";

        //******************Trend***********************
        WxTrend[1] = "NO Sig";
        WxTrend[2] = "Rapid Improvment Expected";
        
        WxQualifier[1] = "Shallow";
        WxQualifier[2] = "Patches";
        WxQualifier[3] = "Drifting";
        WxQualifier[4] = "Blowing";
        
        
        WxPrecipitation[3] = "Snow";
        WxPrecipitation[4] = "Ice";
        
/*         WxObscuration[1] = "Mist";
        WxObscuration[2] = "Fog"; */
        WxObscuration[1] = "Smoke";
        WxObscuration[2] = "Dust";
        WxObscuration[3] = "Drizzle";
        WxObscuration[4] = "Rain";
        
        WxDistribution[1] = "Isolated";
        WxDistribution[2] = "Scattered";
        WxDistribution[3] = "Fairly Widespread";
        WxDistribution[4] = "Widespread";
        
        WxSkyClouds[1] = "Few at";
        WxSkyClouds[2] = "Scattered at";
        WxSkyClouds[3] = "Broken at";
        WxSkyClouds[4] = "Overcast at";
        
        WxCloudHeight[1] = "0 6 0";
        WxCloudHeight[2] = "0 7 0";
        WxCloudHeight[3] = "0 8 0";
        WxCloudHeight[4] = "0 9 0";

        //**********************Fixed Mixed Calls********************
        WxLdgInst[1] = "Winds 100/15 kts, QNH 1004 Temp 12 deg C Dew Point 10 deg C Visibility 1500m Trend No Sig Runway in use 27";

        //**********************Agency**************************
        Agency[1] = "Tower";
        Agency[2] = "Homer";
        Agency[3] = "Approach";
        Agency[4] = "Control";
        Agency[5] = "Radar";

        //**********************Bearing Type******************
        BearingType[1] = "QTE";
        BearingType[2] = "QDM";
        BearingType[3] = "QUJ";
        BearingType[4] = "QDR";

        //***************To From At*************************
        ToFromAt[1] = "To";
        ToFromAt[2] = "From";
        ToFromAt[3] = "At";

        AircraftType[1] = "B737";
        AircraftType[2] = "B777";
        AircraftType[3] = "B787";
        AircraftType[4] = "A320";
        AircraftType[5] = "A321";
        AircraftType[6] = "A330";
        AircraftType[1] = "B737";

        TaxiLinks[1] = "Alpha";
        TaxiLinks[2] = "Charlie Six";
        TaxiLinks[3] = "Lima Two";
        TaxiLinks[4] = "Bravo Lima";
        TaxiLinks[5] = "Charlie Whisky";
        TaxiLinks[6] = "Delta Four";
        TaxiLinks[7] = "Link November";
        TaxiLinks[8] = "Kilo Mike";
        TaxiLinks[9] = "Zulu One";
        TaxiLinks[10] = "Foxtrot Two";

        VoiceNames[1] = "Microsoft Ravi";
        VoiceNames[2] = "Microsoft Zira";
        VoiceNames[3] = "Microsoft David";
        VoiceNames[4] = "Microsoft Heera";
        VoiceNames[5] = "Microsoft Mark";
        VoiceNames[6] = "Microsoft George";

        //Additional Flight Info on Form
        TypeOfFlight[1] = "S";
        TypeOfFlight[2] = "N";
        TypeOfFlight[3] = "G";
        TypeOfFlight[4] = "M";
        TypeOfFlight[5] = "X";

        //Flight Rules
        FlightRules[1] = "VFR";
        FlightRules[2] = "IFR";

        //Wake Turbulence
        WakeTurbulence[1] = "L";
        WakeTurbulence[2] = "M";
        WakeTurbulence[3] = "H";

        //Aircraft Equipment
        Equipment[1] = "H/L/O/Y/W/S";
        Equipment[2] = "G/I/Y/S";
        Equipment[3] = "Y/W/S";
        Equipment[4] = "H/L/O/Y/S";
        Equipment[5] = "D/F/Y/S";
        Equipment[6] = "S";

        var LowerLevels = [];
        var LowerSpeeds = [];
        var Sqawk = [];
        var LowerAltitude = [];
        var TransitionLevel = [];
        var Information = [];
        var FrequencyChange = [];

        LowerLevels[1] = "Flight Level 1 1 0";
        LowerLevels[2] = "Flight Level 1 2 0";
        LowerLevels[3] = "Flight Level 1 3 0";
        LowerLevels[4] = "Flight Level 1 4 0";
        LowerLevels[5] = "Flight Level 1 5 0";

        LowerSpeeds[1] = "2 0 0 Knots";
        LowerSpeeds[2] = "2 1 0 Knots";
        LowerSpeeds[3] = "2 2 0 Knots";
        LowerSpeeds[4] = "2 3 0 Knots";
        LowerSpeeds[5] = "2 4 0 Knots";

        Sqawk[1] = "3241";
        Sqawk[2] = "6532";
        Sqawk[3] = "5216";
        Sqawk[4] = "4130";
        Sqawk[5] = "4565";
        Sqawk[6] = "2145";
        Sqawk[7] = "2341";
        Sqawk[8] = "3232";
        Sqawk[9] = "5434";
        Sqawk[10] = "5623";
        Sqawk[11] = "3265";
        Sqawk[12] = "2134";
        Sqawk[13] = "3123";
        Sqawk[14] = "3456";
        Sqawk[15] = "4532";
        Sqawk[16] = "6521";
        Sqawk[17] = "6232";
        Sqawk[18] = "5424";
        Sqawk[19] = "3632";
        Sqawk[20] = "2542";

        LowerAltitude[1] = "5000 feet";
        LowerAltitude[2] = "4500 feet";
        LowerAltitude[3] = "4000 feet";
        LowerAltitude[4] = "3500 feet";
        LowerAltitude[5] = "3000 feet";

        TransitionLevel[1] = "Flight Level 9 0";
        TransitionLevel[2] = "Flight Level 8 5";
        TransitionLevel[3] = "Flight Level 8 0";
        TransitionLevel[4] = "Flight Level 7 5";
        TransitionLevel[5] = "Flight Level 7 0";

        Information[1] = "Quebec";
        Information[2] = "Kilo";
        Information[3] = "Mike";
        Information[4] = "Oscar";
        Information[5] = "Foxtrot";

        FrequencyChange[1] = "One Two Six Decimal Two";
        FrequencyChange[2] = "One One Eight Decimal One";
        FrequencyChange[3] = "One Two Seven Decimal Niner";
        FrequencyChange[4] = "One Three One Decimal Three";
        FrequencyChange[5] = "One Two Two Decimal Three";

        PushBackDir[1] = "North";
        PushBackDir[2] = "North East";
        PushBackDir[3] = "East";
        PushBackDir[4] = "South East";
        PushBackDir[5] = "South";
        PushBackDir[6] = "South West";
        PushBackDir[7] = "West";
        PushBackDir[8] = "North West";

        StartOrNot[1] = "After Push Back is Complete You are Cleared to Start";
        StartOrNot[2] = "And Cleared to Start";
        StartOrNot[3] = "And Stand By to Start";


        RightLeft[1] = "Right";
        RightLeft[2] = "Left";


        Runway[1] = "0 4";
        Runway[2] = "2 2";
        Runway[3] = "1 3";
        Runway[4] = "3 1";

        Runway[5] = "0 5";
        Runway[6] = "2 3";
        Runway[7] = "1 3";
        Runway[8] = "3 1";       

        Runway[9] = "0 5";
        Runway[10] = "2 3";
        Runway[11] = "1 5";
        Runway[12] = "3 3"; 

        Runway[13] = "0 7";
        Runway[14] = "2 5";
        Runway[15] = "1 5";
        Runway[16] = "3 3"; 

        var RunwayHdg=[];

        RunwayHdg[1] = "040";
        RunwayHdg[2] = "220";
        RunwayHdg[3] = "130";
        RunwayHdg[4] = "310";

        RunwayHdg[5] = "050";
        RunwayHdg[6] = "230";
        RunwayHdg[7] = "130";
        RunwayHdg[8] = "310";       

        RunwayHdg[9] = "050";
        RunwayHdg[10] = "230";
        RunwayHdg[11] = "150";
        RunwayHdg[12] = "330"; 

        RunwayHdg[13] = "070";
        RunwayHdg[14] = "250";
        RunwayHdg[15] = "150";
        RunwayHdg[16] = "330"; 

        var Apron=[];
        Apron[1] = "Apron 2";
        Apron[2] = "Apron 1";
        Apron[3] = "Apron 2";
        Apron[4] = "Apron 1";
        Apron[5] = "Apron 2";
        Apron[6] = "Apron 1";
        Apron[7] = "Apron 2";
        Apron[8] = "Apron 1";
        Apron[9] = "Apron 2";
        Apron[10] = "Apron 1";
        Apron[11] = "Apron 2";
        Apron[12] = "Apron 1";
        Apron[13] = "Apron 2";
        Apron[14] = "Apron 1";
        Apron[15] = "Apron 2";
        Apron[16] = "Apron 1";
        Apron[17] = "Apron 2";
        Apron[18] = "Apron 1";
        Apron[19] = "Apron 2";
        Apron[20] = "Apron 1";
        Apron[21] = "Apron 2";
        Apron[22] = "Apron 1";
        Apron[23] = "Apron 2";
        Apron[24] = "Apron 1";
        Apron[25] = "Apron 2";
        Apron[26] = "Apron 1";
        Apron[27] = "Apron 2";
        Apron[28] = "Apron 1";
        Apron[29] = "Apron 2";
        Apron[30] = "Apron 1";
        Apron[31] = "Apron 2";
        Apron[32] = "Apron 1";

        var Departure=[];
        Departure[1] = "Jobtel 1 Charlie";
        Departure[2] = "Batrol 2 Kilo";
        Departure[3] = "Yumbox 3 Delta";
        Departure[4] = "Jabtop 1 Golf";
        Departure[5] = "Cutman 2 Alpha";
        Departure[6] = "Santar 3 Echo";
        Departure[7] = "Golnot 1 Bravo";
        Departure[8] = "Palred 2 Hotel";
        
        Departure[9] = "Teljob 2 Charlie";
        Departure[10] = "Rolbat 3 Kilo";
        Departure[11] = "Boxyum 5 Delta";
        Departure[12] = "Topjab 2 Golf";
        Departure[13] = "Mancut 4 Alpha";
        Departure[14] = "Tarsan 1 Echo";
        Departure[15] = "Notgol 1 Bravo";
        Departure[16] = "Redpal 3 Hotel";
        
        Departure[17] = "Poptip 1 Charlie";
        Departure[18] = "Badfol 2 Kilo";
        Departure[19] = "Wetbox 3 Delta";
        Departure[20] = "Sadtop 1 Golf";
        Departure[21] = "Butcan 2 Alpha";
        Departure[22] = "Sanbar 2 Echo";
        Departure[23] = "Gotnom 1 Bravo";
        Departure[24] = "Palboy 2 Hotel";
        
        Departure[25] = "Mobtal 1 Charlie";
        Departure[26] = "Ratbol 2 Kilo";
        Departure[27] = "Yumkol 2 Delta";
        Departure[28] = "Dadcot 4 Golf";
        Departure[29] = "Putcan 2 Alpha";
        Departure[30] = "Wantap 1 Echo";
        Departure[31] = "Folnat 2 Bravo";
        Departure[32] = "Walrat 1 Hotel";
               

        var TaxyClearance=[];
/*         TaxyClearance[1] = "Apron 2, Juliet, Bravo, Alpha, Holding Point Alpha, Runway Zero Four";
        TaxyClearance[2] = "Apron 1, Lima, November, Papa, Delta, Alpha, Holding Point Alpha, Runway Zero Four";

        TaxyClearance[3] = "Apron 2, Kilo, Bravo, Alpha, Holding Point Alpha, Runway Two Two";
        TaxyClearance[4] = "Apron 1, Lima, November, Papa, Delta, Alpha, Holding Point Alpha, Runway Two Two";

        TaxyClearance[5] = "Apron 2, Kilo, Bravo, Cross Runway zero four two two, Bravo, Holding Point Bravo, Runway one three";
        TaxyClearance[6] = "Apron 1, Lima, November, Papa, Delta, Alpha, Bravo, Cross Runway zero four two two, Bravo, Holding Point Bravo, Runway one three";

        TaxyClearance[7] = "Apron 2, Kilo, Bravo, Holding Point Bravo, Runway Three One";
        TaxyClearance[8] = "Apron 1, Mike, Papa, Bravo, Holding Point Bravo, Runway Three One";


        TaxyClearance[9] = "Apron 2, Alpha, Papa, Cross Runway Three One, Papa, Holding Point Papa Seven, Runway Zero Five";
        TaxyClearance[10] = "Apron 1, Delta One, Delta, Papa, Cross Runway Three One, Papa, Holding Point Papa Seven, Runway Zero Five";

        TaxyClearance[11] = "Apron 2, Charlie, Delta, Papa, Holding Point Papa One, Runway Two Three";
        TaxyClearance[12] = "Apron 1, Delta One, Delta, Papa, Holding Point Papa One, Runway Two Three";

        TaxyClearance[13] = "Apron 2, Alpha, Papa, Delta, Cross Runway Two Three, Delta, Holding Point Delta Six, Runway one three";
        TaxyClearance[14] = "Apron 1, Delta One, Delta, Cross Runway Two three, Delta, Holding Point Delta Six, Runway one three";

        TaxyClearance[15] = "Apron 2, Alpha, Papa, Delta, Delta One, Holding Point Delta One, Runway Three One";
        TaxyClearance[16] = "Apron 1, Delta One, Holding Point Delta One, Runway Three One";
        

        TaxyClearance[17] = "Apron 2, Charlie, Cross Runway Three Three, Charlie, Holding Point Charlie, Runway Zero Five";
        TaxyClearance[18] = "Apron 1, Hotel, Bravo, Charlie, Cross Runway Three Three, Charlie, Holding Point Charlie, Runway Zero Five";

        TaxyClearance[19] = "Apron 2, Hotel, Bravo, Charlie, Holding Point Charlie, Runway Two Three";
        TaxyClearance[20] = "Apron 1, Charlie, Holding Point Charlie, Runway Two Three";

        TaxyClearance[21] = "Apron 2, Hotel, Bravo, Holding Point Bravo, Runway one five";
        TaxyClearance[22] = "Apron 1, Charlie, Bravo, Holding Point Bravo, Runway one five";

        TaxyClearance[23] = "Apron 2, Delta, Cross Runway Two Three, Delta, Holding Point Delta, Runway Three Three";
        TaxyClearance[24] = "Apron 1, Charlie, Delta, Cross Runway Two Three, Delta, Holding Point Delta, Runway Three Three";


        TaxyClearance[25] = "Apron 2, Golf, Zulu, Hotel, Kilo, Holding Point Juliet, Runway Zero Seven";
        TaxyClearance[26] = "Apron 1, Echo, Golf One, Lima, Romeo, Zulu, Hotel, Kilo, Holding Point Juliet, Runway Zero Seven";

        TaxyClearance[27] = "Apron 2, Kilo, Delta, Zulu, Charlie, Holding Point Charlie, Runway Two Five";
        TaxyClearance[28] = "Apron 1, Echo, Golf One, Lima, Romeo, Zulu, Charlie, Holding Point Charlie, Runway Two Five";

        TaxyClearance[29] = "Apron 2, Delta, Zulu, Romeo, Holding Point Quebec, Runway one five";
        TaxyClearance[30] = "Apron 1, Echo, Zulu, Romeo, Holding Point Quebec, Runway one five";

        TaxyClearance[31] = "Apron 2, Kilo, Delta, Zulu, Romeo, Kilo, Holding Point Kilo, Runway Three Three";
        TaxyClearance[32] = "Apron 1, Echo, Golf One, Lima, Romeo, Kilo, Holding Point Kilo, Runway Three Three";
 */

        TaxyClearance[1] = "Apron 2, Juliet, Bravo, Alpha, Holding Point Alpha, Runway 0 4";
        TaxyClearance[2] = "Apron 1, Lima, November, Papa, Delta, Alpha, Holding Point Alpha, Runway 0 4";

        TaxyClearance[3] = "Apron 2, Kilo, Bravo, Alpha, Holding Point Alpha, Runway 2 2";
        TaxyClearance[4] = "Apron 1, Lima, November, Papa, Delta, Alpha, Holding Point Alpha, Runway 2 2";

        TaxyClearance[5] = "Apron 2, Kilo, Bravo, Cross Runway 0 4, Bravo, Holding Point Bravo, Runway 1 3";
        TaxyClearance[6] = "Apron 1, Lima, November, Papa, Delta, Alpha, Bravo, Cross Runway 0 4, Bravo, Holding Point Bravo, Runway 1 3";

        TaxyClearance[7] = "Apron 2, Kilo, Bravo, Holding Point Bravo, Runway 3 1";
        TaxyClearance[8] = "Apron 1, Mike, Papa, Bravo, Holding Point Bravo, Runway 3 1";


        TaxyClearance[9] = "Apron 2, Alpha, Papa, Cross Runway 3 1, Papa, Holding Point Papa 7, Runway 0 5";
        TaxyClearance[10] = "Apron 1, Delta 1, Delta, Papa, Cross Runway 3 1, Papa, Holding Point Papa 7, Runway 0 5";

        TaxyClearance[11] = "Apron 2, Charlie, Delta, Papa, Holding Point Papa 1, Runway 2 3";
        TaxyClearance[12] = "Apron 1, Delta 1, Delta, Papa, Holding Point Papa 1, Runway 2 3";

        TaxyClearance[13] = "Apron 2, Alpha, Papa, Delta, Cross Runway 2 3, Delta, Holding Point Delta Six, Runway 1 3";
        TaxyClearance[14] = "Apron 1, Delta 1, Delta, Cross Runway 2 3, Delta, Holding Point Delta Six, Runway 1 3";

        TaxyClearance[15] = "Apron 2, Alpha, Papa, Delta, Delta 1, Holding Point Delta 1, Runway 3 1";
        TaxyClearance[16] = "Apron 1, Delta 1, Holding Point Delta 1, Runway 3 1";
        

        TaxyClearance[17] = "Apron 2, Charlie, Cross Runway 3 3, Charlie, Holding Point Charlie, Runway 0 5";
        TaxyClearance[18] = "Apron 1, Hotel, Bravo, Charlie, Cross Runway 3 3, Charlie, Holding Point Charlie, Runway 0 5";

        TaxyClearance[19] = "Apron 2, Hotel, Bravo, Charlie, Holding Point Charlie, Runway 2 3";
        TaxyClearance[20] = "Apron 1, Charlie, Holding Point Charlie, Runway 2 3";

        TaxyClearance[21] = "Apron 2, Hotel, Bravo, Holding Point Bravo, Runway 1 5";
        TaxyClearance[22] = "Apron 1, Charlie, Bravo, Holding Point Bravo, Runway 1 5";

        TaxyClearance[23] = "Apron 2, Delta, Cross Runway 2 3, Delta, Holding Point Delta, Runway 3 3";
        TaxyClearance[24] = "Apron 1, Charlie, Delta, Cross Runway 2 3, Delta, Holding Point Delta, Runway 3 3";


        TaxyClearance[25] = "Apron 2, Golf, Zulu, Hotel, Kilo, Holding Point Juliet, Runway 0 7";
        TaxyClearance[26] = "Apron 1, Echo, Golf 1, Lima, Romeo, Zulu, Hotel, Kilo, Holding Point Juliet, Runway 0 7";

        TaxyClearance[27] = "Apron 2, Kilo, Delta, Zulu, Charlie, Holding Point Charlie, Runway 2 5";
        TaxyClearance[28] = "Apron 1, Echo, Golf 1, Lima, Romeo, Zulu, Charlie, Holding Point Charlie, Runway 2 5";

        TaxyClearance[29] = "Apron 2, Delta, Zulu, Romeo, Holding Point Quebec, Runway 1 5";
        TaxyClearance[30] = "Apron 1, Echo, Zulu, Romeo, Holding Point Quebec, Runway 1 5";

        TaxyClearance[31] = "Apron 2, Kilo, Delta, Zulu, Romeo, Kilo, Holding Point Kilo, Runway 3 3";
        TaxyClearance[32] = "Apron 1, Echo, Golf 1, Lima, Romeo, Kilo, Holding Point Kilo, Runway 3 3";


        var TaxyHolding=[];
        TaxyHolding[1] = "Alpha";
        TaxyHolding[2] = "Alpha";
        TaxyHolding[3] = "Alpha";
        TaxyHolding[4] = "Alpha";
        TaxyHolding[5] = "Bravo";
        TaxyHolding[6] = "Bravo";
        TaxyHolding[7] = "Bravo";
        TaxyHolding[8] = "Bravo";

        TaxyHolding[9] = "Papa Seven";
        TaxyHolding[10] = "Papa Seven";
        TaxyHolding[11] = "Papa One";
        TaxyHolding[12] = "Papa One";
        TaxyHolding[13] = "Delta Six";
        TaxyHolding[14] = "Delta Six";
        TaxyHolding[15] = "Delta One";
        TaxyHolding[16] = "Delta One";

        TaxyHolding[17] = "Charlie";
        TaxyHolding[18] = "Charlie";
        TaxyHolding[19] = "Charlie";
        TaxyHolding[20] = "Charlie";
        TaxyHolding[21] = "Bravo";
        TaxyHolding[22] = "Bravo";
        TaxyHolding[23] = "Delta";
        TaxyHolding[24] = "Delta";

        TaxyHolding[25] = "Juliet";
        TaxyHolding[26] = "Juliet";
        TaxyHolding[27] = "Charlie";
        TaxyHolding[28] = "Charlie";
        TaxyHolding[29] = "Quebec";
        TaxyHolding[30] = "Quebec";
        TaxyHolding[31] = "Kilo";
        TaxyHolding[32] = "Kilo";

        var TaxyTraffic=[];
        TaxyTraffic[1] = " Make Contact with Airbus Three Twenty Crossing Left to Right. Follow and continue Taxy Via";
        TaxyTraffic[2] = " Make Contact with Boeing Seven Three Seven Crossing Left to Right. Follow and continue Taxy Via";
        TaxyTraffic[3] = " Make Contact with Cessna One Seven Two Crossing Right to Left. Follow and continue Taxy Via";
        TaxyTraffic[4] = " Make Contact with Piper Cub Crossing Right to Left Follow and continue Taxy Via";
        TaxyTraffic[5] = "";
        TaxyTraffic[6] = "";
        TaxyTraffic[7] = "";
        TaxyTraffic[8] = "";
        
        var LineUpBehind = [];
        LineUpBehind[1] = " Behind Cessna 1 7 2 On Short Finals";
        LineUpBehind[2] = " Behind Airbus Three Twenty On Short Finals";
        LineUpBehind[3] = " Behind Boeing 7 3 7 On Short Finals";
        LineUpBehind[4] = " Behind M D ELEVEN On Short Finals";
        LineUpBehind[5] = " Behind Embrayer two thousand On Short Finals";

        var RndMsg=[];
        RndMsg[1] = " Message from company. Stop. Message for your passenger mister John Carter. Stop. Do not take Connecting flight to dubai. Stop. Over";
        RndMsg[2] = " Message from company. Stop. Message for the Captain. Stop. Deplane at Dubai, Replacement Captain shall board at Dubai and fly the next sector. Stop. Over";
        RndMsg[3] = " Message from company. Stop. Message for Company Engineer onboard. Stop. Collect A P U spares from Dubai for the next sector. Stop. Over";
        RndMsg[4] = " Message from company. Stop. Message for your passenger Miss Tina Turner. Stop. Contact Company Commercial Staff on arrival at Dubai. Stop. Over";
        RndMsg[5] = " Message from company. Stop. Message for Company Engineer onboard. Stop. Collect spare tyres from Mumbai for the next sector. Stop. Over";

        var StopTakeOff=[];
        StopTakeOff[1] =" Dog on Runway ";
        StopTakeOff[2] =" Aicraft Landing Carrying Out Emergency Landing On Cross Runway ";
        StopTakeOff[3] =" Helicopter Crossing Extended Take Off Path ";
        StopTakeOff[4] =" Extensive Bird Activity on Take Off Path ";

        var HoldPt=[];
        HoldPt[1] = "RAD";
        HoldPt[2] = "CHI";
        HoldPt[3] = "SAM";
        HoldPt[4] = "KDL";
        HoldPt[5] = "QWT";
        HoldPt[6] = "PGJ";
        HoldPt[7] = "LPN";
        HoldPt[8] = "CXZ";
        HoldPt[9] = "MNB";
        HoldPt[10] = "YUE";

        var CabinMessage = [];
        CabinMessage[1] = " Sir, We have a problem. A passenger sitting on Row One Charlie had fainted. His wife informs me that he is a heart patient. We found a docter to check him and the doctor advises that his condition is critical and he needs urgent medical attention";
        CabinMessage[2] = " Sir, We have a problem. A passenger sitting on Row Thirty Two Delta had a fight with another sitting on Row Thirty One Alpha and has stabbed him in his left eye with a Pen. His Condition is Critical and he needs urgent medical attention";
        CabinMessage[3] = " Sir, We have a problem. The Pregnant Lady Travelling On Row Two Bravo has had a miscarriage and is bleeding very seriously and she needs urgent medical attention";
        CabinMessage[4] = " Sir, We have a problem. Due to the recent voilent turbulence, three passengers are very seriously hurt and they need urgent medical attention";
        
        var HoldTraffic=[];
        HoldTraffic[1] = " Make Contact with Airbus Three Twenty Crossing Left to Right. Then Follow and continue Taxy as cleared";
        HoldTraffic[2] = " Make Contact with Boeing Seven Three Seven Crossing Left to Right. Then Follow and continue Taxy as cleared";
        HoldTraffic[3] = " Make Contact with Cessna One Seven Two Crossing Right to Left. Then Follow and continue Taxy as cleared";
        HoldTraffic[4] = " Make Contact with Piper Cub Crossing Right to Left. Then Follow and continue Taxy as cleared";


        var rnd_DEL_CALL = [];
        rnd_DEL_CALL[1] = "Your Flight Plan has expired. Request Contact Company Despatch to File a Fresh Flight Plan";
        rnd_DEL_CALL[2] = "Standby For Delivery Clearance. All Departures Expected to be Delayed due to V V I P movement";
        rnd_DEL_CALL[3] = "Clearance Readback Correct. Standby to change over to Ground For Start. Severe Congestion at holding point";
        rnd_DEL_CALL[4] = "Check Your Bay Number again. Monitor Latest information Quebec";
        rnd_DEL_CALL[5] = "Your Flight Plan is not available with delivery. Request Contact Company Despatch to File your Flight Plan";

        var rnd_GRD_CALL = [];
        rnd_GRD_CALL[1] = "Standby For Push Back and Start. Company Taxying Behind You";
        rnd_GRD_CALL[2] = "Cleared to push back face west and Standby For Start. Expect delay 10 minutes for Start";        
        rnd_GRD_CALL[3] = "Cleared For Push Back face west, Startup at your descrition. Expect taxy behind company aircraft parked on your right";
        rnd_GRD_CALL[4] = "Standby For Push Back and Start. Severe Congestion at holding point";
        rnd_GRD_CALL[4] = "Hold at Present Position. Expect further taxy after Boeing 7 3 7 crosses you from left to right";
        
        var rnd_TWR_CALL = [];
        rnd_TWR_CALL[1] = "Call at Holding Point. Expect ten minutes delay for departure";
        rnd_TWR_CALL[2] = "Expect Line Up after Aircraft at Long Finals at ten miles";
        rnd_TWR_CALL[3] = "Line Up and Wait, One aircraft lining up ahead of your for Intersection Yankee departure";
        rnd_TWR_CALL[4] = "Cleared For Take Off Runway one Five, Winds 2 8 0 ten knots";
        rnd_TWR_CALL[5] = "After departure, Maintain Runway heading and continue climb till flight level one hundred,  Cleared For Take Off Runway three three, Winds one o'clock ten knots";


        var rnd_DEP_CALL = [];
        rnd_DEP_CALL[1] = "Turn right Heading 1 2 5, stop climb flight level 1 2 0";
        rnd_DEP_CALL[2] = "Turn right Heading 1 2 5, traffic ten o'clock, 10 miles, crossing left to right, same level";
        rnd_DEP_CALL[3] = "Continue Missed Approach Procedure, Runway 1 3, Expect vectors for  I L S Runway 1 3";
        rnd_DEP_CALL[4] = "Turn left Heading 1 2 5, continue climb flight level 1 4 0";
        rnd_DEP_CALL[5] = "Stop Climb Level 1 5 0, change over to 1 3 1 decimal 5 and monitor";

        var rnd_FIR_CALL = [];
        rnd_FIR_CALL[1] = "Severe Turbulence Reported at Flight Level 3 7 0, request alternate level requested";
        rnd_FIR_CALL[2] = "Expect Revised Routing at Point Kilo, Military Exercise in Progress west of airway Mike 3 4";
        rnd_FIR_CALL[3] = "Reset Squawk 4 3 2 0, and Ident";
        rnd_FIR_CALL[4] = "Reduce Speed to Mach Zero decimal 6 5, for spacing";
        rnd_FIR_CALL[5] = "Line Squall Reported by Preceeding Traffic, Request your intentions after Point Golf";

        var PushBackTraffic = [];
        PushBackTraffic[1] = " After Airbus Three Twenty Crossing behind.";
        PushBackTraffic[2] = " After Boeing Triple Seven Crossing behind.";
        PushBackTraffic[3] = " After M D ELEVEN Crossing behind.";
        PushBackTraffic[4] = " After Cessna 1 7 2 Crossing behind.";
        PushBackTraffic[5] = " After Lear Jet Two Thousand Crossing behind.";

        var EngFailLevel = [];
        EngFailLevel[1] = "Flight Level 2 3 0";
        EngFailLevel[2] = "Flight Level 2 2 0";
        EngFailLevel[3] = "Flight Level 2 1 0";
        EngFailLevel[4] = "Flight Level 2 0 0";
        EngFailLevel[5] = "Flight Level 1 9 0";
        
        var AltLow = [];
        AltLow[1] = 4000;
        AltLow[2] = 5000;
        AltLow[3] = 6000;
        AltLow[4] = 7000;
        AltLow[5] = 8000;

        var AltMid = [];
        AltMid[1] = 9000;
        AltMid[2] = 11000;
        AltMid[3] = 12000;
        AltMid[4] = 13000;
        AltMid[5] = 14000;

        var AltHigh = [];
        AltHigh[1] = 29000;
        AltHigh[2] = 31000;
        AltHigh[3] = 33000;
        AltHigh[4] = 35000;
        AltHigh[5] = 37000;

        var WxDist =[];
        WxDist[1] = "20 Miles";
        WxDist[2] = "25 Miles";
        WxDist[3] = "30 Miles";
        WxDist[4] = "35 Miles";

        var Readability = [];
        Readability[1] = "Five";
        Readability[2] = "five";
        Readability[3] = "Five";

var TaxiwayLetters = [];
TaxiwayLetters[1] = "Alpha";
TaxiwayLetters[2] = "Bravo";
TaxiwayLetters[3] = "Charlie";
TaxiwayLetters[4] = "Delta";
TaxiwayLetters[5] = "Echo";
TaxiwayLetters[6] = "Foxtrot";
TaxiwayLetters[7] = "Golf";
TaxiwayLetters[8] = "Hotel";
TaxiwayLetters[9] = "India";
TaxiwayLetters[10] = "Juliet";

var ClockPositions = [];
ClockPositions[1] = "12 o'clock";
ClockPositions[2] = "1 o'clock";
ClockPositions[3] = "2 o'clock";
ClockPositions[4] = "3 o'clock";
ClockPositions[5] = "4 o'clock";
ClockPositions[6] = "5 o'clock";
ClockPositions[7] = "6 o'clock";
ClockPositions[8] = "7 o'clock";
ClockPositions[9] = "8 o'clock";
ClockPositions[10] = "9 o'clock";
ClockPositions[11] = "10 o'clock";
ClockPositions[12] = "11 o'clock";

