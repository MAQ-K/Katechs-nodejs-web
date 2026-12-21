// R4 "lite" (owner, 2026-12-21: boss wants a simpler, lighter site; email page is the trial).
// Scoped under .epo.epo-lite so ?lite=0 shows the page without it. The hero keeps its photo.
// Background only: white, with warm off-white #FAF9F6 on some sections (owner 2026-12-21).
// The review fixes 1–5 (hairlines, flat borders, less cyan, calmer top) were applied, then reverted by the owner.
const L = ".epo.epo-lite";
const R = `${L} .cn-root`;
const WARM = "#FAF9F6";

export const LITE_CSS = `
${L}, ${R} { background: #FFFFFF !important; }
${R} > #cn-s0, ${R} > #plans, ${R} > #cn-s4, ${R} > #cn-s6 { background: #FFFFFF !important; }
${R} > #cn-s1, ${R} > #cn-s3, ${R} > #cn-s5, ${R} > #quote { background: ${WARM} !important; }
${R} .cn-subnav { background: rgba(255,255,255,.94) !important; }
`;
