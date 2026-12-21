// R7b "navy boxes" (owner, 2026-12-21: "change the 1st section and any place have a visual replace it with navy box").
// Owner clarified: "visuals" = images or videos only. The drawn feature visuals (chart, toggles) stay as they were.
// Every image / video becomes a plain navy box: stand-ins until the real visuals come (docs/visuals/NEEDED.md).
// ?box=0 shows the visuals again.
const B = ".epo.epo-box .cn-root";
const NAVY = "#0A1F44";

export const BOX_CSS = `
/* hero: owner 2026-12-21 wants the photo back under the navy shade (the breadcrumb band); no hero override here now */

/* why: the laptop + phone picture */
${B} .cn-imgslot { background: ${NAVY} !important; background-image: none !important; }
${B} .cn-imgslot > * { visibility: hidden !important; }

/* video stand-ins (hidden by trim.js, navy if shown) */
${B} .cn-vid-btn, ${B} .cn-vid-poster { background: ${NAVY} !important; }
`;
