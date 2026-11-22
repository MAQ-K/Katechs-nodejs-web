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

## Rounds
- **R1, 2026-11-22:** my rebuild from the spec. **Rejected** ("not the same"), so the files were
  removed.
- **R2, 2026-11-22:** the draft project itself is now the homepage design. The next edits happen
  here.
