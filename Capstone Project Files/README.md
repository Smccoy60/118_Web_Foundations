# README.md

# Web Development - Week 16

## Monday - Confirm the Build Target

### Project Purpose

The Payroll Hub provides employees and payroll administrators with one centralized location to access payroll information, resources, calculators, payroll dates, and administrative processing tools.

### Intended Users

The intended users are employees and payroll administrators who need an organized place to access payroll information, tools, calculations, resources, and administrative processing checklists.

### Primary User Path

    1. The user opens the Payroll Hub homepage.
    2. The user understands the purpose of the site.
    3. The user chooses Employee Resources or the Administrator Dashboard.
    4. The user selects and completes a payroll-related task.
    5. The Payroll Hub displays useful information, a calculated result, saved progress, or visible feedback.

### Week 16 Priorities

    1. Test and verify the complete employee and administrator user paths from a fresh page load.
    2. Identify and correct defects that affect approved core features.
    3. Stabilize and polish the working project for presentation, including navigation, feedback, responsive layout, unfinished dashboard links, and console errors.

### Stretch / Backlog

    * Additional payroll calculators
    * Additional administrator resource pages
    * Expanded employee-change tracking
    * Additional payroll-calendar functionality
    * Additional benefit and retirement resources
    * Optional visual enchancements

### Out of Scope

    * Processing actual payroll or issuing payments
    * Storing confidential employee, banking, or tax information
    * Connecting to a live HR or payroll system
    * Real user authentication
    * Server-side databases or backend development

### Next Observable Result

From a fresh page load, I should be able to enter the Payroll Hub, navigate to an employee or administrator feature, complete the main action, and receive the expected result or visible feedback without an unexpected console error. 

## Tuesday - Primary Path Testing and Defect Fixes

### Primary Path Testing

For Tuesday's Capstone Build work, I tested the main employee and administrator paths of the Payroll Hub. The goal was to verify that the existing core features worked correctly, identify defects, and fix problems without adding unnecessary new features. 

### Onboarding and Offboarding Checklist Testing

I first tested the Employee ONboarding Checklist by entering test employee information, completing several checklist tasks, and saving the checklist. After refreshing the page, teh saved employee information and completed tasks were restored correctly. This confirmed that the onboarding localStorage functionality was working as expected.

I then tested the Employee Offboarding Checklist using the same process. The checklist initially saved the information successfully, but the saved information did not return after refreshing the page. This identified a defect in the offboarding checklist loading process.

### Offboarding Checklist Fix

I reviewed the offboarding JavaScript and found that the function responsible for restoring teh saved checklist was not being called correctly when the page loaded.

I updated the loading process so the saved checklist is restored when the page opens and the checklist progress is recalculated after the saved infoarmtion is loaded.

// Recalculate progress
udpateOffboardingProgress();

// Load saved checklist when the page opens
loadSavedOffboardingChecklist()

After making this change, I tested the checklist again by entering employee information, checking several tasks, saving teh checklist, and refreshing teh page.  THe saved information and completed tasks were restored correctly. 

### Start New Employee Fix

Durign additional offboarding testing, I found that the Start New Employee button did not clear the current checklist. I added a click event listener so the bottom removes the saved offboarding checklist from localStorage, clears the employee information and additional fields, unchecks completed tasks, removes the completed task styling, and resets the progress display.

Removing the saved localStorage data is important because clearing only the visible fields would allow the previous employee's information to return after refreshing the page. 

After making the change, I tested the complete offboarding process:

    1. Entered test employee information
    2. Completed several checklist tasks
    3. Saved the checklist
    4. Refreshed the page and confirmed that the saved information returned
    5. Clicked Start new Employee and confirmed that the checklist cleared and the progress reset.
    6. Refreshed the page again and confirmed that the previous employee's information did not return.

This confirmed that the offboarding checklist can not both save and restore an employee's progress and correctly reset for a new employee.

### Quick Gross Pay Calculator Testing

I tested the Quick Gross Pay Calculator using several different input conditions to make sure both the calculation and validation worked correctly.

