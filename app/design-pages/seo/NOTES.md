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

## R3 · 2026-12-06: the shared service-page top (owner: the email page's top 2 sections go on every service page)
Owner chose "add above the SEO hero" (the SEO hero + its visual stay). From `../service-top.js`:
- `ServiceTopBand`: the email hero's photo + navy wash + bottom arc, short, with the breadcrumb pill only
  (so the page keeps one H1; the crumb left the SEO hero).
- `ServiceSubNav`: sticky sub-nav (ContentPage's own SubNav), one pill per section = its eyebrow; click glides.
- hero links to a section ("احجز استشارة مجانية 20 دقيقة" → #quote) glide there too.
- SEO hero no longer sits under the navbar; it and the full-screen sections fill the screen under navbar +
  sub-nav (`--wsv-nav-h` 172px desktop).
Checked: screenshot at 1440. Phone width not checked (headless Chrome won't go below ~500px).
- **R3b, same day (owner: "add the needed content in it and change the old hero content"):** the photo band
  is now the hero (`sections/Hero.js` → `ServiceTopBand` with the hero text: crumb, H1, sub, 2 buttons, trust),
  like the email page. The old split hero became `sections/Intro.js`: the source's intro paragraph (moved up
  from the top of S2) beside the SearchRise visual, like the email page's 2nd section. No text added or
  removed: script check, every string in data.js renders (only the form placeholder is an attribute).
- **R3c, same day (owner: "keep the old hero same look but change data", data = "reuse source text only"):**
  `Intro.js` is back to the old hero's look (split: title, sub, 2 buttons | SearchRise). Title (h2, 34px) =
  the intro paragraph's 1st sentence, sub = the rest; the hero's 2 buttons (they glide too); no trust lines.
- **R3d, same day (owner: "this is not the old hero section look" → "exact old look, new text"):** `Intro.js` uses
  the old hero's exact markup and styles (54px `.eds-hero` with a mustard mark on "شركة SEO", sub, 2 buttons,
  trust lines with dividers = the hero's 3 lines repeated). The long sentence runs ~8 lines at 1440.
- **R3e, same day (owner: "revert this section"):** `Intro.js` = the old SEO hero as it was before R3b (hero
  title/sub/buttons/trust + SearchRise), title as h2. The intro paragraph is back at the top of S2.
- **R3f, same day (owner: "keep the same look but change the section content and add to the subnav", then
  "make anything in it"):** `Intro.js` keeps the old hero look with its own text, `intro` in data.js: a
  **Manager draft, not from the source** (pill "ابدأ من هنا", title about the free 20-minute analysis).
  Replace when the real text comes. `ServiceSubNav` now also takes a section's `data-subnav` as its label.

## Responsive pass — 2026-12-07 (planner T-065…T-068)
Checked by `app/scripts/responsive-check.mjs` (360/390/768/1024: sideways overflow, text < 14px, taps < 44px, stretched images) + screenshots. No sideways overflow at any size.
- Fixed (`./responsive.js`): cases heading/lead gap on phone+tablet (84px → 44px); services two per row on tablet (576–991).
- Shared: sub-nav pills 41 → 44px tall on touch (`../service-top.js`, every service page).
- Left as is: 12–13px tags/labels (badges, metric labels); 8 service tiles stack long on phone.

## Owner notes — 2026-12-08
- Phone/tablet: the results card in the first section is compact (`./responsive.js`).
- Below 992px the sub-nav is the shared bottom bar (`../section-bar.js`); menu button box removed.
