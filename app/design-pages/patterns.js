// Shared section patterns for the design pages (owner, 2026-12-06, after reviewing patterncraft.fun: "no glow or
// gradient, make them suit our design, don't fill the page — some sections yes, some no, keep it simple").
// Our own flat line drawings in navy ink (white on navy sections). Put ONE on a section:
//   <section className="… pat pat-grid">            grid lines on the visual side (left), fading toward the text
//   … pat pat-grid pat-start                        same, on the text side (right)
//   … pat pat-dashed                                dashed grid, fading downward from the top
//   … pat pat-cross                                 small plus marks, in the bottom-left corner
//   … pat pat-squares                               a few nested squares cut by the top-left corner
//   … pat pat-dots                                  a small block of dots, top-right corner only
//   … pat-navy                                      the section itself is the site's dark navy (flips text to white);
//                                                   combine with one pattern above for light lines on it
// The only "gradients" used are transparency masks (a fade out), never a colour. Static: nothing moves.
// Stronger ink for a whole page: the class "pat-bold" on <main>.
// Turn every pattern off with the class "pat-off" on a parent (used for ?pat=0 compares).
const ink = "%230a1f44"; // navy
const svg = (body, w, h) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'%3E${body}%3C/svg%3E")`;
const grid = (c, o) => svg(`%3Cpath d='M56 0H0V56' fill='none' stroke='${c}' stroke-opacity='${o}'/%3E`, 56, 56);
const dashed = (c, o) => svg(`%3Cpath d='M48 0H0V48' fill='none' stroke='${c}' stroke-opacity='${o}' stroke-dasharray='4 4'/%3E`, 48, 48);
const cross = (c, o) => svg(`%3Cpath d='M32 26v12M26 32h12' stroke='${c}' stroke-opacity='${o}' stroke-width='1.5'/%3E`, 64, 64);
const dots = (c, o) => svg(`%3Ccircle cx='2' cy='2' r='1.6' fill='${c}' fill-opacity='${o}'/%3E`, 20, 20);
const squares = (c, o) =>
  svg([60, 120, 180, 240, 300].map((r) => `%3Crect x='${330 - r}' y='${330 - r}' width='${r * 2}' height='${r * 2}' fill='none' stroke='${c}' stroke-opacity='${o}'/%3E`).join(""), 660, 660);

const rules = (scope, c, o) => `
${scope}.pat-grid::before { background: ${grid(c, o)}; -webkit-mask-image: linear-gradient(90deg, #000 0%, transparent 55%); mask-image: linear-gradient(90deg, #000 0%, transparent 55%); }
${scope}.pat-grid.pat-start::before { -webkit-mask-image: linear-gradient(270deg, #000 0%, transparent 55%); mask-image: linear-gradient(270deg, #000 0%, transparent 55%); }
${scope}.pat-dashed::before { background: ${dashed(c, o)}; -webkit-mask-image: linear-gradient(#000 0%, transparent 60%); mask-image: linear-gradient(#000 0%, transparent 60%); }
${scope}.pat-cross::before { inset: auto auto 0 0; width: min(46%, 560px); height: 70%; background: ${cross(c, o * 1.6)};
  -webkit-mask-image: linear-gradient(45deg, #000 20%, transparent 75%); mask-image: linear-gradient(45deg, #000 20%, transparent 75%); }
${scope}.pat-squares::before { inset: -330px auto auto -330px; width: 660px; height: 660px; background: ${squares(c, o * 1.3)}; }
${scope}.pat-dots::before { inset: 32px 32px auto auto; width: 200px; height: 100px; background: ${dots(c, o * 2)}; }
`;

export const PATTERN_CSS = `
.pat { position: relative; isolation: isolate; overflow: clip; }
.pat::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; }
${rules(".pat", ink, 0.09)}
/* stronger ink for a whole page: put "pat-bold" on its <main> (service pages, owner 2026-12-06: "plain backgrounds") */
${rules(".pat-bold .pat:not(.pat-navy)", ink, 0.15)}
.pat-bold .pat-dots::before { width: 280px; height: 104px; }
.pat-navy { background: var(--eds-navy) !important; --eds-heading: #fff; --eds-body: rgba(255,255,255,.74); color: var(--eds-body); }
.pat-navy .eds-tile { --eds-heading: #212121; --eds-body: #4d4d4d; color: var(--eds-body); }
${rules(".pat-navy", "%23ffffff", 0.11)}
.pat-off .pat::before { display: none; }
@media (max-width: 991px) {
  .pat-grid::before, .pat-grid.pat-start::before { -webkit-mask-image: linear-gradient(#000 0%, transparent 45%); mask-image: linear-gradient(#000 0%, transparent 45%); }
  .pat-squares::before { inset: -420px auto auto -420px; }
}
`;
