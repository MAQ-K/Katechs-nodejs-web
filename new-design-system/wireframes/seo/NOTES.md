# SEO page wireframes

**Content reference:** SEO quote V2. Source: `content/SEO-Services/V2/katechs-seo-quote.html`, live at
`/seo-new/quote-v2/`.

| File | What |
|------|------|
| `01-current.html` | The page as built today, as a wireframe |
| `02-proposal.html` | The Manager's new layout: same text, same section order |

Open the files in a browser. The **Notes on / off** button (bottom right) shows or hides the English
notes on each section.

## Content rule
- All Arabic text is copied word for word from the source. Checked by script on 2026-12-05: every text
  piece in the source is present in both files.
- Same section order and same headings (H1, H2), so the page's SEO structure doesn't change.
- `[...]` placeholders (cases, testimonial, update date) are still empty in the content. We need real
  material from the owner.

## What the proposal changes
| # | Section | Today | Proposal |
|---|---------|-------|----------|
| S1 | Hero | Centred text, no visual | Split: text + **new visual slot** (Quill decides what it shows) |
| S2 | Intro, problems, video | 3 blocks stacked | Intro on top; the 3 problems as rows next to the video |
| S3 | Benefits | 6 cards, 3 columns | Title on the side, 6 benefits as a text list |
| S4 | 8 services | 8 cards, about 2 screens tall | Selector: list of 8, details of the chosen one; accordion on phones |
| S5 | Cases | 3 cards, then the slider | Slider first, full width; cases lead with their numbers |
| S6 | Process | 5 cards | Timeline with numbered dots |
| S7 | Why us + testimonial | 6 cards, then video and quote | Reasons list beside one testimonial panel |
| S8 | Measurement | 6 cards | One "report sheet" with 6 rows |
| S9 | GEO | Paragraph, 5 cards, 2 shots | Text + numbered points beside overlapping screenshots |
| S10 | FAQ | One column | Title on the side, questions with divider lines |
| S11 | Quote form | Split | Kept, with a wider form |

The main problem today is the same 6-card grid three times (S3, S7, S8), plus boxes everywhere. The
proposal gives each section its own shape and removes most of the boxes.

## Open questions for the owner
1. S1: add a visual to the hero? (not in the content, new slot)
2. S4: is a selector OK, or must all 8 services be visible at once?
3. S10: repeat the consultation button beside the FAQ? (existing text, no new copy)
