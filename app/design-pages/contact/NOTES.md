# Contact — design notes

View: `/lab/pages/contact/`. Text: `./data.js`. Shared shell and styles: `../company/`.
The live `/contact/` page is untouched.

## R1 — 2026-12-07 (owner: recreate content, design, responsive; quick, no wireframes)
- Hero, contact ways beside the real form (`/api/contact`, same reCAPTCHA key as today), 4 quick questions.
- Uses the footer's number +20 155 508 5828 and sales@katechs.com.
- Checked at 1440 and 390: no sideways overflow.

## Open
- reCAPTCHA shows "Invalid key type" (today's contact page too): the form cannot be sent until the key is replaced.
- Today's contact page links WhatsApp to +966 549 662 384, shows +20 102 399 2840 and mails sales@Knoztech.com. The new page uses neither: confirm.
- Confirm "reply within 24 hours".
- Server-side captcha check and escaping (T-037, T-038).
