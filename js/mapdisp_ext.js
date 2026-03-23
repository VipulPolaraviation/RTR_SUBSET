
function set_map_disp(next_wpt_num, tcas_active, weather_wx, tcas_wx, windshear_wx, wx_cloud_type) {

	document.getElementById("ZoomImage").style.display = "none";
	document.getElementById("svg-container").style.display = "block";
	document.getElementById("navLog").style.display = "none";

	var myPaper = Snap("#svg").paper;
	myPaper.clear();

    // Get the SVG and svg-container elements
    const svg2 = document.getElementById("svg");
    const svg2Container = document.getElementById("svg-container");

    // Temporarily set the SVG and container to full size
    svg2.setAttribute("width", "494");
    svg2.setAttribute("height", "406");

    svg2Container.style.top = "40px";
    svg2Container.style.left = "52px";
    svg2Container.style.width = "100%";
    svg2Container.style.height = "100%";
	
		// SOME VARIABLES FOR THE ND, THESE ARE LOCAL TO THIS FUNCTION
		var nd_bg;
		var curr_wpt;
		var curr_trk = "360";
		var next_wpt;

		
		gbl_tcas_active = tcas_active; // tcas traffic will be shown
		gbl_weather_wx = weather_wx; // is weather active and to be displayed
		gbl_tcas_wx = tcas_wx; // is tcas warning to be displayed
		gbl_windshear_wx = windshear_wx;	// is windshear warning to be displayed  
		gbl_wx_cloud_type = wx_cloud_type;

		// inject logic of XPDR SELECTION
		if (tcas_wx =="Y" & gbl_TCAS_Mode == "TA") {
			gbl_tcas_wx = "N";
			say("Set T A R A Mode, Quickly, We May Not Get Any Warning Now", gbl_voice_captain, 1, 1);
			gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
			addTranscriptLine("Captain","Set T A R A Mode, Quickly, We May Not Get Any Warning Now"); 
		}

		if (tcas_wx =="Y" & (gbl_TCAS_Mode == "OFF" || gbl_TCAS_Mode == "SBY" || gbl_TCAS_Mode == "ALT")) {
			gbl_tcas_active = "N";
			gbl_tcas_wx = "N";
			gbl_TCAS_Mode_NotSet = 1;
			gbl_RadioPanel_NotSet_Errors = gbl_RadioPanel_NotSet_Errors + 1;
			say("Heck !!, You have not selected the Transponder Mode , military traffic twelve o'clock, I am turning to avoid traffic", gbl_voice_captain, 1, 1);
			addTranscriptLine("Captain","Heck !!, You have not selected the Transponder Mode , military traffic twelve o'clock, I am turning to avoid traffic");
		}

		// GENERATE RANDOMNESS FOR THE TCAS TRAFFIC

		var plusminus;
		var rnd1 = ( Math.floor((Math.random() * 10) + 1) );
		var rnd2 = ( Math.floor((Math.random() * 10) + 1) );
		
		if (rnd1 > rnd2) {
			plusminus = 1;
		}
		else {
			plusminus = -1;
		}
	
		var rnd;
		rnd = Math.floor(100 * plusminus * Math.random());


	switch(next_wpt_num) {
		case 5:
			gbl_curr_wpt_txt = gbl_RTE_WPT_3;
			gbl_next_wpt_txt = gbl_RTE_WPT_4;
			gbl_curr_trk = gbl_COURSE_WPT_3;
			gbl_next_trk = gbl_COURSE_WPT_4;
			break;
		case 4:
			gbl_curr_wpt_txt = gbl_RTE_WPT_FIR;
			gbl_next_wpt_txt = gbl_RTE_WPT_3;
			gbl_curr_trk = gbl_COURSE_WPT_FIR;
			gbl_next_trk = gbl_COURSE_WPT_3;
			break;
		case 3:
			gbl_curr_wpt_txt = gbl_RTE_WPT_2;
			gbl_next_wpt_txt = gbl_RTE_WPT_FIR;
			gbl_curr_trk = gbl_COURSE_WPT_2;
			gbl_next_trk = gbl_COURSE_WPT_FIR;
			break;
		case 2:
			gbl_curr_wpt_txt = gbl_RTE_WPT_1;
			gbl_next_wpt_txt = gbl_RTE_WPT_2;
			gbl_curr_trk = gbl_COURSE_WPT_1;
			gbl_next_trk = gbl_COURSE_WPT_2
			break;
				
	}

	var next_trk_diff;
	var turn_amt;

	turn_amt = 	Math.abs(gbl_next_trk - gbl_curr_trk);
	
	if (  (gbl_curr_trk < gbl_next_trk) &&	(turn_amt < 180)) {
	next_trk_diff = "R";
	}
	if (  (gbl_curr_trk < gbl_next_trk) &&	(turn_amt > 180)) {
	next_trk_diff = "L";
	}
	
	if (  (gbl_curr_trk > gbl_next_trk) &&	(turn_amt < 180)) {
	next_trk_diff = "L";
	}
	if (  (gbl_curr_trk > gbl_next_trk) &&	(turn_amt > 180)) {
	next_trk_diff = "R";
	}

		
		 // MAIN CODE STARTS HERE 
		var svg = Snap("#svg");

		//var svg = Snap(#svg").attr({width: "100%", height: "100%"});

			// LOAD THE ND DISPLAY
		  nd_bg = Snap.load("svg/mapbg.svg", function(loadedSvg) {
			// Add the loaded SVG image to the paper
			Snap("#svg").append(loadedSvg);
		});	
			// LOAD THE ND ROUTE TRACK INFO
			// DRAW ROUTE
			curr_wpt = Snap("#svg").paper.circle(247, 300, 8).attr({
			  "stroke": "#F0F",
			  "stroke-width": 2,
			  "fill": "#F0F",
			  // "transform": "translate(10, 10)" DONOT USE TRANSLATE HERE, AS THE COORD ARE SPECIFIED IN THE CONSTRUCT
			});

			if (next_trk_diff == "R") {
			next_wpt = Snap("#svg").paper.circle(370, 150, 8).attr({
			  "stroke": "#F0F",
			  "stroke-width": 2,
			  "fill": "#F0F",
			  // "transform": "translate(10, 10)" DONOT USE TRANSLATE HERE, AS THE COORD ARE SPECIFIED IN THE CONSTRUCT
			});	} else {
				next_wpt = Snap("#svg").paper.circle(124, 150, 8).attr({
			  "stroke": "#F0F",
			  "stroke-width": 2,
			  "fill": "#F0F",
			  // "transform": "translate(10, 10)" DONOT USE TRANSLATE HERE, AS THE COORD ARE SPECIFIED IN THE CONSTRUCT
			});}
			
			
			var curr_wpt_txt = Snap("#svg").paper.text(curr_wpt.getBBox().cx + 10, curr_wpt.getBBox().cy, gbl_curr_wpt_txt.toUpperCase()).attr({
			  "fill": "#FFF",
			});
		  
/* 			var curr_trk_disp = Snap("#svg").paper.text(227,42, formatToThreeDigits(gbl_curr_trk)).attr({
			  "fill": "#00BFFF",
			  "font-size": "30px",
			  "font-weight": "bold"
			}); */

			var curr_trk_disp = Snap("#svg").paper.text(224,40, "NAV").attr({
			  "fill": "#00BFFF",
			  "font-size": "24px",
			  "font-weight": "bold"
			});
		  			

			var curr_wpt_group = Snap("#svg").group(curr_wpt, curr_wpt_txt);

			var next_wpt_txt = Snap("#svg").paper.text(next_wpt.getBBox().cx + 10, next_wpt.getBBox().cy, gbl_next_wpt_txt.toUpperCase()).attr({
			  "fill": "#FFF",
			});
			
			var next_wpt_group = Snap("#svg").group(next_wpt, next_wpt_txt);
			
			
			var curr_wpt_trk = Snap("#svg").paper.line(247, 360, 247, 300).attr({
			stroke: "#F0F",
			strokeWidth: 2	
		});

			if (next_trk_diff == "R") {
			var next_wpt_trk = Snap("#svg").paper.line(247, 300, 370, 150).attr({
			stroke: "#F0F",
			strokeWidth: 2	
		}); } else {
			var next_wpt_trk = Snap("#svg").paper.line(247, 300, 124, 150).attr({
			stroke: "#F0F",
			strokeWidth: 2	
		});}

			
	//***********************************************
	// GENERATE RANDOM WEATHER MAP

		var weathermap;

		var wx_suffix = wx_cloud_type; // Math.floor((Math.random() * 5) + 1) ;
		// weathermap = "svg/weather.svg";
		weathermap = "svg/" + wx_suffix + ".svg"; //"svg/weather" + wx_suffix + ".svg";
		console.log(gbl_wx_cloud_type);
			// LOAD THE WEATHER DISPLAY = TO BE ACTIVATED IF GLOBAL WX WEATHER VARIABLE SET
			if (gbl_weather_wx === "Y") {
					weather = Snap.load(weathermap, function(loadedSvg) {
					// Add the loaded SVG image to the paper
					Snap("#svg").append(loadedSvg);
				});
			}
			// TCAS TRAFFIC WARNING TO BE SET IF GLOBAL TCAS TRAFFIC VARIABLE SET
			if (gbl_tcas_wx === "Y") {
					tcas_wx = Snap("#svg").paper.text(10,385, "TRAFFIC").attr({
					  "font-size": "24px",
					  "fill": "red"
					});
			
				// create an animation that toggles the opacity between 0 and 1 every 500 milliseconds
				var flashingTexttcas = function() {
					tcas_wx.animate({ "opacity": 0 }, 500, function() {
						tcas_wx.animate({ "opacity": 1 }, 500, flashingTexttcas);
					});
				};

				// start the animation
				var wxtcasaudio = new Audio("snds/tcas_wx.mp3");
				wxtcasaudio.addEventListener('canplaythrough', function() {
				wxtcasaudio.play();
				});
				flashingTexttcas();

			// END OF TCAS WARNING SECTION
			}
			// WINDSHEAR WARNING TO BE SET IF GLOBAL WINDSHEAR VARIABLE SET
			if(gbl_windshear_wx === "Y") {
					 windshear_wx = Snap("#svg").paper.text(338,385, "WINDSHEAR").attr({
					  "font-size": "24px",
					  "fill": "red"
					});
				// create an animation that toggles the opacity between 0 and 1 every 500 milliseconds
				var flashingTextws = function() {
					windshear_wx.animate({ "opacity": 0 }, 500, function() {
						windshear_wx.animate({ "opacity": 1 }, 500, flashingTextws);
					});
				};

				// start the animation
				var wxtcasaudio = new Audio("snds/windshear1.mp3");
				wxtcasaudio.addEventListener('canplaythrough', function() {
  				wxtcasaudio.play();
				});

				flashingTextws();

			}	
			// CHECK STATUS OF ACTIVE TRAFFIC TO BE SHOWN OTHER TRAFFIC, PROXIMATE TRAFFIC, TRAFIC ADVISORY, RESOLUTION ADVISORY	
	if (gbl_tcas_active === "Y") {	
			// ot is OTHER TRAFFIC
			var ot_shp = "M 58.289719,58.28972 47.186915,47.186917 58.289718,36.084113 69.392522,47.186916 Z";
			var ot = Snap("#svg").paper.path(ot_shp).attr({
			  "stroke": "#FFF",
			  "stroke-width": 2,
			  "transform": "translate(50, 50)" // translate is required for path based shapes as their ref starting point is 0,0
			});

			
			var ot_txt = Snap("#svg").paper.text(ot.getBBox().x2 + 2, ot.getBBox().cy, "+02").attr({
			  "stroke": "#FFF",
			  "stroke-width": 1
			});
			
			var ot_group = Snap("#svg").group(ot, ot_txt);
			//***********************************************
			
			// pt is PROXIMATE TRAFFIC
			var pt_shp = "M 58.289719,58.28972 47.186915,47.186917 58.289718,36.084113 69.392522,47.186916 Z";
			var pt = Snap("#svg").paper.path(pt_shp).attr({
			  "stroke": "#FFF",
			  "stroke-width": 2,
			  "fill": "#FFF",
			  "transform": "translate(150, 150)" // translate is required for path based shapes as their ref starting point is 0,0
			});

			
			var pt_txt = Snap("#svg").paper.text(pt.getBBox().x2 + 2, pt.getBBox().cy, "+02").attr({
			  "stroke": "#FFF",
			  "stroke-width": 1
			});
			
			var pt_group = Snap("#svg").group(pt, pt_txt);	
			//***********************************************

			// ta is TRAFFIC ADVISORY
			var ta = Snap("#svg").paper.circle(260, 220, 8).attr({
			  "stroke": "#FF0",
			  "stroke-width": 2,
			  "fill": "#FF0",
			  // "transform": "translate(10, 10)" DONOT USE TRANSLATE HERE, AS THE COORD ARE SPECIFIED IN THE CONSTRUCT
			});

			
			var ta_txt = Snap("#svg").paper.text(ta.getBBox().cx + 10, ta.getBBox().cy, "-01").attr({
			  "stroke": "#FF0",
			  "stroke-width": 1
			});
			
			var ta_group = Snap("#svg").group(ta, ta_txt);	
			//***********************************************
			
				// ra is RESOLUTION ADVISORY
			var ra = Snap("#svg").paper.rect(220, 240, 14,14).attr({
			  "stroke": "#F00",
			  "stroke-width": 2,
			  "fill": "#F00",
			  //"transform": "translate(10, 10)" " DONOT USE TRANSLATE HERE, AS THE COORD ARE SPECIFIED IN THE CONSTRUCT
			});

			
			var ra_txt = Snap("#svg").paper.text(ra.getBBox().cx + 10, ra.getBBox().cy, "00").attr({
			  "stroke": "#F00",
			  "stroke-width": 1
			});
			
			var ra_group = Snap("#svg").group(ra, ra_txt);	
			//***********************************************

		// THIS PART BELOW MUST BE CALLED BY THE TCAS WX WARNING GLOBAL PARAM
		if (gbl_animate_tcas === "Y"){

		Snap.animate([0,0],[(0 + rnd), (250 + rnd)], function(val) {
			ot_group.transform('translate(' + val[0] + ',' + val[1] + ')');
		  },15000);
		Snap.animate([0,0],[(100 + rnd), (-50 + rnd)], function(val) {
			pt_group.transform('translate(' + val[0] + ',' + val[1] + ')');
		  }, 15000); 
		 Snap.animate([0,0],[(-100 + rnd), (-80 + rnd)], function(val) {
			ta_group.transform('translate(' + val[0] + ',' + val[1] + ')');
		  }, 15000);  
		  Snap.animate([0,0],[(40 + rnd), (40 + rnd)], function(val) {
			ra_group.transform('translate(' + val[0] + ',' + val[1] + ')');
		  }, 15000);

		} // end of animate section
	} // end of whether to schow tacs traffic or not
} // end of set map disp

		
			// CLEAR THE MAP DISPLAY - TO BE CALLED WHEN SIT IS OVER ( A PROCEED BUTTON)
