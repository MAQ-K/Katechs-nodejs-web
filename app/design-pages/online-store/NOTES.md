# Custom online store page design

View: `/lab/pages/online-store/` (dev only).
Content: `content/Website-Services/Store-Online-/katechs-online-store.html`, word for word, in `data.js`.
Layout: the wireframe `new-design-system/wireframes/online-store/02-proposal.html` (R2: S2 without the table).

## Files
- `index.js`: site navbar + shared top (`../service-top.js`, 3-level breadcrumb) + sub-nav (8 pills) + 10 sections
  + footer. Title, meta and JSON-LD from `data/content-new/web-design-online-store.js`; `noindex` (design copy).
- `data.js`: all text. `styles.js`: `.os-*`, on top of the hub base, the shared patterns and the custom page's parts.
- `sections/`: Paths (S2), Journey (S3), Plans (S4), Standards (S5). Hero, Process, Why, FAQ and Quote are the custom
  page's sections fed with this page's data; أعمالنا = the hub's carousel. New drawings (platform, plugins, trio,
  linked, first) were added to `../custom-website/sections/Draw.js`; Process got a `pattern` prop.

## R1 · 2026-12-06 (owner: "I don't like the table idea, just this edit, then continue")
The page's idea: **the order's journey** (hero: "من صفحة المنتج حتى وصول الطلب").
- S2 three ways to sell: one row each, leading with who it suits ("يناسب"), the other 4 criteria as small facts. Ours a
  raised white tile; Salla / WordPress quiet rows. Pattern: dots.
- S3 one dashed line, 3 stations (store front / admin with the new order / payment-shipping-stock links). In view a
  mustard order mark travels from station 1 to 3 and the new order drops into the list. Pattern: grid.
- S4 2 plans, neither raised; basic draws one store, advanced a store linked to branches; no price on advanced.
  Pattern: plus marks.
- S5 the page's navy section: drawn phone checkout (pay button fills in view) + 6 bordered tiles.
- S6 timeline, no pattern (brief / 3 screens / store + payment / first order). S7 carousel. S8 why, squares.
  S9 FAQ + guide link. S10 white tile + form.

Changed from the source (owner decisions): one currency (no switch; FAQ 1's "في مصر و7,999 ر.س في السعودية والخليج"
removed); no table (its head "المعيار" not shown); the 3 empty project cards → the carousel; the CTA button → the form
(labels = Manager draft; plans: المتجر الأساسي / المتجر المتقدم / لم أحدد بعد; no endpoint yet).

Checked: text script (all 149 data strings render), screenshots 1440×900 per section and 390×844.

## Open
- Placeholders: [عدد] products and mail accounts, [المدة], [البوابات المدعومة في مصر والسعودية], [تكلفة التجديد],
  [مدة الرد], [التاريخ], rating numbers + Google link, the 2 blog links.
- Form endpoint; owner to confirm the draft labels. Visuals: `docs/visuals/NEEDED.md` → "Custom online store".
