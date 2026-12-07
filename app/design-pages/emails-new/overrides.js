// Design-system layer on top of the ORIGINAL new email page (owner, 2026-11-30). Scoped under .epo;
// !important because the page's own CSS (team markup + emails theme) must lose without being edited.
// thin shadow (design system update 2026-12-07; old: 0 7.77px 16px …, 0 3px 3px …, inset 0 -8px …, inset 0 4px …)
const RAISE =
  "0 1px 2px rgba(15,23,42,.07), 0 2px 6px rgba(15,23,42,.05), inset 0 -3px 0 rgba(0,0,0,.025), inset 0 1.5px 0 rgba(255,255,255,.6)";

export const EPO_CSS = `
/* 0. one currency, ج.م (owner 2026-12-06): the team markup's ج.م / ر.س switch is hidden; ج.م is its default */
.epo .cn-root .cn-cur { display: none !important; }
/* 1. grey / light-grey section backgrounds, alternating (the hero keeps its photo) */
.epo, .epo .cn-root { background: #F2F2F2; }
.epo .cn-root > #cn-s0, .epo .cn-root > #plans, .epo .cn-root > #cn-s4, .epo .cn-root > #cn-s6 { background: #F2F2F2 !important; }
.epo .cn-root > #cn-s1, .epo .cn-root > #cn-s3, .epo .cn-root > #cn-s5, .epo .cn-root > #quote { background: #E9E9E9 !important; }
.epo .cn-root .cn-subnav { background: rgba(242,242,242,.94) !important; border-bottom: 0 !important; }

/* 2. raised white cards, no borders */
.epo .cn-root .cn-card { background: #FFFFFF !important; border: 0 !important; border-radius: 16px !important; box-shadow: ${RAISE} !important; }
.epo .cn-root .cn-pkg.cn-best { box-shadow: 0 0 0 2px #1DD3F8, ${RAISE} !important; }
/* boxes inside cards: no border, a quiet grey well instead */
.epo .cn-root .cn-fx-w { border: 0 !important; background: #F2F2F2 !important; }
/* fields are pressed, not boxed */
.epo .cn-root input:not([type=radio]):not([type=checkbox]), .epo .cn-root select, .epo .cn-root textarea {
  border: 0 !important; background: #F2F2F2 !important; border-radius: 10px !important;
  box-shadow: inset 0 2px 4px rgba(15,23,42,.08), inset 0 -1px 0 rgba(255,255,255,.7) !important;
}
.epo .cn-root input:focus-visible, .epo .cn-root select:focus-visible, .epo .cn-root textarea:focus-visible {
  outline: 0 !important; box-shadow: inset 0 2px 4px rgba(15,23,42,.08), 0 0 0 2px #0A1F44 !important;
}

/* 3. cyan buttons with navy text */
.epo .cn-root .cn-btn:not(.cn-btn-ghost), .epo .cn-root .cn-pkg a[href]:not(.cn-btn-ghost), .epo .cn-root .cn-chooser button[type=submit] {
  background: #1DD3F8 !important; color: #0A1F44 !important; border-color: transparent !important;
}
.epo .cn-root .cn-subnav a[aria-current="true"] { background: #1DD3F8 !important; color: #0A1F44 !important; }
@media (pointer: coarse) { .epo .cn-root .cn-subnav a { padding: 10px 14px !important; } } /* 44px tap target (responsive pass 2026-12-07) */

/* 4. mustard highlight under the key words of section titles (../marks.js) */
.epo mark.hpo-mark { all: unset; display: inline; font: inherit; color: inherit; background: linear-gradient(transparent 62%, rgba(224,168,46,.55) 62%); padding: 0 2px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
`;