function reset_map_disp() {
	
		var myPaper = Snap("#svg").paper;
		myPaper.clear();
		// RELOAD THE MAIN MAP DISPLAY BACKGROUND
		nd_bg =  Snap.load("svg/mapbg.svg", function(loadedSvg) {
			// Add the loaded SVG image to the paper
			Snap("#svg").append(loadedSvg);
		});
		//reset_map_disp();
			
} // RESET map disp

function setILS_map_disp() {
		
	document.getElementById("ZoomImage").style.display = "none"

	var myPaper = Snap("#svg").paper;
	myPaper.clear();

	// RELOAD THE MAIN MAP DISPLAY BACKGROUND
	nd_bg =  Snap.load("svg/mapbgILS.svg", function(loadedSvg) {
		// Add the loaded SVG image to the paper
		Snap("#svg").append(loadedSvg);
	});
	//reset_map_disp();
	var curr_trk_disp = Snap("#svg").paper.text(227,42, gbl_RunwayHdgILS).attr({
		"fill": "#00BFFF",
		"font-size": "30px",
		"font-weight": "bold"
	  });

	  var weathermap;

	  weathermap = "svg/wx_shear.svg"; 
	// show windshear weather
		weather = Snap.load(weathermap, function(loadedSvg) {
			// Add the loaded SVG image to the paper
				  Snap("#svg").append(loadedSvg);
		});


	  circuit = Snap("#svg").paper.text(20,385, "ILS").attr({
		"font-size": "20px",
		"fill": "aqua"
	  });


} // RESET map disp

