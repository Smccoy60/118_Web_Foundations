# README.md
Purpose:
The purpose of this site is to eventually use it as a resouce hub to keep everything in one place.  This site will also be used to give information to employee as well as helpful links.

Code Explanation: 
After adding the media query and the column template, my problem that i had on Monday with the writing going outside the background color has gone away.  I have test the various different screen sizes using the inspect.  Using the flex wrap allows the lists to fold in below the headers when the screen size shrinks.  This shows adaptability when using different size screens.


End of Unit 1 Reflection:
I had an ah-ha moment today when watching the lecture, which was taking the headers and just following them down the line when doing the CSS sheet.  For some reason, I was kind of struggling with the changes until when you said it today to just build as the page goes down.  That made things so much easier that I actually kind of rethought the index page and built the css sheet again just by going down the list.  

What still feels a bit challenging to me right now is knowing what the margins, padding, border, gap should be set at.  Is there a basic starting point for these things?  Like should the padding always start out at 16px and then adjust from there as necessary.  Things like that still kind of feel challenging.  

Structure, styling and layout affect each other because they are all intertwined.  The HTML document has to have the elements that occur in the CSS template.  If they don't exist in the HTML document, they can't have style elements defined in the CSS sheeet.  Also, the layout of the document is done in the HTML and then those elements can be done in the CSS using the width, padding, margin, display, etc.  All has to be defined in the HTML document to be able to reference in the CSS style sheet. 

## Instructor Comments/Feedback

### Quality Work

- The site is organized across four consistently linked pages, making the resource hub easy to navigate.
- The final iteration uses Flexbox, wrapping, spacing, and color to create a more intentional layout, and the README clearly documents the screen-size testing and the improvement from Monday to Wednesday.
- The reflection accurately connects HTML structure, CSS styling, and layout decisions, and it identifies a realistic next learning goal around spacing.

### Suggested Improvements

- In `styles.css`, remove the trailing comma from `.about, .card, .employee,` in the media query and change `max width` to `max-width`; these syntax errors prevent parts of the intended responsive styling from applying.
- Review `Resources.html` and `EmployeeResources.html` for the missing `</main>` tag, and keep headings and nested lists inside valid list-item elements. This will make the document structure more consistent across all pages.
- Retest the corrected media query at widths above and below `700px` so the explanation describes a verified breakpoint change rather than only the Flexbox wrapping behavior.

### Resubmission Updates

After reviewing the feedback, I made the following corrections: 

- Corrected the CSS syntax by changing `max width` to `max-width`.
- Removed the extra comma from the media query selector so the responsive styling applies correctly.
- Added the missing closing `<\main>` tags to Resources.html and EmployeeResources.html
- Corrected the HTML structure of headings and nested lists so they are contained within valid elements.
- Retested the site above and below the 700px breakpoint using 800 px and 600px screen widths.
- Verified that the content remains readable and stays within the sections as the screen size changes.

