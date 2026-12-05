# design-pages/: the page-design workspace

This is where we **finish page designs** on the approved design system before they go live. It's
not the live site. Nothing in here changes a real page until we decide to ship it (step 5 and
later).

| What | Where |
|---|---|
| The design system (one CSS source, `.eds-*`) | `system.js`, the spec is in `new-design-system/DESIGN-SYSTEM.md`, the specimens are at `/lab/design-system/` |
| A page | `design-pages/<page>/`: the design files (for example a Claude Design export: `Main.dc.html` + `assets/` + `_runtime/`) + `NOTES.md` |
| How to view it | `http://localhost:3000/lab/pages/<page>/` (dev only). A thin route in `pages/lab/pages/<page>.js` frames the files, which `pages/api/lab/design-pages/[...path].js` serves |

## Rules
1. **Design system only.** Use the `.eds-*` classes from `system.js`. Page-specific layout goes in
   the page's own `styles.js`, scoped under the page's root class. Never edit `style.scss`,
   `Common/` or `Layouts/` from here.
2. **Copy word for word.** Text comes from the existing data files (`app/data/**`) or from the
   content team. Never invent copy. Anything missing is marked as an open item, not filled in.
3. **One section = one file**, named for what it is. Content lives in data, not in JSX.
4. **Back and forth.** Each page has a `NOTES.md` that records what changed per round and what's
   open.

## Pages
| Page | Status | View |
|---|---|---|
| Homepage | Round 2: the "KaTechs Homepage Draft" export (`homepage/Main.dc.html`) | `/lab/pages/homepage/` |
| **Homepage (original + changes)** | R1, 2026-11-30: `/hp-new/` exactly + grey backgrounds, raised cards, cyan buttons, mustard marks, plans section | `/lab/pages/homepage-original/` |
| **Email services (new)** | R1, 2026-11-30: the original `/services/emails-new/` + the design system | `/lab/pages/emails-new/` |
| **SEO** | R1, 2026-12-05: quote V2 content on the wireframe layout (`new-design-system/wireframes/seo/`), built fresh on the design system | `/lab/pages/seo/` |
| Web services | not started | |