function setILSShear_map_disp() {
			
		document.getElementById("ZoomImage").style.display = "none"

		var myPaper = Snap("#svg").paper;
		myPaper.clear();

	// RELOAD THE MAIN MAP DISPLAY BACKGROUND
	nd_bg =  Snap.load("svg/mapbgILS.svg", function(loadedSvg) {
		// Add the loaded SVG image to the paper
		Snap("#svg").append(loadedSvg);
	});
	//reset_map_disp();
	var curr_trk_disp = Snap("#svg").paper.text(227,42, gbl_RunwayHdgILS).attr({
		"fill": "#00BFFF",
		"font-size": "30px",
		"font-weight": "bold"
	  });

	  var weathermap;

	  weathermap = "svg/wx_shear.svg"; 
	// show windshear weather
		weather = Snap.load(weathermap, function(loadedSvg) {
			// Add the loaded SVG image to the paper
				  Snap("#svg").append(loadedSvg);
		});

	  // NOW SET WINDSHEAR TEXT DISPLAY AND FLASH
	  windshear_wx = Snap("#svg").paper.text(338,385, "WINDSHEAR").attr({
		"font-size": "24px",
		"fill": "red"
	  });
	  circuit = Snap("#svg").paper.text(20,385, "ILS").attr({
		"font-size": "20px",
		"fill": "aqua"
	  });
  // create an animation that toggles the opacity between 0 and 1 every 500 milliseconds
  var flashingTextws = function() {
	  windshear_wx.animate({ "opacity": 0 }, 500, function() {
		  windshear_wx.animate({ "opacity": 1 }, 500, flashingTextws);
	  });
  };

  // start the animation
  var wxtcasaudio = new Audio("snds/windshear1.mp3");
  wxtcasaudio.addEventListener('canplaythrough', function() {
	wxtcasaudio.play();
  });

  flashingTextws();
}

