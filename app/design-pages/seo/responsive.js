// Responsive pass (owner, 2026-12-07, planner T-065): phone + tablet fixes found by
// app/scripts/responsive-check.mjs + screenshots at 360/390/768/1024. Desktop is untouched. Scoped under .seo.
export const SEO_RESP_CSS = `
@media (max-width: 991px) {
  /* S5 cases: the heading and its lead sat 84px apart (the grid sized the heading's row for a narrower width) */
  .seo .seo-split:has(> .seo-head + .seo-lead) { display: block; }
  .seo .seo-split > .seo-head + .seo-lead { margin-top: 14px; }
}
@media (max-width: 991px) {
  /* S1 results card (owner 2026-12-07: too long on phones): compact rows, one description line */
  .seo .seo-hero .seo-split { row-gap: 28px; }
  .seo .seo-serp { max-width: 460px; margin: 0 auto; padding: 14px 14px 8px; }
  .seo .seo-serp-bar { height: 42px; }
  .seo .seo-serp-caret { height: 18px; }
  .seo .seo-serp-go { width: 56px; height: 28px; }
  .seo .seo-serp-list { margin-top: 10px; gap: 2px; }
  .seo .seo-serp-row { gap: 5px; padding: 9px 12px; }
  .seo .seo-serp-row .desc.short { display: none; }
}
@media (min-width: 576px) and (max-width: 991px) {
  /* S4 services on tablet: 8 full-width tiles = 3000px of scroll; two per row */
  .seo .seo-svc-panel { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .seo .seo-svc-note { grid-column: 1 / -1; }
}
`;
