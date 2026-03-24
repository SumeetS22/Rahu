# Apply Now form — Google Sheets + email (info@rahubusiness.com)

The contact page (`/contact`) submits to `/api/apply`, which:

1. **Appends a row** to your Google Sheet (via Apps Script webhook).
2. **Emails you** at `ADMIN_EMAIL` with the full submission.
3. **Emails the applicant** a confirmation from your business address.

---

## What you must do (one-time)

### A) Google Sheet + Apps Script (saves every application)

1. Create or open a Google Sheet.
2. In **row 1**, put these headers (columns A–J):

   `Timestamp` | `Name` | `Email` | `Phone` | `City` | `Company` | `Industry` | `Website` | `Primary Goal` | `Message`

3. In the Sheet, go to **Extensions → Apps Script**.
4. Delete the default code and paste everything from **`scripts/google-apps-script-ApplyForm.gs.txt`** in this project.
5. Click **Save** (disk icon).
6. Click **Deploy → New deployment →** (gear) **Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
7. Click **Deploy**, authorize, then **copy the Web App URL** (ends with `/exec`).

### B) Hostinger email (send from info@rahubusiness.com)

1. In Hostinger, open **Email** for `rahubusiness.com` and confirm the mailbox **`info@rahubusiness.com`** exists and you know its **password**.
2. On your computer, create **`.env.local`** in the **Rahu project root** (same folder as `package.json`). You can copy **`.env.example`** and rename. **Never commit `.env.local`** (it is gitignored).
3. Paste and fill in:

```env
# Google Sheets (paste URL from step A7)
GOOGLE_SCRIPT_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec

# Where you receive notifications (your team inbox)
ADMIN_EMAIL=info@rahubusiness.com

# Hostinger SMTP (sends from info@rahubusiness.com)
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@rahubusiness.com
SMTP_PASS=your_mailbox_password_here
SMTP_FROM=info@rahubusiness.com
```

4. Restart the dev server (`npm run dev`) or redeploy after changing `.env`.

### C) Production (Vercel / Hostinger Node)

Add the same variables in your host’s **Environment Variables** UI.

---

## Alternative: Resend instead of SMTP

If you prefer [Resend](https://resend.com) (verify domain `rahubusiness.com` there):

```env
GOOGLE_SCRIPT_WEBHOOK_URL=...
ADMIN_EMAIL=info@rahubusiness.com
RESEND_API_KEY=re_xxxxx
RESEND_FROM_EMAIL=info@rahubusiness.com
```

The API uses **SMTP first** if `SMTP_USER` and `SMTP_PASS` are set; otherwise it uses **Resend**.

---

## Troubleshooting

| Issue | What to check |
|--------|----------------|
| **“Server email is not configured” / 503** | Create a file named **`.env`** or **`.env.local`** in the **project root** (same folder as `package.json`). Copy from `.env.example` and set `SMTP_USER`, `SMTP_PASS`, and `GOOGLE_SCRIPT_WEBHOOK_URL`. **Restart** `npm run dev` after saving `.env`. |
| Sheet not updating | Web App URL in `.env`, deployment “Anyone”, script saved from **Sheet** (Extensions → Apps Script). |
| Emails not sending | SMTP password, port 465, `SMTP_FROM` matches mailbox. |
| Need forms to save to Sheet only (no email yet) | Set `ENABLE_SHEETS_ONLY_FALLBACK=true` in `.env` **and** ensure the Google Script webhook works. Add SMTP later and remove this line. |

---

## Security

- Keep `.env` private.
- Rotate the mailbox password if it is ever exposed.