function setCircuit_map_disp() {
	
		document.getElementById("ZoomImage").style.display = "none"

		var myPaper = Snap("#svg").paper;
		myPaper.clear();

	// RELOAD THE MAIN MAP DISPLAY BACKGROUND
	nd_bg =  Snap.load("svg/mapbg.svg", function(loadedSvg) {
		// Add the loaded SVG image to the paper
		Snap("#svg").append(loadedSvg);
	});

	var DWHdg = getReciprocalHeading(gbl_RunwayHdgILS);

	var curr_trk_disp = Snap("#svg").paper.text(227,42, DWHdg).attr({
		"fill": "#00BFFF",
		"font-size": "30px",
		"font-weight": "bold"
	  });
	  windshear_wx = Snap("#svg").paper.text(270,385, "ILS Terminated / Manual").attr({
		"font-size": "20px",
		"fill": "magenta"
	  });
	  circuit = Snap("#svg").paper.text(20,385, "Circuit Mode").attr({
		"font-size": "20px",
		"fill": "aqua"
	  });
} // RESET map disp

function getReciprocalHeading(headingText) {
    // Parse the input to a number
    const heading = parseInt(headingText, 10);
    
    // Check if the input is valid
    if (isNaN(heading) || heading < 0 || heading >= 360) {
        throw new Error("Invalid heading. Please enter a heading between 000 and 359.");
    }
    
    // Calculate the reciprocal heading
    let reciprocalHeading = (heading + 180) % 360;
    
    // Format the reciprocal heading as a 3-digit string
    return reciprocalHeading.toString().padStart(3, '0');
}

