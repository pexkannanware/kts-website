# Enquiry form → Google Sheet

The website's enquiry form (on `/contact`, `/corporate-training`, the course pages and
anywhere else `EnquirySection` appears) saves each submission to the **All Leads** tab of
one Google Sheet. Every row has `KTS Website` in the `Source` column.

Columns, in this order (the script fills them by position, so don't reorder them):

`Timestamp | Source | Name | Organization | Institution Type | Email | Phone | Message | Page | Interested In | Preferred Format | Contact Time`

- **Organization**: filled in only when the visitor picks "Company / HR representative" or
  "Institution representative".
- **Institution Type**: the visitor's answer to "I am a" (for example *Fresh graduate (0–2
  years' experience)*).
- **Interested In**: the programme they chose.
- **Page**: the full URL of the page they submitted from.
- **Preferred Format** and **Contact Time**: the two preference dropdowns.

The visitor's browser sends each submission directly to a small Google Apps Script web app
([Code.gs](Code.gs)) attached to the sheet. If that request fails, the form opens the
visitor's email app addressed to info@ktsfinishingschool.com (or `NEXT_PUBLIC_CONTACT_EMAIL`
if set), so the enquiry still reaches you.

---

## One-time setup (about 10 minutes)

Use the Google account that should own the enquiries, ideally a company account rather than
a personal one. The script runs as that account.

### 1. Create the sheet

1. Go to <https://sheets.new> and name the sheet, for example **KTS Website Enquiries**.
2. Under **File → Settings**, set the time zone to **(GMT+05:30) India Standard Time** so
   timestamps appear in IST.

You don't need to create the tab. The script creates it.

### 2. Add the script

1. In the sheet, open **Extensions → Apps Script**.
2. Delete everything in `Code.gs` and paste in the full contents of
   [`integrations/google-sheets/Code.gs`](Code.gs) from this repository.
3. Optional: to get an email for every new enquiry, set
   `var NOTIFY_EMAIL = 'info@ktsfinishingschool.com';` near the top.
4. Click **Save** (the disk icon).

### 3. Create the tab and test it

1. In the function dropdown at the top of the editor, select **`setup`** and click **Run**.
2. Google asks you to authorize the script: **Review permissions** → pick the account →
   **Advanced** → **Go to (project name) (unsafe)** → **Allow**. You see this warning
   because you wrote the script yourself and Google hasn't verified it. It only gets access
   to this sheet (and, if you set `NOTIFY_EMAIL`, permission to send email).
3. Go back to the sheet. It now has an **All Leads** tab with a bold header row. You can
   delete the empty default `Sheet1`.
4. Optional: run **`testSubmission`**. A test row appears in **All Leads**; delete it
   afterwards.

### 4. Deploy it as a web app

1. Click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Fill in:
   - **Description:** `Website enquiries`
   - **Execute as:** **Me** (the sheet owner)
   - **Who has access:** **Anyone**. This is required, because website visitors aren't
     signed in to Google. It lets anyone send a form submission to the script. It does not
     let anyone read the sheet.
4. Click **Deploy** and copy the **Web app URL**. It looks like
   `https://script.google.com/macros/s/AKfy…/exec`.
5. Check it: open the URL in a browser. You should see
   `{"ok":true,"service":"kts-leads",…}`.

### 5. Connect the website to the web app

Store the URL as **`NEXT_PUBLIC_LEADS_ENDPOINT`**. The build bakes it into the site, so
you need to rebuild and deploy after setting or changing it.

- **Production (GitHub Actions):** in `pexkannanware/kts-website` on GitHub, go to
  **Settings → Secrets and variables → Actions → Variables → New repository variable**.
  Set the name to `NEXT_PUBLIC_LEADS_ENDPOINT` and the value to the web app URL. Then push
  to `main`, or run **Actions → Deploy to DigitalOcean → Run workflow**.
- **Local development:** add `NEXT_PUBLIC_LEADS_ENDPOINT=https://script.google.com/macros/s/…/exec`
  to `.env.local` and restart `npm run dev`.
- **Manual Docker build:** `NEXT_PUBLIC_LEADS_ENDPOINT=… docker compose up -d --build`.

The URL can't be kept secret: it ends up in the site's JavaScript, where anyone can read
it. That's expected. See "Spam" below for how junk submissions are handled.

### 6. Check it end to end

Submit the form on the live site with test details (name it "TEST … delete me"). It should
show a "Thank you" message without opening your email app, and a row should appear in
**All Leads**. Delete the test row.

---

## Changing the script later

After you edit `Code.gs`, the live web app keeps running the old version until you deploy
the new one:

**Extensions → Apps Script → paste the code → Save → Deploy → Manage deployments →**
pencil icon on the existing deployment **→ Version: New version → Deploy**.

Use this route to keep the same URL. **New deployment** creates a new URL, which you would
then have to update in `NEXT_PUBLIC_LEADS_ENDPOINT` and rebuild the site.

To add a column, add it to the **end** of `HEADERS`, `LIMITS` and the `row` in `Code.gs`.
The script adds the new header cell to the existing tab automatically.

## Validation

The form checks its fields in the browser before sending, using the shared rules in
[`src/lib/validation.ts`](../../src/lib/validation.ts). Errors appear under each field when
the visitor leaves it, and on submit the first invalid field gets focus.

- **Full name:** required, 2–100 characters, letters only (any language), plus spaces, `.`, `'` and `-`.
- **Email:** required; must look like `name@domain.tld`.
- **Mobile:** required on this form; 7–15 digits, with `+`, spaces, `-`, `.` and brackets allowed.
- **Organisation:** optional, shown only for company/institution representatives; 2–200 characters if given.
- **Message:** optional, at most 2,000 characters.
- **I am a / Programme / Format / Contact time:** must be one of the listed options.
- **Consent:** the checkbox must be ticked.

The script re-checks the name, email and phone, because anyone can send to its URL directly.

## Spam

- The form contains a hidden `website` field that people never see. Bots that fill it in
  are told the submission succeeded, but nothing is saved.
- The script rejects submissions without a name, with an invalid email or phone number, or
  with a source not listed in `SOURCES`. Long values are shortened.
- Values that start with `=`, `+`, `-` or `@` are saved as plain text, so a submission
  can't run a formula in the sheet.
- Flood limits (set at the top of `Code.gs`):
  - An identical resubmission within 5 minutes (for example a double click) is saved once.
  - At most 5 submissions per email address per hour.
  - At most 60 submissions per hour in total.

  A refused submission makes the website open the visitor's email app instead, so a real
  person can still reach you.

If spam still gets through, the next steps are a CAPTCHA (for example Cloudflare Turnstile)
or Google Forms.

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| The form always opens the email app | `NEXT_PUBLIC_LEADS_ENDPOINT` was empty at build time. Set it (step 5) and redeploy. |
| Email app opens and no row appears | The script returned an error. Open Apps Script → **Executions** to see it. Check that **Who has access** is **Anyone**. |
| Browser shows a Google sign-in page for the URL | **Who has access** isn't **Anyone**. Edit the deployment. |
| Script changes have no effect | Deploy a new version (see "Changing the script later"). |
| Timestamps are in the wrong time zone | **File → Settings → Time zone** in the sheet. |
