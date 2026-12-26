# Lead capture: Google Sheet + Apps Script

The website's lead form posts each lead to a Google Apps Script web app. The
script checks the lead, adds a row to a Google Sheet with status "New", emails
the care team, and only then answers `{ "ok": true }`. The website shows its
thank-you message only after that answer.

## One-time setup

1. Create a Google Sheet (for example "Health Cross leads") in the account
   that should own the leads.
2. In the sheet: **Extensions → Apps Script**. Replace the contents of
   `Code.gs` with [`lead-capture.gs`](lead-capture.gs) and save.
3. **Project Settings → Script properties → Add script property**:
   - `NOTIFY_EMAIL`: the care team's address (several: comma-separated).
4. **Deploy → New deployment → type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy, approve the permissions it asks for (Sheets and sending email),
     and copy the **Web app URL** (ends in `/exec`).
5. Open that URL in a browser. It should show
   `{"ok":true,"service":"health-cross-leads"}`.
6. Give the URL to the website build as `VITE_LEAD_ENDPOINT`:
   - Live site (GitHub Actions): GitHub → repository → **Settings → Secrets
     and variables → Actions → Variables → New repository variable**,
     name `VITE_LEAD_ENDPOINT`, value the `/exec` URL.
   - Netlify preview: Site configuration → Environment variables, same name.
   - Local testing: a `.env.local` file with
     `VITE_LEAD_ENDPOINT=https://script.google.com/macros/s/…/exec`.

   Until it is set, the website shows call and WhatsApp buttons in place of
   the form, so no visitor can fill in a form that cannot save.

The URL is not a secret (it is visible in the page, like any form action). The
script validates every request, ignores the honeypot field, drops repeat
submits of the same number and service within two minutes, and stores every
value as plain text so nothing can run as a spreadsheet formula.

## Changing the script later

Edit `Code.gs`, then **Deploy → Manage deployments → edit (pencil) → Version:
New version → Deploy**. Editing an existing deployment keeps the same URL;
"New deployment" would create a new URL that the website does not know.

## Columns

Received at · Status · Lead ID · Name · Mobile · Area · Service · Question ·
Answer · Page URL · Page path · gclid · gbraid · wbraid · utm_source ·
utm_medium · utm_campaign · utm_term · utm_content · Submitted at (browser)

Work the Status column by hand (New → Called → Booked, and so on).
