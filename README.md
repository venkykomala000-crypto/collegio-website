# COLLEGIO – Free website starter

This is a static, responsive COLLEGIO website starter. It can be hosted on a free static hosting plan.

## Files
- `index.html` – website content and forms
- `styles.css` – responsive premium navy/orange design
- `script.js` – navigation, search helper and form handling
- `google-sheets/Code.gs` – optional Google Sheets receiver

## 1. Preview on your computer
1. Extract the ZIP.
2. Open `index.html` in Chrome.
3. The website layout works immediately. The student form will show a setup message until Google Sheets is connected.

## 2. Free publishing using GitHub + Netlify
1. Create a free account at https://github.com.
2. Create a new public repository named `collegio-website`.
3. Upload `index.html`, `styles.css`, and `script.js` (and optionally this README).
4. Create a free account at https://www.netlify.com/.
5. In Netlify, choose Add new site > Import an existing project.
6. Connect GitHub and select `collegio-website`.
7. Build command: leave blank. Publish directory: `/` (repository root).
8. Deploy. Netlify will provide a free `*.netlify.app` address.
9. You can update the website later by editing files in GitHub and pushing changes.

Alternative: Vercel can also host static sites on its free plan. Check current plan limits and terms.

## 3. Connect student enquiries to Google Sheets
1. Create a Google Sheet called `COLLEGIO Student Enquiries`.
2. Rename the first tab to `Student Enquiries`.
3. Open Extensions > Apps Script.
4. Copy the contents of `google-sheets/Code.gs` into the Apps Script editor and save.
5. Select Deploy > New deployment > Web app.
6. Set Execute as: Me. Set access to: Anyone. Deploy and complete Google's authorisation.
7. Copy the Web app URL.
8. Open `script.js` and replace the empty string in `GOOGLE_SCRIPT_URL` with the URL, keeping the quotes.
9. Upload the updated `script.js` to GitHub. Netlify will redeploy automatically.
10. Test using a sample enquiry and confirm a new row appears in the sheet.

Important: the Apps Script endpoint is public so anyone who obtains the URL can submit data. Use it only for basic enquiry information, do not collect passwords, identity documents or sensitive data, and review submissions regularly. For production, add spam protection, stronger validation, a privacy notice and access controls.

## 4. Before public launch
- Replace the placeholder partnership email `partnerships@collegio.in` with your real monitored email.
- Add your real phone/WhatsApp contact only after choosing the business number.
- Add a proper privacy policy and terms page.
- Verify all college, fee, accreditation and admission information before publishing it.
- Do not claim a college is approved/accredited unless the relevant official source confirms it.
- Ask for consent before contacting students and limit access to enquiry records.

## 5. What this first version does not yet include
- Live college database or automatic college search.
- Student login and application tracking.
- Staff/admin login dashboard.
- Payment collection.
- Automated WhatsApp/SMS.
These can be added in later phases. Free services have usage limits and their terms can change.
