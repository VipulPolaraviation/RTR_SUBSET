// INITIAL SETUP AND DRAWING OF THE WX PANEL

		// get the Wx_Panel div element
		var wxPanel = document.getElementById("Wx_Panel");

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
		gbl_wx_panel_color = "90-#330000-#660000";// "90-#f6e101-#f67501";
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
			gbl_wx_panel_color = "90-#330000-#660000";// "90-#f6e101-#f67501";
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