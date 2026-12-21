# KaTechs flat theme

Exported 2026-12-21 from the design canvas. Open any page in a browser; no server needed.

| File | What it is |
|------|------------|
| `emails.html` | Email page |
| `app-development.html` | App development page |
| `style-reference.html` | Colours, type, buttons, corners and rules |
| `theme.css` | Colour tokens (`--kf-*`) at the top, then the shared classes (`.kf-btn`, `.kf-tile`, `.kf-h2`...) |
| `theme.js` | Plan tabs, currency switch, plan helper, mobile section bar |
| `assets/` | Logos, email mockup, WhatsApp icon |

## Good to know

- Change a colour once in `theme.css` and all pages follow, except inside the SVG drawings, which carry their own colours.
- Styles used once stay inline on the element. They use the same colour tokens.
- The Almarai font loads from Google Fonts, so it needs internet.
- Menu and footer links are placeholders (`#top`). Put the site's routes back when building the pages.
- The order form shows step 1 only and sends nothing.
- Text in `[brackets]` still needs real content.
- The plan helper rules and prices are in `theme.js` (`RULES`). The plan card prices are in `emails.html`. Update both together.
