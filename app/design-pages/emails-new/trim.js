// R7 "less content" (owner, 2026-12-21: "reduce the content more"; boss: the site is too full).
// HIDDEN, not deleted: the team's markup and text stay in the page. ?trim=0 shows everything again.
// Kept: hero, why (text + picture), features, plans, FAQ (first 5), order form.
// Hidden: the 3 problems + their summary, the plan helper, the 4 steps (+ video), clients (placeholders only),
// FAQ questions 6+, and the plans' "try the plan helper" note (its target is hidden).
const T = ".epo.epo-trim .cn-root";

export const TRIM_CSS = `
/* the 3 problems: everything in the why section after the why split */
${T} > #cn-s0 > .cn-wrap > :not(.cn-split) { display: none !important; }
/* without the problems the picture box stretched to the full screen height: give it a normal height */
/* owner 2026-12-21 picked "compact side by side": the section fits its content (no full-screen height, no empty
   space below), the box is as tall as the text, the text is centred vertically */
${T} > #cn-s0 { min-height: 0 !important; height: auto !important; padding-top: 96px !important; padding-bottom: 80px !important; }
${T} > #cn-s0 > .cn-wrap { min-height: 0 !important; height: auto !important; display: block !important; }
${T} > #cn-s0 .cn-split { align-items: stretch !important; min-height: 0 !important; height: auto !important; }
${T} > #cn-s0 .cn-split > div:first-child { align-self: center !important; }
${T} > #cn-s0 .cn-imgslot { height: auto !important; min-height: 260px !important; align-self: stretch !important; }
/* whole sections */
${T} > #cn-s3, ${T} > #cn-s4, ${T} > #cn-s5 { display: none !important; }
${T} .cn-subnav li:has(> a[href$="#cn-s3"]), ${T} .cn-subnav li:has(> a[href$="#cn-s4"]), ${T} .cn-subnav li:has(> a[href$="#cn-s5"]) { display: none !important; }
/* plans: the note that points to the hidden plan helper */
${T} > #plans .cn-note-line { display: none !important; }
/* FAQ: the first 5 questions */
${T} .cn-faqs > .cn-faq:nth-child(n+6) { display: none !important; }
`;
