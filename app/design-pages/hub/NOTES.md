# Web services hub design

View: `/lab/pages/hub/` (dev only).
Content: hub v2, word for word, in `data.js` (source `content/Website-Services/Website-Section-Hub/katechs-hub-v2.html`).
Layout: the owner-approved wireframe `new-design-system/wireframes/hub/02-proposal.html` (services round 2).

## Files
- `index.js`: the page. Site navbar (navy) + shared top + sub-nav + 11 sections + site footer. Title, meta and
  JSON-LD come from the team's generated page (`data/content-new/web-design-hub.js`); `noindex` while it is a
  design copy. Holds the currency state (ج.م / ر.س) for every price.
- `data.js`: all text. `{…}` = mustard mark, `[…](href)` = a link from the source. Rendered by `../seo/rich.js`.
- `styles.js`: layout, scoped `.hub`; tokens and components from `../system.js` (`.eds-*`), the top from
  `../service-top.js`. Reveal-on-scroll reuses `../seo/useReveal.js`.
- `sections/`: one file per section, same order as the source. `Buy.js` = price + button, shared by the 4 services.

## R1 · 2026-12-06 (owner: "I like it, do it as a full design, add the services to the navbar")
- S1 shared service top (photo band + breadcrumb pill + hero text), then the sticky sub-nav. **One pill per
  service** (موقع مخصص, ووردبريس, متجر إلكتروني مخصص, متجر سلة) between "خدمات تصميم المواقع" and "لماذا كاتكس".
- S2 أعمالنا: the live hub's cover-flow carousel (`components/Sections/CoverflowCarousel`, slides from
  `data/services/data.js` projects), autoplay 4s, drag, click the centre one to open it large.
- S3 intro: title, lead, currency switch (changes all 4 prices), the "included" line, an index 01–04 that
  glides to each service.
- S3.1–3.4: one screen per service, each with its own idea:
  - 01 custom: build line 1→2→3 beside a drawn laptop + phone; the wireframe fills into a finished site in view.
  - 02 WordPress: drawn control panel with the 3 ticks pinned as callouts (a list under it below 1280px).
  - 03 custom store: drawn shop shelf, the 3 ticks as stops on a journey path that draws itself; price at the end.
  - 04 Salla: drawn phone store + "ready to sell" checklist that ticks itself one by one; biggest price.
- S4 why: 4 numbered rows + white rating tile, logos as a plain row, office line under a divider.
- S5 audit: checks as rows + white report sheet; the bars (content's own "أرقام توضيحية") fill in view.
- S6 FAQ: title fixed on the side, design-system FAQ rows. S7 CTA: white tile.
- Every in-page link glides (shared `useHeroGlide`). Reduced motion: no animation, everything shown filled.

Drawn stand-ins: the 4 service images are `[صورة …]` placeholders in the content. They are drawn in code (no
text, no numbers) and carry the placeholder as their aria-label until real project images arrive.

Changed from the source: WhatsApp buttons link to the site number (the source has "#"), as on the email page.

Checked: text script (every source piece renders, except the image placeholders = aria-labels and the 5
`[مشروع]` slots = the real carousel); screenshots at 1440×900 per section and 390×844.

## Open
- Real images for the 4 services, Google rating + count, logos, support duration, delivery times, reply time,
  FAQ update date (content placeholders).
- Where "اطلب عرض سعر", "احجز تحليلاً مجانياً", "اقرأ التقييمات على جوجل", "موقعنا على الخريطة" go (source "#").
- Should the main site navbar dropdown "مواقع ويب" also list the 4 services? (today: the old 3 pages)

## R2 · 2026-12-06 (owner edits)
- **One currency:** the ج.م / ر.س switch is removed; every price shows ج.م only (owner: "keep it as one").
  Note: FAQ answer 3 still says "ويمكنك تغيير العملة من زر الأسعار" (content text, not changed: owner to decide).
- **WordPress:** the "02" now sits beside the title instead of above it (less height).
- Fix: the store price's "ج.م" no longer drops to its own line.

## R3 · 2026-12-06 (owner: "the page is a little bit plain" → after 3 trials: "mix, few dots, the navy we have,
like blueprint but simple, no glow or gradient, some sections yes some no"; reviewed patterncraft.fun)
- Shared patterns in `../patterns.js` (reused by the other pages): flat navy line drawings, no colour gradients.
- Hub: services intro = a small dot block; 01 custom = grid lines on the visual side; 03 store = plus marks in a
  corner; why = nested squares cut by the corner; audit = **dark navy section** with light dashed grid. Work,
  02, 04, FAQ, CTA stay plain. `?pat=0` = compare without.
