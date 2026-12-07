# Salla store page design

View: `/lab/pages/salla-store/` (dev only).
Content: `content/Website-Services/Salla-Store/katechs-salla-store.html`, word for word, in `data.js`.
Layout: the owner-approved wireframe `new-design-system/wireframes/salla-store/02-proposal.html` ("confirmed").

## Files
- `index.js`: site navbar + shared top (3-level breadcrumb) + sub-nav (7 pills) + 9 sections + footer. Title, meta and
  JSON-LD from `data/content-new/web-design-salla-store.js`; `noindex` (design copy).
- `data.js`: all text. `styles.js`: `.sl-*` on top of the hub, patterns, custom page and online store CSS.
- `sections/`: Reasons (S2), Offer (S3). The plans section is the online store page's (`../online-store/sections/
  Plans.js`, now takes `data`); Hero, Process, Why, FAQ, Quote are the custom page's; أعمالنا = the hub carousel.
  New drawing `account` added to `../custom-website/sections/Draw.js`.

## R1 · 2026-12-07 (owner: "confirmed")
The page's idea: **we hand it over ready** (hero: "جاهز للبيع من اليوم الأول").
- S2 4 numbered reasons + a drawn merchant app on a phone (sales bars, orders); a new order drops in. Pattern: dots.
- S3 one drawn store in 3 numbered layers (look / products / payment + shipping) that fill in order; the 3 items as
  numbered rows + chips. Pattern: grid.
- S4 2 plans, neither raised: launch = one ready store, advanced = store + campaign banner + loyalty card; no price.
  Pattern: plus marks.
- S5 **the page's navy section**: the timeline (account in your name / theme / products + payment / training).
- S6 carousel. S7 why, squares. S8 FAQ. S9 white tile + form.

Changed from the source (owner decisions): one currency (no switch; FAQ 1's "في مصر و1,499 ر.س في السعودية والخليج"
removed); the 3 empty project cards → the carousel; the CTA button → the form (labels = Manager draft; plans:
إطلاق متجر سلة / متجر سلة متقدم / لم أحدد بعد; no endpoint yet).

Checked: text script (all 112 data strings render), screenshots 1440×900 per section and 390×844.

## Open
- **Currency:** Salla is a Saudi platform (FAQ 5 says so), yet the page shows ج.م only. Kept ج.م (standing rule);
  owner to say if this page should be the ر.س exception.
- Placeholders: [عدد] products and mail accounts, [المدة], [مدة الرد], [التاريخ], rating numbers + Google link, the blog link.
- Form endpoint; owner to confirm the draft labels. Visuals: `docs/visuals/NEEDED.md` → "Salla store".
