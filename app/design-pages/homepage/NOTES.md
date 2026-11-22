# Homepage: design notes

**The design is `Main.dc.html`**: the "KaTechs Homepage Draft" project exported from Claude Design
(source copy: `new-design-system/KaTechs Homepage Draft-project/`). It's a static page with its own
CSS (`assets/*.css`), images and video (`assets/`), its React runtime (`_runtime/`) and tokens
(`ds/katechs/tokens.json`).

- **View:** `http://localhost:3000/lab/pages/homepage/`, which is a full-screen frame of
  `/api/lab/design-pages/homepage/Main.dc.html` (dev only).
- **Edit:** change `Main.dc.html` and `assets/58be67e2108d0aa6fd9aa0a5525883c2.css` here. Refresh to
  see the change; nothing is cached.
- Spec summary: `new-design-system/KaTechs Homepage — Final Design Spec.md`.

## Sections (as in the draft)
1. Hero slider (`#top`)
2. Domain search (`#domain`)
3. Web services (`#web-services`)
4. Plans (`#plans`)
5. App development (`#app-dev`)
6. Email (`#mail`)
7. Stores (`#stores`)
8. Marketing, dark (`#marketing`)
9. Why us (`#why-us`)
10. Clients, with testimonials and logos (`#clients`)
11. FAQ (`#faq`)

The footer follows.

## Open items
- Prices and the content of two plan tabs are missing (from the spec).
- The draft's tokens are not 100% the approved system. Examples: headings in navy, display 300,
  card radius 20, media radius 16. Decide per round whether the homepage follows the draft or
  `DESIGN-SYSTEM.md` where they differ.

## Kept in mind (owner)
- **Header colour of the new homepage: `#060C4A`** (rgb 6, 12, 74), which is `--eds-header` in
  `Main.dc.html`. The owner flagged it on 2026-11-22 to keep in mind; no decision yet. Note that the
  draft also has an older `.kt-bar{background:#050C1A}` that loses on specificity.

## Rounds
- **R1, 2026-11-22:** my rebuild from the spec. **Rejected** ("not the same"), so the files were
  removed.
- **R2, 2026-11-22:** the draft project itself is now the homepage design. The next edits happen
  here.
- **R3, 2026-11-22, part 1:** the owner asked to replace the first screen (hero + search bar) with the
  OLD homepage's (`/hp-new/`) and make it the same.
  - Done in `Main.dc.html` as `ohp-*` markup and CSS, ported from `HpNew/HeroSlider` +
    `HpNew/DomainSearch` + the old `.default-btn`:
    - the old video `/videos/default.mp4` with the slow Ken Burns drift
    - the old 3 slides, word for word
    - the 4-layer navy overlay
    - Janna LT type, as /hp-new/ uses
    - the staggered text entrance
    - the progress-bar dots, which pause on hover
    - the search strip with the orbiting light
    - the WhatsApp button parked left of the field
  - The new header (`#060C4A`) stays. The hero fills the screen under it.
  - The slide timer is now separate from the why-us rotation (fixes the bug the Art Director
    found).
  - The draft's old `hp-hero` / `hp-domain` CSS is still in the file but unused.
  - **Owner verdict: "bad, I told you to EXACTLY replace."** Parked, to continue later. Most likely
    gap: "the first 100vh" of the old page includes its **transparent HeroNav over the video** (the
    hero runs under the nav), while I kept the new sticky `#060C4A` header above the hero, and that
    changes the whole screen. The restyled port also isn't the real thing. **Next time: ask first, then
    make the first screen identical to `/hp-new/`'s** (nav included, same heights), ideally by using
    the old components/markup 1:1, not a re-port.
