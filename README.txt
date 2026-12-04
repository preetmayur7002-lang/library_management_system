BLACKSTONE COLLEGE LIBRARY WEBSITE
=================================

FILES
- index.html       Main website structure and sections
- css/style.css    Black and gold theme + responsive styles
- js/script.js     Search, category filter, borrow demo and form interactions

HOW TO RUN
1. Extract the ZIP file.
2. Open the college-library-website folder in VS Code.
3. Open index.html in your browser.
   Recommended: install the "Live Server" extension in VS Code, right-click
   index.html, and choose "Open with Live Server".

CUSTOMIZE
- Change "BLACKSTONE COLLEGE LIBRARY" and contact details in index.html.
- Replace the sample book cards with your real books.
- Edit colors at the top of css/style.css in the :root section.
- Bootstrap 5 and Google Fonts are loaded using CDN, so internet is needed.

IMPORTANT
This is a front-end college project/demo. Borrow requests are saved only in the
browser's localStorage. Contact and login forms do not send data to a server.
For real student accounts, issue/return records and messages, connect a secure
backend and database (for example PHP + MySQL or Node.js + MySQL).