I tested the following:

    1. Entered 40 hours worked and a $25 hourly rate. The calculator correctly returned $1,000.00.
    2. Entered 37.5 hours worked and a $22.50 hourly rate. The calculator correctly returned $843.75.
    3. Submitted the calculator without entering an hourly rate. The calculator displayed the message, "please enter both hours worked and hourly rate."
    4. Entered a negative number for hours worked. The calculator displayed the message, "Hours worked and hourly rate cannot be negative."

All four tests produced the expected results and no JavaScript errors appeared in the browser console. No changes were needed because the existing calculation and validation were working correctly. 

### Payroll Administration Resource Search Testing

I tested the Payroll Administration Resource Search to make sure it correctly filters the available resource sections and provides useful feedback to the user. 

I completed the following tests:

    1. Searched for "tax" and the search returned two matching resource sections.
    2. Searched for "calculator" and the search returned one matching resouce section.
    3. Searched for "vacation", which did not match any resources. The page correctly displayed a message explaining that no resources were found.
    4. Cleared the search field and confirmed that all resource sections were displayed again.

The resource search correctly handled successful searches, searches with no results, and an empty search field. No changes were needed because the existing search and filtering functionality worked as expected.

### Payroll Question Form Testing

I tested the Payroll Question form to verify that the validation and user feedback added during Week 15 continued to work correctly. 

I completed the following tests:

    1. Submitted the form with all fields blank. The form displayed, "Please enter your name."
    2. Entered a name but did not select a question type. The form displayed, "Please select a question type."
    3. Entered a name and selected a question type but left the Payroll Question blank. The form displayed, "Please enter your payroll question."
    4. Completed all three fields and submitted the form. The form displayed a successful submission message that included the user's name and selected question type.

The form correctly prevented incomplete submissions, provided specific feedback for the missing field, and successfully processed a complete submisison. No additonal changes were needed.

### Total Compensation Calculator Testing and Validation Fix

I tested the Total Compensation Calculator usign valid, mising, and negative annual wage values.

The calculator worked correctly when I entered a valid annual wage and selected benefits. I also changed a benefit selection and confirmed that the total compensation amoutn recalculated correctly.

During testing, I foudn two validation problems:

    1. A blank Annual Gross Wage field was treated as $0, and the calculator still created a compensation summary
    2. A negative Annual Gross Wage was accepted and produced a negative calculation

I added validation to stop the calculation when the annual wage is blank or negative.

if (annualWage.value === "") {
    compensationResult.textContent = "Please enter your annual gross wage.";
    annualWage.focus();
    return;
}