function setFinals_map_disp() {

	document.getElementById("ZoomImage").style.display = "none"

			
		var myPaper = Snap("#svg").paper;
		myPaper.clear();

	// RELOAD THE MAIN MAP DISPLAY BACKGROUND
	nd_bg =  Snap.load("svg/mapbg.svg", function(loadedSvg) {
		// Add the loaded SVG image to the paper
		Snap("#svg").append(loadedSvg);
	});

	var curr_trk_disp = Snap("#svg").paper.text(227,42, gbl_RunwayHdgILS).attr({
		"fill": "#00BFFF",
		"font-size": "30px",
		"font-weight": "bold"
	  });
	  windshear_wx = Snap("#svg").paper.text(270,385, "ILS Terminated / Manual").attr({
		"font-size": "20px",
		"fill": "magenta"
	  });
	  circuit = Snap("#svg").paper.text(20,385, "Circuit Mode").attr({
		"font-size": "20px",
		"fill": "aqua"
	  });
} // RESET map disp

/* function setAF_Layout() {

    // Get the SVG and svg-container elements
    const svg1 = document.getElementById("svg");
    const svg1Container = document.getElementById("svg-container");

    // Temporarily set the SVG and container to full size
    svg1.setAttribute("width", "607");
    svg1.setAttribute("height", "476");

    svg1Container.style.top = "0px";
    svg1Container.style.left = "0px";
    svg1Container.style.width = "100%";
    svg1Container.style.height = "100%"	

    var paper = Snap("#svg");
		Snap.load("svg/airfieldmain(1).svg", function (data) {
			var s = document.createElementNS('http://www.w3.org/2000/svg', 'g');
			s.appendChild(data.node);
			paper.append(s);
			paper.zpd();
		});
    var applyZpd = function() {
        paper.zpd();
    };

 
    document.onkeydown = function (e) {
        switch(e.keyCode) {
            case 37: // left
                paper.panTo('-10');
                break;
            case 38: // up
                paper.panTo('+0', '-10');
                break;
            case 39: // right
                paper.panTo('+10');
                break;
            case 40: // down
                paper.panTo('+0', '+10');
                break;
        }
    };
} // setAF_Layout */

