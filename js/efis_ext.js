if (gbl_InstPanelType === 'EFIS') {

    document.addEventListener("DOMContentLoaded", function() {
      var avionics = new Avionics(Inst_Panel);
      avionics.pitch = gbl_avionics_pitch;
      avionics.roll = gbl_avionics_roll;
      avionics.heading = gbl_avionics_heading;
      avionics.altitude = gbl_avionics_altitude;
      avionics.airspeed = gbl_avionics_airspeed;
      avionics.selectedAltitude = gbl_avionics_selectedAltitude;
      avionics.verticalSpeed = gbl_avionics_verticalSpeed;
      avionics.groundSpeed = gbl_avionics_groundSpeed;
      avionics.qnh = gbl_avionics_qnh;
      avionics.speedBar = gbl_avionics_speedBar;
    })
	
}

if (gbl_InstPanelType === '6Pack') {

    document.addEventListener("DOMContentLoaded", function() {
		
	var options = {
		size : 100,				// Sets the size in pixels of the indicator (square)
		roll : 0,				// Roll angle in degrees for an attitude indicator
		pitch : 0,				// Pitch angle in degrees for an attitude indicator
		heading: 0,				// Heading angle in degrees for an heading indicator
		vario: 0,				// Variometer in 1000 feets/min for the variometer indicator
		airspeed: 0,			// Air speed in knots for an air speed indicator
		altitude: 0,			// Altitude in feets for an altimeter indicator
		pressure: 1013,			// Pressure in hPa for an altimeter indicator
		showBox : false,			// Sets if the outer squared box is visible or not (true or false)
		img_directory : '6pk_img/'	// The directory where the images are saved to
	}

	var attitude = $.flightIndicator('#attitude', 'attitude');
	var heading = $.flightIndicator('#heading', 'heading');
	var variometer = $.flightIndicator('#variometer', 'variometer');
	var airspeed = $.flightIndicator('#airspeed', 'airspeed');
	var altimeter = $.flightIndicator('#altimeter', 'altimeter');
	var turn = $.flightIndicator('#turn', 'turn_coordinator');
	
	airspeed.setAirSpeed(gbl_avionics_airspeed);				// Set speed of an airspeed indicator
	attitude.setRoll(gbl_avionics_roll);					// Set roll of an attitude indicator
	attitude.setPitch(gbl_avionics_pitch);					// Set pitch of an attitude indicator
	attitude.setOffFlag(false);				// Set visibility of Off flag of an attitude indicator
	altimeter.setAltitude(gbl_avionics_altitude);			// Set altitude of an altimeter indicator
	altimeter.setPressure(gbl_avionics_qnh, true);	// Set pressure of an altimeter indicator (inHg by default). If the second parameter is true, the units will be set to milibars.
	turn.setTurn(0);					// Set angle of turn of a turn coordinator
	turn.setSlip(0);					// Set position of slip ball of a turn coordinator. Range is between 0 and 1, 0.5 being the middle.
	heading.setHeading(gbl_avionics_heading);				// Set heading of a heading indicator
	heading.setBeaconOne(0, false)	// Set angle of the first beacon of a heading indicator and its visibility
	heading.setBeaconTwo(0, false)	// Set angle of the second beacon of a heading indicator and its visibility
	variometer.setVario(1);					// Set climb speed of a variometer indicator
	
	airspeed.resize(175);						// Set size in pixels of the indicator
	attitude.resize(175);						// Set size in pixels of the indicator
	altimeter.resize(175);						// Set size in pixels of the indicator
	turn.resize(175);						// Set size in pixels of the indicator
	heading.resize(175);						// Set size in pixels of the indicator
	variometer.resize(175);						// Set size in pixels of the indicator		
		
	//indicator.toggleBox();						// Toggle background box of the indicator
	//indicator.toggleScrews();		

	})
	
}