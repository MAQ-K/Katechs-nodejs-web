// R2 "air" (owner, 2026-11-30: page feels full, "try but don't heavy change"). A separate light layer
// over overrides.js, scoped under .epo.epo-air so ?air=0 shows the page without it.
const A = ".epo.epo-air .cn-root";

export const AIR_CSS = `
/* 1. open items instead of cards: the 3 problems, the 4 steps, the FAQ */
${A} #cn-s0 .cn-feat.cn-card, ${A} .cn-steps li {
  background: transparent !important; box-shadow: none !important; border: 0 !important;
  border-top: 1px solid rgba(10,31,68,.14) !important; border-radius: 0 !important;
}
${A} #cn-s0 .cn-feat.cn-card { border-top: 0 !important; } /* they already have a line under the title */
${A} #cn-s0 .cn-feat.cn-card::after { display: none !important; }
${A} .cn-faqs { gap: 0 !important; }
${A} .cn-faqs .cn-faq.cn-card {
  background: transparent !important; box-shadow: none !important; border-radius: 0 !important;
  border-bottom: 1px solid rgba(10,31,68,.12) !important; margin: 0 !important;
}

/* 2. one accent per title: keep the mustard mark, drop the cyan bar and the small label above the h2
      (hidden only; the text stays in the markup). Labels that ARE the title (first section) stay. */
${A} .cn-eyebrow::after, ${A} .cn-h2::after { display: none !important; }
${A} .cn-eyebrow:has(+ .cn-h2) { display: none !important; }

/* 3. a bit more room under each intro, using the space the labels freed */
${A} .cn-center > .cn-lead, ${A} .cn-form-intro > .cn-lead { margin-bottom: 20px !important; }
`;
