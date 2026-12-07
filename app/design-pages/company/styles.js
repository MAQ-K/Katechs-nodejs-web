// CO_CSS: the company pages' own layout, on top of EDS + HUB + CW + KIT. Scoped under main.co.
export const CO_CSS = `
.co .co-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: 12px; }
.co .co-closing { display: grid; grid-template-columns: 1fr; gap: 10px; justify-items: center; text-align: center; }

/* about: real project screens (design system: borderless, 6px) */
.co .co-shots { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.co .co-shots img { display: block; width: 100%; height: auto; border-radius: 6px; }
.co .co-shots img:first-child { grid-column: 1 / -1; }
.co.co-about .co-facts { margin-top: 28px; }
.co.co-about .co-facts > div { padding: 18px 22px; }
.co.co-about .co-facts dd { font-size: 20px; }

/* about: company facts, big numbers-style on white */
.co .co-facts { display: grid; grid-template-columns: 1fr 1fr; margin: 0; background: var(--eds-surface); border-radius: 16px; box-shadow: var(--eds-raise); }
.co .co-facts > div { padding: 34px 28px; border-top: 1px solid rgba(15,23,42,.08); }
.co .co-facts > div:nth-child(-n+2) { border-top: 0; }
.co .co-facts > div:nth-child(2n) { border-inline-start: 1px solid rgba(15,23,42,.08); }
.co .co-facts dt { font-size: 14px; font-weight: 700; color: var(--eds-body); margin-bottom: 6px; }
.co .co-facts dd { margin: 0; font-size: 26px; font-weight: 700; line-height: 1.4; color: var(--eds-heading); }
.co .co-links .hub-rows a { color: inherit; text-decoration: none; }
.co .co-links .hub-rows .eds-h3 a:hover { color: #0b8fb0; }
.co .co-three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; margin-top: 44px; padding: 0; list-style: none; }
.co .co-quote { padding: 34px 30px; display: grid; gap: 16px; align-content: space-between; margin: 0; }
.co .co-quote p { margin: 0; font-size: 18px; line-height: 1.9; color: var(--eds-heading); }
.co .co-quote span { color: var(--eds-spice); letter-spacing: 3px; font-size: 18px; }

/* contact */
.co .co-contact { display: grid; grid-template-columns: .85fr 1.15fr; gap: 48px; align-items: start; }
.co .co-ways { list-style: none; margin: 24px 0 0; padding: 0; }
.co .co-ways > li { padding: 18px 0; border-top: 1px solid rgba(15,23,42,.09); display: grid; gap: 4px; }
.co .co-ways small { font-size: 14px; font-weight: 700; color: var(--eds-body); }
.co .co-ways strong, .co .co-ways a.big { font-size: 20px; font-weight: 700; color: var(--eds-heading); text-decoration: none; overflow-wrap: anywhere; }
.co .co-ways a.big:hover { color: #0b8fb0; }
.co .co-ways .eds-p { margin: 0; font-size: 15px; }
.co .co-form-tile { padding: 36px; }
.co .co-form-tile .eds-form { max-width: none; }
.co .co-form-tile .eds-h3 { margin: 0 0 20px; font-size: 22px; }
.co .co-status { margin: 0; font-weight: 700; color: var(--eds-heading); }
.co .co-status.error { color: #c0392b; }

/* terms and privacy: sticky index beside the text */
.co .co-doc { display: grid; grid-template-columns: 280px 1fr; gap: 48px; align-items: start; }
.co .co-toc { position: sticky; top: calc(var(--cn-nav, 76px) + 40px); max-height: calc(100vh - 180px); overflow: auto; padding: 22px; }
.co .co-toc h2 { font-size: 15px; font-weight: 700; margin: 0 0 8px; color: var(--eds-heading); }
.co .co-toc ul { list-style: none; margin: 0 0 18px; padding: 0; }
.co .co-toc a { display: block; padding: 5px 0; font-size: 14px; line-height: 1.6; color: var(--eds-body); text-decoration: none; }
.co .co-toc a:hover { color: #0b8fb0; }
.co .co-text { padding: 48px; max-width: 840px; }
.co .co-text > h2 { font-size: 28px; font-weight: 700; color: var(--eds-heading); margin: 0 0 8px; }
.co .co-text > h2 + p { margin-bottom: 8px; }
.co .co-text > section + h2 { margin-top: 56px; }
.co .co-text section { padding: 24px 0; border-top: 1px solid rgba(15,23,42,.09); scroll-margin-top: calc(var(--cn-nav, 76px) + 24px); }
.co .co-text h3 { font-size: 19px; font-weight: 700; color: var(--eds-heading); margin: 0 0 8px; }
.co .co-text p, .co .co-text li { font-size: 16px; line-height: 2; color: var(--eds-body); }
.co .co-text p:last-child { margin-bottom: 0; }
.co .co-text ul { margin: 0; padding-inline-start: 20px; }

/* jobs: the third-party form in a design-system screen */
.co .co-frame { margin-top: 36px; padding: 12px; }
.co .co-frame iframe { display: block; width: 100%; height: 1400px; border: 0; border-radius: 6px; background: #fff; }

/* three-step timeline (the kit styles 4 and 5) */
@media (min-width: 992px) {
  .co .cw-tl.kit-tl3 { grid-template-columns: repeat(3, 1fr); }
  .co .cw-tl.kit-tl3::before, .co .cw-tl.kit-tl3::after { left: calc((100% - 56px) / 3 - 28px); }
}

@media (max-width: 991px) {
  .co .co-contact, .co .co-doc { grid-template-columns: 1fr; gap: 28px; }
  .co .co-toc { position: static; max-height: 300px; }
  .co .co-three { grid-template-columns: 1fr; }
  .co .hub-split { grid-template-columns: 1fr; gap: 32px; }
  .co .hub-screen { min-height: 0; }
  .co .hub-sec { padding: 64px 0; }
}
/* responsive pass 2026-12-07 (T-068): 44px tap targets on touch */
@media (pointer: coarse) {
  .co .co-ways a.big { display: inline-block; padding: 4px 0; }
  .co .co-toc a { padding: 11px 0; line-height: 1.5; }
  .co .kit-rows .eds-h3 > a { padding: 7px 0; }
}
@media (max-width: 575px) {
  .co .hub-wrap { padding: 0 16px; }
  .co .co-facts > div { padding: 22px 16px; }
  .co .co-facts dd { font-size: 20px; }
  .co .co-form-tile { padding: 22px 15px; }
  .co .co-text { padding: 24px 18px; }
  .co .co-frame { padding: 4px; }
  .co .co-actions .eds-btn { width: 100%; }
}
`;
