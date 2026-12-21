# new-new-design

Static HTML snapshots exported from the dev server on 2026-12-21. Open any file in a browser. No server needed.

| File | Source |
|------|--------|
| `emails.html` | `/lab/pages/emails-new/`: the email page as it is today (white, with #FAF9F6 on some sections) |
| `app-development.html` | `/lab/pages/app-development/` |
| `design-system.html` | `/lab/design-system/` |
| `assets/` | the images, icons and fonts the three pages use |

- Each file is a snapshot of the rendered page, with all the CSS inside it. Scripts are removed, so tabs,
  sliders, the plan helper and the form don't work. Accordions that use plain `<details>` still open.
- The menu links still point to `http://localhost:3000/…`.
- Sections are sized to the screen height, so view them in a normal browser window.