/* function setAF_Layout() {
    // Get the SVG and svg-container elements

	var myPaper = Snap("#svg").paper;
	    // Destroy any existing zpd instance
	myPaper.clear();

    const svg1 = document.getElementById("svg");
    const svg1Container = document.getElementById("svg-container");

    // Temporarily set the SVG and container to full size
    svg1.setAttribute("width", "607");
    svg1.setAttribute("height", "476");

    svg1Container.style.top = "0px";
    svg1Container.style.left = "0px";
    svg1Container.style.width = "100%";
    svg1Container.style.height = "100%";

    // Initialize Snap instance
    const paper = Snap("#svg");

    // Load the external SVG asynchronously
    Snap.load(gbl_AF_LayoutSVG, function (data) {
        // Append the loaded SVG content to the main SVG element
        const group = paper.g(); // Create a new group for better control
        group.append(data);
        paper.append(group);

        paper.zpd({
            zoom: true,
            pan: true,
            drag: false
        });
		var applyZpd = function() {
			paper.zpd();
		};
	
        // Optional: Apply event listeners for keyboard navigation
        document.onkeydown = function (e) {
            switch (e.keyCode) {
                case 37: // left
                    group.attr({ transform: "translate(-10, 0)" });
                    break;
                case 38: // up
                    group.attr({ transform: "translate(0, -10)" });
                    break;
                case 39: // right
                    group.attr({ transform: "translate(10, 0)" });
                    break;
                case 40: // down
                    group.attr({ transform: "translate(0, 10)" });
                    break;
            }
        };
    });
}; */

// Global variable to track the svg-pan-zoom instance
// Global variable to track the svg-pan-zoom instance
let panZoomInstance = null;

