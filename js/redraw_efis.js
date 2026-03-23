		// script to set variables of efis
		function roundNearest5(num) {
			return Math.round(num / 5) * 5;
		  }
		  function roundNearest10(num) {
			return Math.round(num / 10) * 10;
		  }
		  function roundNearest100(num) {
			return Math.round(num / 100) * 100;
		  }
		  function roundNearest1000(num) {
			return Math.round(num / 1000) * 1000;
		  }
		function set_efis_params(pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh) {

 			if (gbl_InstPanelType === 'EFIS') {  
				 
	
 				animateEfisPanel(pitch, roll, heading, altitude, airspeed, selectedaltitude, verticalSpeed, groundSpeed, qnh);
				
				var avionics;

				function animateEfisPanel(newPitch, newRoll, newHeading, newAltitude, newAirspeed, newSelectedAltitude, newVerticalSpeed, newGroundSpeed, newQnh) {
				
					avionics = new Avionics(document.getElementById("Inst_Panel"));
				
					var existingPitch = gbl_avionics_pitch;
					var existingRoll = gbl_avionics_roll;
					var existingHeading = gbl_avionics_heading;
					var existingAltitude = gbl_avionics_altitude;
					var existingAirspeed = gbl_avionics_airspeed;
					var existingSelectedAltitude = gbl_avionics_selectedAltitude;
					var existingVerticalSpeed = gbl_avionics_verticalSpeed;
					var existingGroundSpeed = gbl_avionics_groundSpeed;
					var existingQnh = gbl_avionics_qnh;
				
					var animationDuration = 3000; // Animation duration in milliseconds
					var iterationInterval = 50; // Delay between each iteration in milliseconds
				
					var numIterations = animationDuration / iterationInterval;
				
					// Calculate the difference between the existing and new parameters
					var pitchDiff = newPitch - existingPitch;
					var rollDiff = newRoll - existingRoll;
					var headingDiff = newHeading - existingHeading;
					var altitudeDiff = newAltitude - existingAltitude;
					var airspeedDiff = newAirspeed - existingAirspeed;
					var selectedAltitudeDiff = newSelectedAltitude - existingSelectedAltitude;
					var verticalSpeedDiff = newVerticalSpeed - existingVerticalSpeed;
					var groundSpeedDiff = newGroundSpeed - existingGroundSpeed;
					var qnhDiff = newQnh - existingQnh;
				
					// Define a variable to keep track of the iteration count
					let iterationCount = 0;
				
					// Initialize incremental variables for animation
					let currentPitch = existingPitch;
					let currentRoll = existingRoll;
					let currentHeading = existingHeading;
					let currentAltitude = existingAltitude;
					let currentAirspeed = existingAirspeed;
					let currentSelectedAltitude = existingSelectedAltitude;
					let currentVerticalSpeed = existingVerticalSpeed;
					let currentGroundSpeed = existingGroundSpeed;
					let currentQnh = existingQnh;
				
					// Create an interval function to animate the efis panel
					const interval = setInterval(() => {
				
						// Incrementally adjust the values
						currentPitch += pitchDiff / numIterations;
						currentRoll += rollDiff / numIterations;
						currentHeading += headingDiff / numIterations;
						currentAltitude += altitudeDiff / numIterations;
						currentAirspeed += airspeedDiff / numIterations;
						currentSelectedAltitude += selectedAltitudeDiff / numIterations;
						currentVerticalSpeed += verticalSpeedDiff / numIterations;
						currentGroundSpeed += groundSpeedDiff / numIterations;
						currentQnh += qnhDiff / numIterations;
				
						// Round where necessary
						const roundedAltitude = roundNearest1000(currentAltitude);
						const roundedSelectedAltitude = roundNearest1000(currentSelectedAltitude);
						const roundedQnh = Math.round(currentQnh);
				
						// Update the parameters in the avionics_js library
						avionics.pitch = currentPitch;
						avionics.roll = currentRoll;
						avionics.heading = currentHeading;
						avionics.altitude = roundedAltitude;
						avionics.airspeed = currentAirspeed;
						avionics.selectedAltitude = roundedSelectedAltitude;
						avionics.verticalSpeed = currentVerticalSpeed;
						avionics.groundSpeed = currentGroundSpeed;
						avionics.qnh = roundedQnh;
				
						// Update global variables
						gbl_avionics_pitch = currentPitch;
						gbl_avionics_roll = currentRoll;
						gbl_avionics_heading = currentHeading;
						gbl_avionics_altitude = roundedAltitude;
						gbl_avionics_airspeed = currentAirspeed;
						gbl_avionics_selectedAltitude = roundedSelectedAltitude;
						gbl_avionics_verticalSpeed = currentVerticalSpeed;
						gbl_avionics_groundSpeed = currentGroundSpeed;
						gbl_avionics_qnh = roundedQnh;
				
						// Log for debugging
						//console.log(`Pitch: ${currentPitch}, Roll: ${currentRoll}, Heading: ${currentHeading}, Altitude: ${roundedAltitude}, Airspeed: ${currentAirspeed}, Selected Altitude: ${roundedSelectedAltitude}, Vertical Speed: ${currentVerticalSpeed}, Ground Speed: ${currentGroundSpeed}, QNH: ${roundedQnh}`);
				
						// Check if the animation is complete
						if (iterationCount >= numIterations) {
							clearInterval(interval); // Stop the interval
						}
				
						iterationCount++; // Increment the iteration count
				
					}, iterationInterval);


				} // End of animateEfisPanel function 

				avionics = new Avionics(document.getElementById("Inst_Panel"));
				
				// Update the parameters in the avionics_js library
						avionics.pitch = pitch;
						avionics.roll = roll;
						avionics.heading = heading;
						avionics.altitude = altitude;
						avionics.airspeed = airspeed;
						avionics.selectedAltitude = selectedaltitude;
						avionics.verticalSpeed = verticalSpeed;
						avionics.groundSpeed = groundSpeed;
						avionics.qnh = qnh;
				
						// Update global variables
						gbl_avionics_pitch = pitch;
						gbl_avionics_roll = roll;
						gbl_avionics_heading = heading;
						gbl_avionics_altitude = altitude;
						gbl_avionics_airspeed = airspeed;
						gbl_avionics_selectedAltitude = selectedaltitude;
						gbl_avionics_verticalSpeed = verticalSpeed;
						gbl_avionics_groundSpeed = groundSpeed;
						gbl_avionics_qnh = qnh;



			} // end of gbl_InstPanelType === 'EFIS'
			
			
	
			if (gbl_InstPanelType === '6Pack') {

				make6pack(airspeed, roll, pitch, altitude, qnh, heading, verticalSpeed);
			
				function make6pack(newAirspeed, newRoll, newPitch, newAltitude, newQnh, newHeading, newVerticalSpeed) {
					var attitude = $.flightIndicator('#attitude', 'attitude');
					var heading = $.flightIndicator('#heading', 'heading');
					var variometer = $.flightIndicator('#variometer', 'variometer');
					var airspeed = $.flightIndicator('#airspeed', 'airspeed');
					var altimeter = $.flightIndicator('#altimeter', 'altimeter');
					var turn = $.flightIndicator('#turn', 'turn_coordinator');
			
					var existingPitch = gbl_avionics_pitch;
					var existingRoll = gbl_avionics_roll;
					var existingHeading = gbl_avionics_heading;
					var existingAltitude = gbl_avionics_altitude;
					var existingAirspeed = gbl_avionics_airspeed;
					var existingVerticalSpeed = gbl_avionics_verticalSpeed;
					var existingQnh = gbl_avionics_qnh;
			
					var animationDuration = 3000; // Animation duration in milliseconds
					var iterationInterval = 50; // Delay between each iteration in milliseconds
			
					var numIterations = animationDuration / iterationInterval;
			
					// Calculate the difference between the existing and new parameters
					var pitchDiff = newPitch - existingPitch;
					var rollDiff = newRoll - existingRoll;
					var headingDiff = newHeading - existingHeading;
					var altitudeDiff = newAltitude - existingAltitude;
					var airspeedDiff = newAirspeed - existingAirspeed;
					var verticalSpeedDiff = newVerticalSpeed - existingVerticalSpeed;
					var qnhDiff = newQnh - existingQnh;
			
					// Define a variable to keep track of the iteration count
					let iterationCount = 0;
			
					// Initialize incremental variables for animation
					let currentPitch = existingPitch;
					let currentRoll = existingRoll;
					let currentHeading = existingHeading;
					let currentAltitude = existingAltitude;
					let currentAirspeed = existingAirspeed;
					let currentVerticalSpeed = existingVerticalSpeed;
					let currentQnh = existingQnh;
			
					// Create an interval function to animate the 6Pack panel
					const interval = setInterval(() => {
						// Incrementally adjust the values
						currentPitch += pitchDiff / numIterations;
						currentRoll += rollDiff / numIterations;
						currentHeading += headingDiff / numIterations;
						currentAltitude += altitudeDiff / numIterations;
						currentAirspeed += airspeedDiff / numIterations;
						currentVerticalSpeed += verticalSpeedDiff / numIterations;
						currentQnh += qnhDiff / numIterations;
			
						// Round where necessary
						const roundedAltitude = roundNearest10(currentAltitude);
						const roundedQnh = Math.round(currentQnh);
			
						// Update the parameters in the 6Pack instruments
						airspeed.setAirSpeed(currentAirspeed);
						attitude.setRoll(currentRoll);
						attitude.setPitch(currentPitch);
						attitude.setOffFlag(false);
						altimeter.setAltitude(roundedAltitude);
						altimeter.setPressure(roundedQnh, true);
						turn.setTurn(currentRoll);
						turn.setSlip(0);
						heading.setHeading(currentHeading);
						heading.setBeaconOne(0, false);
						heading.setBeaconTwo(0, false);
						variometer.setVario(currentVerticalSpeed);
			
						airspeed.resize(200);
						attitude.resize(200);
						altimeter.resize(200);
						turn.resize(200);
						heading.resize(200);
						variometer.resize(200);
			
						// Update global variables
						gbl_avionics_pitch = currentPitch;
						gbl_avionics_roll = currentRoll;
						gbl_avionics_heading = currentHeading;
						gbl_avionics_altitude = roundedAltitude;
						gbl_avionics_airspeed = currentAirspeed;
						gbl_avionics_verticalSpeed = currentVerticalSpeed;
						gbl_avionics_qnh = roundedQnh;
			
						// Log for debugging
						//console.log(`Pitch: ${currentPitch}, Roll: ${currentRoll}, Heading: ${currentHeading}, Altitude: ${roundedAltitude}, Airspeed: ${currentAirspeed}, Vertical Speed: ${currentVerticalSpeed}, QNH: ${roundedQnh}`);
			
						// Check if the animation is complete
						if (iterationCount >= numIterations) {
							clearInterval(interval); // Stop the interval
						}
			
						iterationCount++; // Increment the iteration count
			
					}, iterationInterval); // End of interval function
				}
			}
			

	}