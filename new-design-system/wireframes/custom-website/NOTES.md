# Custom website page wireframes

**Content reference:** `content/Website-Services/Website-Custom/katechs-custom-website_1.html` (= `_2`, and the
same text as `content/web services/…/Custom-Web/katechs-custom-website (1).html`). Live at
`/web-design-new/custom-website/`. The `-dev-content` files are the content team's keyword notes, not page text.

| File | What |
|------|------|
| `01-current.html` | The page as built today, as a wireframe |
| `02-proposal.html` | The Manager's new layout: same text, same section order |

## Content rule
Checked by script on 2026-12-06: every text piece of the source is in both files, except in the proposal:
the ج.م / ر.س switch (one currency, as the owner decided for the hub) and the 3 empty project cards with their
placeholder captions (replaced by the hub's real-project carousel).

## What the proposal changes
| # | Section | Today | Proposal |
|---|---------|-------|----------|
| S1 | Hero | Centred on a gradient | Shared service top (photo band, 3-level breadcrumb) + sticky sub-nav (9 pills) |
| S2 | Before you choose | Table with a dark header | "Versus": criteria, our column raised as one white tile, WordPress flat beside it |
| S3 | What we design | 3 cards | Title on the side, 3 numbered rows, each example a white chip |
| S4 | Custom system | Card + grey price box | One white tile split by a line: offer + ticks / price + button |
| S5 | Packages | Currency switch + 4 equal cards | One currency; 3 fixed-price plans (Plus raised + badge); the 4th (price on request) as a wide strip under them |
| S6 | Standards | 6 cards | Title on the side, 2-column text list |
| S7 | Process | 4 cards | Timeline with 4 dots, line fills on scroll |
| S8 | Our work | 3 empty cards | The hub's carousel (real projects) |
| S9 | Why Katechs | Text + dark rating box | Text + white rating tile (same as hub) |
| S10 | FAQ | One column of cards | Title on the side, divider rows |
| S11 | CTA (#quote) | Dark slab | White tile |

## Open questions for the owner
1. S8: use the hub carousel (real projects), or keep 3 project slots for this page's own cases?
2. FAQ 1 and FAQ 8 mention ر.س prices ("تظهر لك الأسعار بالريال السعودي") while the page shows ج.م only.
3. Every "#quote" button lands on the CTA tile, which has no form. Add a short form there?

## Round 2 · 2026-12-06 (owner: "this is better but it needs a bit more visuals")
Drawn visuals (greyscale stand-ins; no text added, no numbers, no icons) + the shared patterns
(`app/design-pages/patterns.js`), some sections yes, some no:
| # | Visual | Pattern |
|---|--------|---------|
| S2 | Thumbnail at each column head: ours = one layout of its own; WordPress = 3 look-alike template pages | — |
| S3 | Each site type has its own drawn page: company site / landing page with a form / project gallery | grid lines |
| S4 | **The page's one navy section.** Drawn booking calendar (slots taken, one being booked) | light dashed grid |
| S5 | Each plan draws its size: 1 page / a stack / a stack with a product grid; the 4th strip = control panel | — |
| S6 | Phone loading the site under the side title (mobile first + speed) | dot block, corner |
| S7 | Under each dot what you get: brief / dashed wireframe / code / live site with cursor | plus marks |
| S8 | The real-project carousel | — |
| S9 | Rating tile | nested squares |
| S10, S11 | — (reading sections) | — |
