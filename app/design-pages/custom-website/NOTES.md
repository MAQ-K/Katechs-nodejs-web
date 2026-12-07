# Custom website page design

View: `/lab/pages/custom-website/` (dev only).
Content: `content/Website-Services/Website-Custom/katechs-custom-website_1.html`, word for word, in `data.js`.
Layout: the owner-approved wireframe `new-design-system/wireframes/custom-website/02-proposal.html` (round 2).

## Files
- `index.js`: site navbar + shared top (`../service-top.js`, 3-level breadcrumb) + sub-nav (9 pills) + 10 sections
  + footer. Title, meta and JSON-LD from `data/content-new/web-design-custom-website.js`; `noindex` (design copy).
- `data.js`: all text. `styles.js`: `.cw-*`, on top of the hub's base layout (`../hub/styles.js`) and the shared
  patterns (`../patterns.js`). `sections/`: one file per section; `Draw.js` = the drawn stand-ins.
- أعمالنا reuses the hub's carousel section (`../hub/sections/Work.js`, now takes its heading as a prop).

## R1 · 2026-12-06 (owner: wireframe round 2 "good"; أعمالنا = carousel; "don't show" ر.س; "y" to a form)
- S1 shared top. S2 versus: our column a raised white tile with a drawn page, WordPress = 3 faded template pages;
  on phones one card per option with the criteria as small labels.
- S3 types: side title; 3 numbered rows with chip + own drawing. Pattern: grid lines.
- S4 system: **the page's navy section** (light dashed grid). Split white tile; drawn booking calendar, one slot
  turns cyan in view.
- S5 packages: ج.م only, 3 plans (Plus raised, cyan edge, mustard badge), each draws its size; 4th plan = wide
  strip with a drawn control panel. "كل المواصفات" opens the full list.
- S6 standards: side title + phone that loads the site in view (bar fills, page appears). Pattern: dot block.
- S7 process: line fills in view, the 4 step drawings appear one by one. Pattern: plus marks.
- S8 carousel. S9 why: text + rating tile, pattern nested squares. S10 FAQ (+ guide link). S11 #quote: white tile
  with text + WhatsApp | a short form.
- Every "#quote" / "#packages" link glides. Reduced motion: everything shown, no movement.

Changed from the source (owner decisions):
- One currency: no ج.م / ر.س switch. FAQ 1: "و999 ر.س في السعودية والخليج" removed; FAQ 8: "، وتظهر لك
  الأسعار بالريال السعودي" removed.
- The 3 empty project cards → the real-project carousel.
- The CTA's "اطلب عرض سعر" button (source href "[نموذج طلب عرض السعر]") → a form. **Form labels are a Manager
  draft** (reused from the SEO form where they fit): الاسم، رقم الجوال أو واتساب، البريد الإلكتروني، الباقة
  (the plan names + "نظام مخصص" + "لم أحدد بعد")، نبذة عن نشاطك. No endpoint yet: submit does nothing.

Checked: text script (all 192 data strings render), screenshots 1440×900 per section and 390×844.

## Open
- Content placeholders: [عدد] mail accounts, [المدة] delivery and support, [تكلفة التجديد], [مدة الرد], [التاريخ],
  [المتوسط] / [العدد] rating, the Google profile link, the 2 blog links (/blog/[رابط المقال]).
- The form needs an endpoint (same as the SEO form). Owner to confirm the draft labels.
- Visuals needed: `docs/visuals/NEEDED.md` → "Custom website".

## R2 · 2026-12-06 (owner edits)
- Backgrounds were too plain (both pages): `pat-bold` on `<main>` draws the patterns stronger (`../patterns.js`), and
  more sections carry one: S2 dots, S3 grid, S4 navy dashed, S5 plus marks, S6 dots, S7 plus marks, S9 squares.
  The carousel, FAQ and quote stay plain.
- Example chips (S3): rectangles (8px corners) instead of pills.
- S4: the slot grid is replaced by a drawn booking app (navy window bar, client list, a week of appointments; a new
  cyan appointment drops in on view).
- S6 standards: each one is a tile with a light simple border.

## Responsive pass — 2026-12-07 (planner T-065…T-068)
Checked by `app/scripts/responsive-check.mjs` (360/390/768/1024: sideways overflow, text < 14px, taps < 44px, stretched images) + screenshots. No sideways overflow at any size.
- Shared kit (`./styles.js`, used by every web-services page + hosting/app/marketing): plans two per row on tablet, an odd last plan centred; "كل المواصفات" 44px on touch.
- `../online-store/styles.js`: .os-plans stays two per row down to 576 (salla + store).
