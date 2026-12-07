# About us — design notes

View: `/lab/pages/about-us/`. Text: `./data.js`. Shared shell and styles: `../company/`.
The live `/about-us/` page is untouched.

## R1 — 2026-12-07 (owner: recreate content, design, responsive; quick, no wireframes)
- Hero, company facts (2011, Egypt and Gulf, Cairo, tax number), 6 services, 4 working steps, 4 reasons, 3 real quotes, closing tile.
- Checked at 1440 and 390: no sideways overflow.

## R2 — 2026-12-07 (owner: add a visual)
- "من نحن" section: three real client projects (Afaq, VOIR, Tabqat) beside the text and facts.

## Open
- Confirm the four working steps (new wording) and the 14-day refund guarantee (copied from the homepage; the terms page does not mention it).
- Team / office photos.

## Responsive pass — 2026-12-07 (planner T-065…T-068)
Checked by `app/scripts/responsive-check.mjs` (360/390/768/1024: sideways overflow, text < 14px, taps < 44px, stretched images) + screenshots. No sideways overflow at any size.
- Shared `../company/styles.js` (about, contact, jobs, privacy): 44px taps on touch for the services list, contact links, privacy contents.
- Left as is: privacy contents = 300px scroll box on phone (decide: keep / collapse / hide).
