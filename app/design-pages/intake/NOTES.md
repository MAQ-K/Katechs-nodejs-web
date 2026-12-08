# Intake forms (one per service)

Owner, 2026-12-08: "form for each service: what we need to know from the client before the purchase… I want it finished."
Planner T-070.

## What it is
- One component, `IntakeForm.js`, in steps: **1 your details** (name, phone, email, company), then **2–3 steps of the
  service's own questions**. Pills for choices (one tap, no selects), a thin progress line, back/next.
- Questions per service: `questions.js` (the one source; the API reads it too, so the email uses the same labels).
  A question can show only after another answer (`show`), e.g. "current site link" only if "yes, move my site".
- Sends to `pages/api/order.js` → one email per request to `ORDER_TO` (default sales@katechs.com), reply-to = client.
- Where: the `#quote` tile of the 9 service pages: custom-website, online-store, salla-store, wordpress,
  app-development, digital-marketing, hosting (shared `custom-website/sections/Quote.js`), seo (own Quote: the
  content team's fields kept word for word as step 2), emails-new (the team's form is hidden and the intake form put in
  its place, `EmailIntake` in `emails-new/index.js`; the page's own field set is kept in the questions).
- The plan question uses each page's own package list (`quote.form.plan.options`).

## Protection (T-037 / T-038 / T-064)
- reCAPTCHA **v3, invisible** (`recaptcha.js`). The site key fails in the v2 checkbox with "Invalid key type", which is
  what a v3 key does there. The design contact form (`contact/Form.js`) uses it too now.
- Server (`utils/formGuard.js`): honeypot field, 5 requests / 10 min per IP per form (100 in dev), values cleaned and
  HTML-escaped, required/email/phone checked. reCAPTCHA is verified only when `RECAPTCHA_SECRET_KEY` is set.
- `api/contact.js` and `api/web.js` got the same cleaning/escaping/limit (the old live forms send no token, so the
  captcha is checked there only when a token is sent).

## Needs the owner (production)
1. Approve the Arabic questions (new copy, written by the Manager) — read them in `questions.js` or on the pages.
2. Server env: `SENDGRID_API_KEY` (rotated, T-004), `RECAPTCHA_SECRET_KEY` (the secret of the same v3 key, with
   katechs.com in its domains), optional `ORDER_TO` / `ORDER_FROM` (FROM must be a verified SendGrid sender).
3. If the key turns out NOT to be v3: create a v3 key, set `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` + the secret.

## Rounds
- R1 2026-12-08: built and checked: all 9 forms walked through to "sent" at 1440 and 390 (dev, no SendGrid key = the
  API logs the email instead of sending). Fixed on the way: the email page's form reset hid the design system (the
  EDS CSS is emitted again inside the portal); submit locked until the page is hydrated (an early click sent a GET
  with the answers in the URL).
