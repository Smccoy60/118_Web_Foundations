# README.md

Purpose:
The purpose of this site is to eventually use it as a resouce hub to keep everything in one place. This site will also be used to give information to employee as well as helpful links.

Code Explanation:
For this assignment, I separated my JavaScript into three files based on responsiblity. The payrollLogic.js file contains the calculations and decision-making logic for gross pay and payroll countdown calculations.

The display.js file contains functions that update the page and control button states.

The app.js file handles user input, button click events, and coordinates the flow of the application.

This organization makes the code easier to read, maintain, and troubleshoot because each file has one clear responsibility.

## Instructor Comments/Feedback

### Quality Work

- The final JavaScript is clearly separated by responsibility: payroll calculations live in `payrollLogic.js`, page updates live in `display.js`, event coordination lives in `app.js`, and navigation generation lives in `site-nav.js`.
- Reusable functions keep the event handlers concise while preserving the asynchronous gross-pay and payroll-countdown behavior.
- The shared scripts and generated navigation work correctly on multiple pages without console errors, demonstrating a maintainable improvement across the site.

### Suggested Improvements

- In the required 2-3 sentence reflection, state specifically how dividing the code into smaller parts "changed your understanding" of the program.
- To complete the current-page navigation feature, set the page identifier on each `<body>` so `site-nav.js` can apply the active-link styling and `aria-current` attribute.

### Resubmission Updates

After reviewing the feedback, I made the following corrections and improvements:

- Added a data-page identifier to each HTML page so site-nav.js can determine which page is currently being viewed.
- Verifeid that the correct navigation link is now identified as the active page and receives the aria-current="page" attribute.
- Tested the shared navigation on index.html, about.html, resources.html, and employeeresources.html and verified that the correct link is active on each page.
- Verified that all four pages load without JavaScript console errors.
- Added teh requried reflection explaining how separating the JavaScript into smaller files changed my understanding of how the different parts of the program work together.


## Reflection

Dividing the JavaScript into smaller files changed my understanding of how the different parts of the program work together. Instead of looking at JavaScript as one large piece of code, I can now see how payrollLogic.js handles the calculations, display.js handles what the user sees, and app.js connects the user's actions to those different functions. Breaking the code apart also made it easier for me to understand where I would need to look if I wanted to make a change or troubleshoot a problem. 


