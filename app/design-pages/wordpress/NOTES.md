# WordPress page design

View: `/lab/pages/wordpress/` (dev only).
Content: `content/Website-Services/WordPress-Web-Store/katechs-wordpress.html`, word for word, in `data.js`.
Layout: the owner-picked wireframe `new-design-system/wireframes/wordpress/02-proposal.html`.

## Files
- `index.js`: navbar + shared top + sub-nav (8 pills) + 9 sections + footer. Title/meta/JSON-LD from
  `data/content-new/web-design-wordpress.js`; `noindex` (design copy).
- `data.js`: all text. `styles.js`: the WordPress-only parts (`.wp-*`).
- Own sections: `Reasons.js` (S2), `Types.js` (S3), `Standards.js` (S5). The rest are the custom page's sections fed
  with this page's data (Hero, Packages, Process, Why, Faq, Quote) + the hub's carousel. Those custom sections now
  take a `data` prop (default = the custom page's data), so the custom page is unchanged.

## R1 · 2026-12-06 (owner picked the proposal: "this")
The page's idea: "you manage it yourself".
- S2 why WordPress: 4 numbered reasons | drawn Arabic control panel; in view a new page slides into its list.
- S3 what we build: 3 columns, no boxes, each with its drawing (company / news / WooCommerce store). Grid lines.
- S4 packages: ج.م only; 3 plans, الاحترافية raised; sizes: a stack / AR + EN pages / a store.
- S5 standards: **navy section**; drawn plugin list, only 3 of 6 switches turn on in view. Light dashed grid.
- S6 process: timeline; step 4 = the control panel with a cursor (training). Plus marks.
- S7 carousel. S8 why + rating tile (squares). S9 FAQ. S10 #quote with the short form.

Changed from the source (owner rules from the custom page): one currency (no switch; FAQ 1 loses "في مصر و2,499
ر.س في السعودية والخليج"); the 3 empty project cards → the carousel; the CTA gets the form (Manager-draft labels).

Checked: text script (all 150 data strings render), screenshots 1440×900 per section and 390×844.

## Open
- Placeholders: [عدد] products and mail accounts, [المدة], [تكلفة التجديد], [مدة الرد], [التاريخ], rating, Google
  profile link, the blog link. Form endpoint.
- Visuals: `docs/visuals/NEEDED.md` → "WordPress".

## R2 · 2026-12-06 (owner: plain backgrounds, both pages)
- `pat-bold` (stronger patterns) + more sections with one: S2 dots, S3 grid, S4 plus marks, S5 navy dashed,
  S6 plus marks, S8 squares. Chips are rectangles now (shared with the custom page).
