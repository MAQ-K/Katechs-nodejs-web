# SEO page design

View: `/lab/pages/seo/` (dev only).
Content: quote V2, word for word, in `data.js` (source `content/SEO-Services/V2/katechs-seo-quote.html`).
Layout: the owner-approved wireframe `new-design-system/wireframes/seo/02-proposal.html`.

## Files
- `index.js`: the page. Site navbar (navy) + 11 sections + site footer. Title, meta and JSON-LD come from the
  team's generated page (`data/content-new/seo-v2-quote.js`); `noindex` while it is a design copy.
- `data.js`: all text. `{…}` = mustard mark, `[…](href)` = a link from the source. `rich.js` renders them.
- `styles.js`: layout, scoped `.seo`; tokens and components from `../system.js` (`.eds-*`).
- `sections/`: one file per section, same order as the source.

## R1 · 2026-12-05
Built from the wireframe on the design system:
- Ground `#F2F2F2` / band `#E9E9E9` alternate; white raised tiles only for the services panel, testimonial,
  report sheet, FAQ rows and the form. Text lists elsewhere, no boxes.
- Cyan buttons with navy text; one mustard mark per title; mustard step and service numbers.
- Services: list + panel on desktop (arrow keys work); on phones every service is its own tile.
- Before/after slider works (drag). Video slots show a play button only; there are no video files yet.
- Checked: every text piece of the source is in the rendered page (script); no sideways scroll at 1440
  and 390.

Changed from the wireframe:
- S8: the grey bars beside each report row were dropped. They would read as fake data.
- S10: FAQ rows use the design system's white FAQ tiles (the wireframe had plain divider lines).

## R2 · 2026-12-05: interactions + drawn visuals (owner: "add some interactives and visuals where needed")
All drawn in code: no invented copy, no fake numbers, no icons. All respect reduced motion.
- S1 hero: `sections/SearchRise.js` fills the empty slot. A search page drawn as lines; "your" result (cyan)
  climbs from 4th to 1st and loops. Stand-in until Quill decides the real visual.
- S3: `sections/SeoVsAds.js`, two lines that draw on scroll: ads stop when spending stops, SEO keeps rising
  (the content's own point). Legend words السيو / الإعلانات are terms already on the page. No axes, no numbers.
- S4: the chosen service slides in.
- S5: the before/after slider moves once by itself when it first comes into view (hint that it drags).
- S6: the timeline line fills and the steps light up as you scroll.
- S9: click the back screenshot to bring it to the front.
- S10: FAQ answers open with a smooth height animation (text stays in the HTML).
- Whole page: fade-up on scroll (`useReveal.js`, below the first screen only) and a cyan reading-progress
  bar at the very top.
- Fixed: the side-column widths were inline styles and broke phones; now desktop-only classes.

## Open
- Hero: the new visual slot (not in the content). Quill decides what it shows.
- Placeholders from the content team: the 3 cases, the before/after images, the testimonial, the 2 GEO
  screenshots, the 2 videos, the FAQ "last updated" date.
- The quote form has no endpoint (the content team's form doesn't either). Submit does nothing yet.