if (Number(annualWage.value) < 0 {
    compensationResult.textContent = "Annual gross wage cannot be negative.";
    annualWage.focus();
    return;
}

After adding the validation, I retested the calculator.

    * A valid annual wage calculated correctly
    * Changing a benefit selection changed the total compensation amount
    * A blank annual wage displayed, "Please enter your annual gross wage."
    * A negative annual wage displayed, "Annual gross wage cannot be negative."

All four tests produced the expected results without JavaScript errors.

### Payroll Calendar and Navigation Testing

I tested the Payroll calendar on teh Employee Resources page and confirmed that it displayed the correct information for teh current pay period. The current version of the calendar does not include controls for movign between different payroll periods, so I decided not to add that functionality during the Capstone Build week because the existing core feature is working correctly.

I also completed a site-wide navigation test. I verified that the following main navigation links opened the correct pages:

    * Home
    * Payroll Help
    * Payroll Administration Resources
    * Employee Resources
    * Administrator Dashboard

From the Administrator Dashboard, I also tested the currently completed links for Tax & Government Websites, Employee Onboarding, and Employee Offboarding.

All tested navigation links opened the expected pages, the page styling loaded correctly, and no unexpected JavaScript errors appeared during testing. 

### Tuesday Work Notes

Tuesday's Capstone Build work focused on testing and stabilizing the existing Payroll Hub rather than adding new features. I tested both employee and administrator workflows from a fresh page load and checked successful input, incorrecto input, saved state, navigation, and user feedback.

The testing identified two main areas that needed improvement:

    1. The Employee Offboarding Checklist needed corrections so saved information could be restored afer a refresh and the Start New Employee button could properly clear the saved checklist.
    2. The Total Compensation Calculator needed validation to prevent blank and negative annual wage values from being calculated.

After making each change, I retested the affected feature to confirm that the original functionality still worked and that the identified problem was corrected.

Other core features, including the Quick Gross Pay Calculator, Payroll Administration Resource Search, Payroll Question form, Payroll Calendar, Employee Onboarding Checklist, and main site navigation, worked as expected during testing.

I intentionally did not add new features such as navigation between payroll periods because the goal for this buidl week is to make the approved core project stable and presentation-ready before considering additional features. 

At the end of Tuesday's testing, the primary employee and admininstrator paths were working and the defects identified during testing had been corrected.

### Wednesday - Troubleshooting, Stabilization, and Responsive Design

#### Adminstrative Dashboard Improvements

For Wednesday's Capstone Build work, I focused on troubleshooting, stabilitzing, and improving the existing Payroll Hub rather than adding unnecessary new features. I reviewed teh Administrator Dashboard first and identified several cards that either did not have a working destination or pointed to features that were not completed. 

I decided to reuse existing Payroll Hub freatures whenever possible and clearly label unfinished features as Coming Soon instead of leaving buttons that appeared to be broken. 

#### Administrator Dashboard Search and Working Feature Links

I improved the Administrator Dashboard by connecting existing Payroll Hub features instead of rebuilding features that were already working.

I updated the Payroll Calendar and Calculators cards so they now link directly to the appropriate sections on the Employee Resources page. I added IDs to those sections so the links can open the Employee Resources page and automatically move the user to the selected feature.

I also moved the Payroll Administration Resource Search to teh Admninistrator Dashboard. I reused the existing JavaScript search functionality by adding the resource-item class to the administrator cards. This allows the search to filter the dashboard cards based on the user's search term.

I added a Clear Search button so users do not have to manually delete their search text. The Clear Search button clears the search field, restores all administrator cards, updates the search status message, and returns focus to the search box. 

I tested the Adminsitrator Dashboard search using matching terms, terms with no results, and the Clear Search button. The dashboard cards filtered and returned as expected. 

#### Stretch Goal - Searchable Administrator Dashboard

My stretch goal for the Payroll Hub was to create a searchable Admninistrator Dashboard.

The original Administrator Dashboard organized payroll administration tools into cards, but users needed to browse the dashboard to locate a specific resource. As a stretch goal, I added search and filtering functionality so users can search the dashboard by keyword. 

I resued and adapted teh resource search functionality that i had previsouly created for teh Payroll Administration Resources page. I added teh `resource-item` class to the Administrator Dashboard cards so the existing JavaScript could search and filter the cards.

The search provides visible feedback showing how many resources match the search term. It also provides a message when no matchign resources are found.

As an additional improvement, I added a Clear Search button. THis allows the user to clear the search, restore all Administrator Dashboard cards, update the search status, and return focus to the search box. 

I tested the stretch goal using successful searches, searches with no result, the Clear Search button, and narrow screen widths.  THe search and Clear search functionality worked correctly without unexpected JavaScript errors.

#### Benefit Vendor and Payroll Resource Consolidation

I reviewed the existing Payroll Admninistration Resources page and reorganized its useful links into more appropriate locations within the Payroll Hub.

The Wisconsin State Tax WIthholding and FICA/EFTPS resources were already available on the Tax & Government Websites page, so I did not duplicate those links.

I created a new Benefit Vendors page for the remaining payroll deduction and retirement payment resources.  The page includes:

    - ExpertPay employer portal
    - Great-West 457 payment portal
    - A link back to the Administrator Dashboard

I upadted the Benefit Vendors card on the Administrator Dashboard so it opens the new Benefit Vendors page. I also tested both external payment links and confirmed that they open in a separate browser tab.

The ADP Paycheck Calculator was moved to the Payroll Tools section of the Employee Resources page so it appears with the existing Quick Gross Pay Calculator and Total Compensation Calculator.

After confirming that every useful resource had a permanent location, I removed teh Payroll Admninistration Resources link from teh site's navigation.

#### Coming Soon and Broken Link Cleanup

During testing, I foudn several freatures that appreared to be clickable but did not have completed destinations.  Instead of leaving links that did nothing, I changed these unfinished features to clearly display Coming Soon.

On the Administrator Dashboard, the following planned features now display a Coming Soon status: 

    - Retirement
    - Payroll Reconciliations
    - Journal Entries
    - Benefit Reconciliations
    - Employee Changes

I replated the unused links with a non-clickable status element.

I also found that the Direct Deposit Form and Payroll Change Form on the Employee Resource page linked to PDF files that were not included in the project. Clicking the links producted a Cannot GET Error.

I removed the broken PDF links and replaced them with Coming Soon labels. This prevents users from reaching an error page while still showing that these resourcnes are planned for furture development.

I added CSS styling to make the Coming Soon labels visually consistent and clearly different from working buttons.  THis makes it easier for users to distinguish between completed features and planned features. 

#### Responsive Design Testing and Layout Fixes

I tested the main Payroll Hub pages at normal desktop width and at narrower screen widths of approximately 375 pixels and 320 pixels. I checked the navigation, cards, buttons, forms, search controls, checklists, and feedback messages for clipped content, horizontal scrolling, and elements extending outside their containers.

During testing, I foudn that the white Frequently Asked Questions boxes on teh Employee Resources page extended beyond the border of the cream FAQ container at narrow screen widths. The older FAQ styling used a two-column grid that did not shrink correctly.

I replaced the grid layout for the Employee Resource FAQ section with a vertical flex layout and added width and text-wrapping rules. The updated layout keeps the whtie FAQ boxes and expanded answers inside the cream container. 

I also foudn that the date fields in the Employee Information sections of the onboarding and offboarding checklists did not display the complete year. A general CSS rule was limiting the input fields to 120 pixels wide. 

I added a more specific rule so the Employee Inforamtion inputs and select controls fill their available grid columns.

After making these changes, I retested the Employee Resources page and both checklist pages at desktop and mobile widths. The FAQ boxes stayed inside their container, teh complete dates were visible and the pages did not require horizontal scrolling.

#### Payroll Question Form Clear Option

While testing the Payroll Help page, I noticed that the Payroll Question form did not provide a way for a user to clear the form if they started entering information and then decided not to submit the question.

I added a Clear Form button with type-button so clicking it does not trigger the form's submit event.

I added JavaScript that resets the form, removes any prevous validation or success message, and returns focus to the Name field.

I tested the Clear Form button with a partially completed form and after producing a validation error.  In both cases, the form fields and previous feedback were cleared successfully.

I also retested a successful Payroll Question submission to confirm that adding the Clear Form button did not affect the existing validation or submisison funcaitonality. 

#### JavaScript Console Error Fixes

During teh final testing pass, I opened the browser console and navigated through each major Payroll Hub page.  This revealed JavaScript errors on the Home page caused by the shared script.js file. 

The same JavaScript file is used by both the Home page and Employee Resources page, but some Employee Resources features do not exist on teh Home page. JavaScript was attempting to attach functionality to elements that were not present, which caused null reference errors. 

I updated the Total Compensation Calculator event listener so it only runs when teh Total Compensation button exists on the current page.

I made a similar change to the Payroll Calendar initialization so the calendar only loads when its page elements exist.

These checks allow the same JavaScript to safely support multiple pages without assuming that every page contains every Payroll Hub feature.

After making the changes, I retested the home page and Employee Resources page.  The Gross Pay Calculator continued to work on the Home page, while the Total Compensation Calculator and Payroll Calendar continued to work on Employee Resources. 

I then navigated through all major Payroll Hub pages with the browser Console open and confirmed that no unexpected red JavaScript errors appeared. 

#### Wednesday Work Notes

Wednesday's Capstone Build work forcused on troubleshooting, stabilization, responsive design, and making the Payroll Hub feel like a finished project.

I improved teh Administrator Dashboard by connecting feratures that were already available elsewhere in the Payroll Hub, moving useful administrator resources into more appropriate locations, and clearly identifying unfinished features as Coming Soon.

I also tested the Payroll Hub at desktop and narrow screen widths. This stesting identified layout issues with the Employee Resources FAQ section and the Employee Information fields on teh onboarding and offboarding checklists. I corrected these issues and retested the affected pages. 

During the final testing process, I also found borken links and JavaScript Console errors that wer enot obvious during normal use. I corrected the broken form links, added additioanl usability features such as Clear Search and Clear Form bottons, and updated shared JavaScript so page-specific features only initilaize when their HTML elements exist.

I completed a final test of the major Payroll Hub pages:

    - Home
    - Payroll Help
    - Employee Resources
    - Administrator Dashboard
    - Tax & Government Websites
    - Benefit Vendors
    - Employee Onboarding
    - Employee Offboarding

I tested navigation, responsive layouts, forms, calculators, search functionality, saved checklist state, external resource links, and the browser Console.

At teh end of Wednesday's work, the major user paths were functioning correctly, the tested pages were usable at desktop and narrow screen widths, and no unexpected red JavaScript errors appeared in the Console.

The project is now focused on final polish and presentation readiness rather than adding additional major features.

### Thursday - Final Stabilization and Presentation Readiness

#### FInal Code and Functionality Cleanup

For THursday's Capstone Build work, I focused on final stabilitzation and presentation readiness. I did not add any new major features. Instead, I reviewed the completed Payroll Hub for remaining functional problems, development code, inconsistent styling, broken references, and presenation issues. 

During the final testing process, I found an issue with the Employee Onboarding Checklist Start New Employee functionality. The JavaScript referenced a variable that was not defined. I removed the unnecessary reference and retested the complete onboarding workflow. 

I confirmed that employee inforamtion and checklist progress could be saved, restored after refreshing the page, cleared with Start New Employee, and remain cleared after another refresh. 

#### JavaScript and Development Code Cleanup

As part of the final stabilization process, I reviewed the JavaScript files for debugging teh code that was useful during development but was no longer needed in the presentation-ready version of the Payroll Hub.

I removed development `console.log()` statements from the Payroll Question form, Administrator Dashboard search, and calculator functionality. I kept error handling that reports actual failures so unexpected problems can still be identified during testing. 

I also removed the search counter that was previously used to track how many times the Administrator Dashboard filtering function ran.

After each JavaScript cleanup, I retested the affected feature rather than  making all of the changes at once.

I confirmed that:

- The payroll question form continued to validate and submit correctly.
- The administrator dashboard search and clear search functionality continued to work.
- The quick gross pay calculator contined to calculate correctly.
- The total compensation calculator contined to calculate correctly.
- The payroll calendar continued to load correctly.
- No unexpected JavaScript errors appeared in te browser console.

I also updated the Clear Form functionality on the Payroll help page so the form resets, removes previous feedback, and returns focus to the Name field.

#### Final Structure and Consistency Cleanup

I completed a project-wide search for references to retired or unavailable content. I checked for links to the old Payroll Administration Resources page, missing PDF files, and placeholder links using `href="#"`. No remaining references were found in the active project files.

I also reviewed the HTML structure and found that the Home page was missing a closing `</main>` tag. I added the missing closing tag and retested the page to confirm tha tthe layout, navigation, and Quick Gross Pay Calculator continued to work correctly.

To make the Payroll Hub more consistent, I standardized the footer across the site. Each page now uses the same footer.

I also standardized the browser tab title using the format: 

Page Name | Payroll Hub

After making these structural and consistency changes, I retested the affected pages and confirmed that the navigation, styling, and interactive features continued to work without unexpected Console errors.

#### Final Visual Consistency Improvements

During the final presentation test, I reviewed the Payroll Hub for areas that were functioning correctly but did not visually match the rest of the project. 

I updated the TOtal Compensation report because the completed report originally displayed with a dark orange backgroudn and dark text. I changed the report styling to use the same white, cream, rust, and orange color palette used throughout the Payroll Hub. The final compensation total still stands out, but the report now matches the other cards and result areas.

I also udpated the Administrator Dashboard heading. The page originally displayed "Payroll Hub" followed by a separate Payroll Administrator Dashboard section. This felt repetitive and the dashboard introduction was styled differently from the other main page headings. 

I removed the extra Payroll Hub heading and made Payroll Administator Dashboard the main page heading. I also removed the card-style background and border from the dashboard introduction so the title and description follow the same clean, borderless style used by the other main pages. 

Finally, I added a short description below the Payroll Help page heading so the major pages consistently introduce their purpose before displaying their content. 

These changes did not add new functionality. They were made to improve visual hierarchy, consistency, readability, and presentation readiness across the final project. 

#### Final Presentation Path Testing

After completing the final cleanup and visual improvements, I tested the PayrolL hub using a presentation style user path. The goal was to confirm that the major features I may demonstrate during the final presentation work together without errors. 

I tested the following path:

1. Started on the Home page and used the Quick Gross Pay Calculator with 40 hours and a $25 hourly rate. The calculator returned the expected gross pay of $1,000.00. 
2. Opened Employee Resources and confirmed that the Payroll Calendar loaded correctly.
3. Ran the Total Compensation Calculator and confirmed that the calculation and updated report styling worked correctly.
4. Opened Payroll Help and tested both a successful PayrolL Question submission and the Clear Form functionality. 
5. Opened the Administrator Dashboard and tested my stretch goal by searching for "onboarding" and then using Clear Search to restore all dashboard resources.
6. Opened teh Employee Onboarding Checklist, entered test information, completed checklist tasks, saved the checklist, refreshed the page, and confirmed that the saved state returned.
7. Used Start New Employee and confirmed that the saved information and checklist progress cleared correctly.
8. Opened Benefit Vendors and confirmed that the ExperPay and Great-West 457 links worked and that the Back to Administrator Dashboard link returned to the correct page.

I also completed a final responsive spot-check of the Home page, Employee Resources, and Administrator Dashboard at a narrow screen width. 

The complete presentation path passed without unexpected JavaScript Console errors.

#### Thursday Work Notes

Thursday's work focused entirely on final stabilization, consistency, and presentation readiness. I intentionally stoped adding major features so I could protect the working core of the project.

I corrected teh remaining onboarding reset issue, removed development debugging output, checked the project for obsolete and broken references, fixed an HTML structure issue, standardized the browser titles and footers, and improved visual consistency across the major pages.

I also reviewed the final applciation from a presentation perspective. I simplified the Administrator Dashboard heading, improved the Total Compensation report styling, and made the Payroll Help introduction consistent with the other main pages. 

After completing these changes, I ran a final presentation style test of the major employee and administrator workflows and completed responsive spot checks. The tested features worked correctly and no unexpected JavaScript Console errors appeared.

My stretch goal, the searchable Administrator Dashboard, is implemented and working. Planned features that are outside the final project scope are clearly identified as Coming Soon rather than appearing as broken links.

At the end of Thursday's work, the Payroll Hub is stable and presentation ready. I am freezing the functional code unless a required issue is identified during the final submission review.

## Instructor Comments/Feedback

### Quality Work

- The completed build follows the accepted Payroll Hub scope and preserves a working employee path and administrator path without adding unnecessary complexity.
- Testing and repair evidence is strong: onboarding and offboarding state persist and clear correctly, calculators validate and calculate correctly, dashboard search restores all cards, local links exist, and the reviewed pages produced no JavaScript console errors.
- The implementation shows consistent integration of HTML, CSS, JavaScript, JSON data, forms, feedback, `localStorage`, responsive navigation, and clear Coming Soon boundaries.
- The repository history preserves meaningful Week 16 checkpoints, including Tuesday, Wednesday, and Thursday capstone progress commits.

### Suggested Improvements

- Retest and refine the Employee Resources FAQ container at approximately 375px. The checklist and administrator pages remain within the viewport, but the FAQ details continue to create horizontal overflow on Employee Resources.
- The Administrator Dashboard Clear Search button currently clears and restores the cards correctly, but it leaves focus on the button. Add the documented focus return to the search field for the planned keyboard workflow.
 