function setAF_Layout() {
	//document.getElementById("ZoomImage").innerHTML = "";
	document.getElementById("ZoomImage").style.display = "none";

			document.getElementById("navLog").style.display = "none";
	
    const svgElement = document.getElementById("svg");
    const svgContainer = document.getElementById("svg-container");

    // Clear ZoomHub content
    // console.log("Clearing ZoomHub viewer...");
    svgContainer.innerHTML = ""; // Clear ZoomHub content
    svgContainer.appendChild(svgElement); // Reattach the SVG element

    // Show and restore SVG content
    // console.log("Loading SVG content...");
    svgElement.style.display = "block"; // Show the SVG

    // Properly destroy the existing pan-zoom instance if it exists
    if (panZoomInstance) {
        try {
            console.log("Destroying existing pan-zoom instance...");
            panZoomInstance.destroy();
            panZoomInstance = null; // Clear the reference
            console.log("Pan-zoom instance destroyed.");
        } catch (error) {
            console.error("Error destroying pan-zoom instance:", error);
        }
    }

    // Clear SVG content completely
    // console.log("Clearing existing SVG content...");
    while (svgElement.firstChild) {
        svgElement.removeChild(svgElement.firstChild);
    }

    // Reset SVG container attributes
    // console.log("Setting SVG container size...");
    svgElement.setAttribute("width", "607");
    svgElement.setAttribute("height", "476");
    svgContainer.style.top = "0px";
    svgContainer.style.left = "0px";
    svgContainer.style.width = "100%";
    svgContainer.style.height = "100%";

    // Load the SVG content
    // console.log("Loading SVG:", gbl_AF_LayoutSVG);
    Snap.load(gbl_AF_LayoutSVG, function (data) {
        // console.log("SVG loaded successfully. Appending to SVG element...");
        svgElement.appendChild(data.node); // Append loaded SVG content directly to the container

        // Force a cleanup of prior state (if any) before initializing
        try {
            if (panZoomInstance) {
                console.log("Forcing cleanup of previous pan-zoom instance...");
                panZoomInstance.destroy();
                panZoomInstance = null;
            }

            // console.log("Initializing svg-pan-zoom...");
            panZoomInstance = svgPanZoom(svgElement, {
                zoomEnabled: true,
                controlIconsEnabled: true, // Adds zoom control buttons
                fit: true,
                center: true,
                panEnabled: true,
                minZoom: 0.5, // Minimum zoom level
                maxZoom: 10,  // Maximum zoom level
            });
            // console.log("svg-pan-zoom initialized.");
        } catch (error) {
            console.error("Error initializing svg-pan-zoom:", error);
        }

        // Keyboard navigation
        // console.log("Adding keyboard navigation handlers...");
        document.onkeydown = function (e) {
            if (!panZoomInstance) return; // Ensure panZoomInstance is active
            switch (e.keyCode) {
                case 37: // left
                    panZoomInstance.panBy({ x: -10, y: 0 });
                    break;
                case 38: // up
                    panZoomInstance.panBy({ x: 0, y: -10 });
                    break;
                case 39: // right
                    panZoomInstance.panBy({ x: 10, y: 0 });
                    break;
                case 40: // down
                    panZoomInstance.panBy({ x: 0, y: 10 });
                    break;
            }
            // console.log("Panned using keyboard:", e.keyCode);
        };
    });
}


//============================================================
// Global flag to track if the ZoomHub viewer is initialized
let zoomHubInitialized = false;

function loadZoomableImage() {
    const svgContainer = document.getElementById("svg-container");
    const svgElement = document.getElementById("svg");

    // Clear and hide the SVG content
    console.log("Clearing SVG content...");
    svgElement.innerHTML = "";
    svgElement.style.display = "none"; // Hide the SVG

    // Add the ZoomHub script directly into the container
    console.log("Loading ZoomHub viewer...");
    svgContainer.innerHTML = `
        <script src="https://zoomhub.net/alVb6.js?width=494px&height=406px&border=none"></script>
    `;
}

// These Functions Show ATS Map / NavLog / Revert to Main Route Display
function showZoomImage() {
		document.getElementById("ZoomImage").style.display = "block";
			document.getElementById("svg-container").style.display = "none";
				document.getElementById("navLog").style.display = "none";

}
function showNavLog() {
	document.getElementById("ZoomImage").style.display = "none";
		document.getElementById("svg-container").style.display = "none";
			document.getElementById("navLog").style.display = "block";
			
}
function showMapDisp() {
	document.getElementById("ZoomImage").style.display = "none";
		document.getElementById("svg-container").style.display = "block";
			document.getElementById("navLog").style.display = "none";
			
}