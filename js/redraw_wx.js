document.getElementById("Wx_Panel").onclick = function() {  
gbl_warningtype = prompt("Enter a number from 1 to 12 to initiate that warning, 15 to reset");
set_wx() 
};  

function set_wx() {  

		old_vhf1_freq = vhf1freq.value;
		old_vhf2_freq = vhf2freq.value;
		old_hf_freq = hffreq.value;
		
		// get the Wx_Panel div element
		var wxPanel = document.getElementById("Wx_Panel");
		document.getElementById("Wx_Panel").innerHTML = "";
		// set the dimensions of the canvas
		var canvasWidth = wxPanel.offsetWidth;
		var canvasHeight = wxPanel.offsetHeight;

		// create the Raphael canvas
		var paper = Raphael(wxPanel, canvasWidth, canvasHeight);

		// calculate the size of each rectangle
		var rectWidth = canvasWidth / 4;
		var rectHeight = canvasHeight / 3;
		
		// Which warning was activated
		var warningset = gbl_warningtype;
		
		var wx_audio;
		if (gbl_warningtype == 3) {
			wx_audio = "snds/snd_fire.mp3";
		} else if (gbl_warningtype == 1) {
			wx_audio = "snds/snd_alarm1.mp3";
		} else if (gbl_warningtype == 5) {
			wx_audio = "snds/snd_alarm1.mp3";
		} else if (gbl_warningtype == 9) {
			wx_audio = "snds/snd_alarm2.mp3";
		} else if (gbl_warningtype == 11) {
			var s = document.getElementById('TCASSET');
			s.value = 'FAIL'
		} else if (gbl_warningtype == 6) {
			old_vhf1_freq = vhf1freq.value;
			lcdvhf1.text(0,1," FAIL ");
			//old_vhf2_freq = vhf2freq.value;
			//lcdvhf2.text(0,1,"???.?");
			old_hf_freq = hffreq.value;
			lcdhf.text(0,1," FAIL ");
		} 
		
		var audio = new Audio(wx_audio);
		audio.play();
		
		
		var warningcolor =  "90-#330000-#660000" ;//"90-#f6e101-#f67501";
		
		// create an array to store the rectangles
		gbl_warnings = [];
		var warnings = [];
		var counter = 0;
		// loop through each row and column to create the rectangles
		for (var row = 0; row < 3; row++) {
		  for (var col = 0; col < 4; col++) {
			// calculate the coordinates for the rectangle
			var x = col * rectWidth;
			var y = row * rectHeight;
			counter = counter + 1
			// create the rectangle with the given coordinates and size
			warnings[counter] = paper.rect(x, y, rectWidth, rectHeight);
			
			// calculate the color gradient for the rectangle
			//var gradient = "90-" + Raphael.rgb(255, 140 - col * 20, 0) + "-" + Raphael.rgb(139 + col * 20, 0, 0);
			if (counter == warningset) {
			warningcolor = "90-#f67501-#f60101";
			warnings[counter].attr({fill: warningcolor});
			} else {
			warningcolor = "90-#330000-#660000";// "90-#f6e101-#f67501";
			warnings[counter].attr({fill: warningcolor});
			}			

			var indexnum = ((row*4) + col);
						
			// add the caption to the rectangle
			//var caption = paper.text(x + rectWidth/2, y + 20, "CAPTION " + (row*4 + col + 1));
			var caption = paper.text(x + rectWidth/2, y + 30, gbl_emergency[indexnum]);
			caption.attr({fill: "#000", "font-size": 22, "text-anchor": "middle"});			
			// add the rectangle to the array
			gbl_warnings.push(warnings[counter]);
		  }
		}
		gbl_warningtype = 15; // reset the warning to off , it must be set again for a new warning trigger
}

function reset_wx(){

		// get the Wx_Panel div element
		var wxPanel = document.getElementById("Wx_Panel");
		document.getElementById("Wx_Panel").innerHTML = "";
		// set the dimensions of the canvas
		var canvasWidth = wxPanel.offsetWidth;
		var canvasHeight = wxPanel.offsetHeight;

		// create the Raphael canvas
		var paper = Raphael(wxPanel, canvasWidth, canvasHeight);

		// calculate the size of each rectangle
		var rectWidth = canvasWidth / 4;
		var rectHeight = canvasHeight / 3;

		// create an array to store the rectangles
		gbl_warnings = [];
		var warnings = [];
		var counter = 0;
		gbl_wx_panel_color = "90-#330000-#660000";
		// loop through each row and column to create the rectangles
		for (var row = 0; row < 3; row++) {
		  for (var col = 0; col < 4; col++) {
			// calculate the coordinates for the rectangle
			var x = col * rectWidth;
			var y = row * rectHeight;
			counter = counter + 1
			// create the rectangle with the given coordinates and size
			warnings[counter] = paper.rect(x, y, rectWidth, rectHeight);
			
			// calculate the color gradient for the rectangle
			//var gradient = "90-" + Raphael.rgb(255, 140 - col * 20, 0) + "-" + Raphael.rgb(139 + col * 20, 0, 0);
			gbl_wx_panel_color = "90-#330000-#660000";
			warnings[counter].attr({fill: gbl_wx_panel_color});
			
			var indexnum = ((row*4) + col);
			//alert(indexnum);
			//var emergencyname = gbl_emergency[indexnum];
			//alert(gbl_emergency[indexnum]);
			
			// add the caption to the rectangle
			//var caption = paper.text(x + rectWidth/2, y + 20, "CAPTION " + (row*4 + col + 1));
			var caption = paper.text(x + rectWidth/2, y + 30, gbl_emergency[indexnum]);
			caption.attr({fill: "#000", "font-size": 22, "text-anchor": "middle"});
			
			// add the rectangle to the array
			gbl_warnings.push(warnings[counter]);
		  }
		}
		gbl_warningtype = 15; // reset the warning to off
 
 		lcdvhf1.text(0,1, String(gbl_VHF1_FreqSet));
		lcdvhf2.text(0,1, String(gbl_VHF2_FreqSet));
		lcdhf.text(0,1, String(gbl_HF_FreqSet));
		 //reset radio panels
		var s = document.getElementById('TCASSET');
		s.value = gbl_TCAS_CODE; // reset the TCAS panel
}