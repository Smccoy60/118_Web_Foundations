# README.md
Purpose:
The purpose of this site is to eventually use it as a resouce hub to keep everything in one place.  This site will also be used to give information to employee as well as helpful links.

Code Explanation: 
For this assignment I wanted to add a Gross Pay Calculator but wanted to also keep my payroll countdown, so I just added another button below that.  I will eventually add this payroll calculator button to the employee resource page instead of the index page but that is a future move.

HTML:
I first added a div class becuase I wanted to be able to do some different things in the CSS file for formatting this section of my page.  I used this class to change the display as I wanted the fields to display in columns rather than vertically.  I then created two different labels for my inputs, one for hours worked and one for hourly rate.  After my labels were created then I added the input coding with a place holder to show what should be entered in each input box. The last portion of my HTML coding was to actually at the button which is labeled Calculate Gross Pay.  And...finally a paragraph mesage to show the Gross Pay Result. 

CSS: 
I added a couple of elements to the CSS file.  I added margin and padding for the elements of label, input, and button.  I also wanted my p element to be a bit smaller than the h1 header so I adjusted the font-size.  I also used my div class of payInputs to make the input fields display differently becauase I wanted them to be side by side. 

JavaScript:
I just added more code to the bottom of the existing js file as I wanted to keep my days to payroll calculator that I did on Monday. The first thing in the code was to create my const so the script can go the HTML document and find the elements.  There are four different elements that I want my script to find: hours worked, hourly rate, my calculate gross pay button and the ending result.  The next section on my code was to do the function to return my gross pay results.  I want to first grab the input of hours worked.  I have the nubmer in front of the hours worked and hourly rate.value becuase I want it converted to a number.  

Then the code says that if either of the inputs are left empty, the "error" message of Please enter both hours and hourly rate appears.  I did have to use AI to determine how to get the coding to do the OR statement becuase I wanted to be able to have the code look at both inputs at one time instead.  If either are empty, I wanted the message to show as it wouldn't have calculated correctly.  The AI told me that I had to use the || which means "OR". The return indicates that if one of the inputs are not entered to end the script.  However, if they are entered then, the code says to calcaulate the gross pay by taking the hours times the rate.  The next step is to take the gross pay result and display it.  It will display with Gross Pay: $ which is in the quotes and then put in the anser of gross pay from the previous calculation and then finally to fix it to always display at two decimal places (fixed2).  

The last is to add the event listener to listen for the click on the Calculate Gross Pay button, which is really what starts the entire process. 


Reflection:
The page behavior help me understand that JavaScript is what makes a web page interactive.  I understood the code as seperate lines, but when adding javascript and watching the page respond when clicking the buttons it showed me how the different parts work together.  I learned that the queryselector connects the JavaScript to the HTML elements, that functions perform the actual work and the event listener are what is waiting for the end user to do the action before kicking everything into motion.  Actually watching the Gross Pay Calculator work and seeing how it appeared on the page as I was creating it made it easier to understand and watch the flow of data.  

Also, my next question after doing this assignment is what happens if someone enters a value of "0", it doesn't stop the code from running like I may intend it to as that wouldn't be a valid input for either a rate of number of hours.  But, my current code says it has to be a "blank" before it stops the code from running.  How would we go about correcting that issue? 

---

## Instructor comments:

### Good:
- You are being very thorough. 
- Your documentation here is of high quality work!
- Your reflection demonstrates your learning. Keep it up!

### Suggestion(s):
- In your Thu submission you have a nice "aside" for the "Quick Payroll Facts" - I would recommend that you make it ***responsive***. Currently it "overlays" the main content when the screen is resized.

### Quality Work

- The gross-pay interaction is correctly connected through a separate JavaScript file and responds visibly to a button click with both validation feedback and a calculated result.
- The final iteration adds a second interaction while retaining the payroll countdown, and the JavaScript is organized into named functions with readable DOM references.
- The README clearly traces the data from HTML inputs through JavaScript logic to page output. The AI disclosure also identifies why the `||` operator was used and explains how it was incorporated.

### Suggested Improvements

- Treat zero and other invalid numeric values explicitly instead of checking only for blank fields.
- Apply the existing responsive-layout feedback to the absolutely positioned sidebar so it does not overlap the main content at narrower widths.

As you continue learning JavaScript, date functions will give you a useful way to expand this countdown so it can automatically calculate from the next payroll date.

### Resubmission Updates

After reviewing the feedback, I made the following corrections and improvements:

- Updated the Gross Pay Calculator validation so that zero and negative values are treated as invalid inputs instead of calculating a gross pay result
- Kept the existing blank-field validation so that the calculator displays a separate message when an input is missing.
- Tested the calculator with zero, negative, blank, and valid values to verify that the validation works correctly.
- Updated the Quick Payroll Facts sidebar so that it no longer uses absolute positioning, which was causing it to overlap other page content when the screen was resized.
- Moved the Quick Payroll Facts section below the header so that it remains in the normal page flow.
- Retested the responsive layout at 1400px, 800px, and 600px and verified that the sidebar, calculators, and main page conent remain readable without overlapping or running off the screen.
