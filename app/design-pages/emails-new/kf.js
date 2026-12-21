// R5 "KaTechs flat theme" (owner, 2026-12-21). Source: new-new-design/theme/ (theme.css + style-reference.html).
// Only the THEME goes on the current page: colours, type, buttons, corners and the rules. The layout stays as it is;
// the theme's own page design (hills drawings, new hero, new layout) is NOT applied.
// Scoped under .epo.epo-kf. ?kf=0 shows the previous version (white + #FAF9F6, ./lite.js).
// Theme rules: no shadows, no borders, no gradients, tiles separate by tone only; at most one navy tile per group;
// 90px between sections, 16px between tiles; cyan marks what can be clicked or is active, never a large area.
const K = ".epo.epo-kf";
const R = `${K} .cn-root`;

export const KF_CSS = `
${K} {
  --kf-ground: #F5F4F2; --kf-white: #FFFFFF; --kf-stone: #ECEBE8; --kf-stone-strong: #E0DEDA; --kf-field: #F4F3F1;
  --kf-navy: #0A1F44; --kf-cyan: #1DD3F8; --kf-body: #4A4A4A; --kf-muted: #5F5F5C; --kf-quiet: #737370; --kf-hill: #5AA0C8;
}

/* ground: one tone for the whole page; sections separate by space, not colour */
${K}, ${R}, ${R} > section, ${R} > section[id],
${R} > #cn-s0, ${R} > #cn-s1, ${R} > #plans, ${R} > #cn-s3, ${R} > #cn-s4, ${R} > #cn-s5, ${R} > #cn-s6, ${R} > #quote { background: var(--kf-ground) !important; }
${R} > section.cn-sec { padding-top: 90px !important; padding-bottom: 0 !important; border: 0 !important; }
${R} > section.cn-sec:last-of-type { padding-bottom: 90px !important; }
${R} .cn-grid { gap: 16px !important; }

/* no shadows, no borders, no gradients, anywhere in the page body */
${R} *, ${R} *::before, ${R} *::after { box-shadow: none !important; text-shadow: none !important; }
${R} .cn-card, ${R} .cn-imgslot, ${R} .cn-fx-w, ${R} .cn-fx-chart, ${R} .cn-fx-panel, ${R} .cn-fx-row, ${R} .cn-fx-ring,
${R} .cn-tabs button, ${R} .cn-note-line, ${R} .cn-ch-out, ${R} .cn-steps li { border: 0 !important; }
${R} .cn-card:hover, ${R} .cn-feat:hover { transform: none !important; }
${R} .cn-decor, ${R} .cn-glow, ${R} .cn-feat::after, ${R} .cn-fx-orbit::after { display: none !important; }

/* type: Almarai; big headings light 300, size does the work; the key words (old mustard marks) go grey */
${R} { color: var(--kf-body); }
${R} h1, ${R} .cn-h2 { font-weight: 300 !important; color: var(--kf-navy) !important; letter-spacing: 0 !important; }
${R} .cn-h2 { font-size: clamp(30px, 3.2vw, 46px) !important; line-height: 1.35 !important; text-wrap: balance; }
${R} .cn-h2::after, ${R} .cn-eyebrow::after { display: none !important; }
${K} mark.hpo-mark { background: none !important; color: var(--kf-quiet) !important; padding: 0 !important; }
${R} h3, ${R} .cn-steps b, ${R} .cn-feat b { font-weight: 400 !important; font-size: 22px !important; color: var(--kf-navy) !important; }
${R} .cn-tab-h, ${R} .cn-pkg h3 { font-weight: 400 !important; }
${R} .cn-lead { font-size: 18px !important; color: var(--kf-body) !important; }
${R} p, ${R} li { line-height: 1.75; }
${R} .cn-sec p { color: var(--kf-body); }

/* hero: a stone panel (32px corners), navy text, no photo, no gradient, no arc */
${R} > .cn-hero {
  background: var(--kf-stone) !important; color: var(--kf-navy) !important;
  border-radius: 32px !important; margin: 16px 24px 0 !important;
}
${R} > .cn-hero::before, ${R} > .cn-hero::after { display: none !important; }
${R} > .cn-hero h1 { font-size: clamp(40px, 4.4vw, 62px) !important; line-height: 1.3 !important; }
${R} > .cn-hero p.cn-sub, ${R} > .cn-hero .cn-trust, ${R} > .cn-hero .cn-trust span { color: var(--kf-body) !important; }
${R} > .cn-hero .cn-crumb { background: var(--kf-white) !important; border: 0 !important; color: var(--kf-navy) !important; }
${R} > .cn-hero .cn-crumb a, ${R} > .cn-hero .cn-crumb span { color: var(--kf-navy) !important; }
${R} .cn-trust span::before { color: var(--kf-navy) !important; }

/* buttons: cyan, navy text, 10px corners; the second button is a navy line */
${R} .cn-btn, ${R} .cn-pkg a[href], ${R} .cn-chooser button[type=submit], ${K} .epo-intake button[type=submit] {
  min-height: 48px !important; border-radius: 10px !important; font-size: 15px !important; font-weight: 700 !important;
  background: var(--kf-cyan) !important; color: var(--kf-navy) !important; border: 0 !important; transform: none !important;
}
${R} .cn-btn.cn-btn-ghost {
  background: transparent !important; color: var(--kf-navy) !important; border: 0 !important;
  box-shadow: inset 0 0 0 1.5px var(--kf-navy) !important;
}

/* tiles: stone, 24px corners. Plans, labels and forms: white */
${R} .cn-card, ${R} .cn-steps li, ${R} .cn-imgslot { background-color: var(--kf-stone) !important; border-radius: 24px !important; }
${R} .cn-imgslot { background-image: url(/images/google-email1-scaled.webp) !important; }
${R} .cn-pkg, ${R} .cn-faq.cn-card, ${R} .cn-qform, ${R} .cn-chooser { background: var(--kf-white) !important; border-radius: 28px !important; }
${R} .cn-pkg.cn-best, ${R} .cn-pkgs .cn-pkg.cn-best { background: var(--kf-white) !important; outline: 0 !important; border: 0 !important; box-shadow: none !important; }
/* the 3 problems: stone tiles (the theme has no ruled rows) */
${R} #cn-s0 .cn-feat.cn-card { background: var(--kf-stone) !important; border: 0 !important; border-radius: 24px !important; padding: 28px !important; }
${R} #cn-s0 .cn-feat.cn-card * { border: 0 !important; }
${R} #cn-s0 .cn-split .cn-eyebrow { font-weight: 300 !important; font-size: clamp(30px, 3.2vw, 46px) !important; line-height: 1.35 !important; color: var(--kf-navy) !important; background: none !important; padding: 0 !important; }
${R} #cn-s0 .cn-eyebrow.cn-center { font-weight: 300 !important; font-size: clamp(26px, 2.4vw, 34px) !important; color: var(--kf-navy) !important; background: none !important; }
${R} .cn-badge { background: var(--kf-cyan) !important; color: var(--kf-navy) !important; border-radius: 999px !important; }
${R} .cn-fx-w, ${R} .cn-fx-chart, ${R} .cn-fx-panel { background: var(--kf-white) !important; border-radius: 16px !important; }
${R} .cn-fx-row { background: var(--kf-field) !important; }
${R} .cn-fx-ring { background: var(--kf-white) !important; color: var(--kf-navy) !important; }
${R} .cn-fx-av { background: var(--kf-stone) !important; color: var(--kf-navy) !important; }
${R} .cn-fx-tg:not(.cn-fx-off) { background: var(--kf-navy) !important; }
${R} .cn-fx-chart polygon { fill: rgba(90,160,200,.25) !important; }
${R} .cn-fx-chart polyline { stroke: var(--kf-navy) !important; }
${R} #cn-s0 .cn-feat::before { background: var(--kf-white) !important; color: var(--kf-navy) !important; border-radius: 14px !important; }
${R} .cn-steps li > span { background: var(--kf-white) !important; color: var(--kf-navy) !important; }
${R} .cn-logo-slot { background: var(--kf-white) !important; }
/* the one navy tile per group: the problems' summary line */
${R} .cn-note-line { background: transparent !important; color: var(--kf-body) !important; }
${R} #cn-s0 .cn-note-line { background: var(--kf-navy) !important; color: var(--kf-white) !important; border-radius: 24px !important; }
${R} #cn-s0 .cn-note-line * { color: inherit !important; }
/* the plan helper's result: stone, not navy (the chooser has no other navy) */
${R} .cn-ch-out { background: var(--kf-stone) !important; color: var(--kf-navy) !important; border-radius: 16px !important; }
${R} .cn-ch-out * { color: inherit !important; }
${R} .cn-vid-btn, ${R} .cn-vid-poster { border-radius: 24px !important; background: var(--kf-navy) !important; }
${R} .cn-vid-play { background: var(--kf-cyan) !important; }

/* numbers: large, light, hill blue */
${R} .cn-metric strong { font-size: 48px !important; font-weight: 300 !important; line-height: 1.2 !important; color: var(--kf-hill) !important; }

/* tabs and the sub-nav: white pills, the active one cyan */
${R} .cn-tabs { background: var(--kf-stone) !important; border-radius: 28px !important; padding: 5px !important; gap: 4px !important; display: inline-flex !important; }
${R} .cn-tabs button { background: transparent !important; color: var(--kf-navy) !important; border-radius: 999px !important; min-height: 44px; font-weight: 400 !important; }
${R} .cn-tabs button:hover { transform: none !important; }
${R} .cn-tabs button[aria-selected="true"] { background: var(--kf-cyan) !important; color: var(--kf-navy) !important; font-weight: 700 !important; }
${R} .cn-subnav { background: rgba(245,244,242,.96) !important; border: 0 !important; }
${R} .cn-subnav a { background: var(--kf-white) !important; color: var(--kf-navy) !important; font-weight: 400 !important; }
${R} .cn-subnav a[aria-current="true"] { background: var(--kf-cyan) !important; font-weight: 700 !important; }
${R} .cn-subnav ul { gap: 8px !important; }

/* FAQ: white rows, 22px corners, 8px apart */
${R} .cn-faqs { display: flex !important; flex-direction: column !important; gap: 8px !important; }
${R} .cn-faqs .cn-faq.cn-card { background: var(--kf-white) !important; border: 0 !important; border-radius: 22px !important; padding: 6px 26px !important; margin: 0 !important; }
${R} details.cn-faq summary { min-height: 58px; align-items: center; font-weight: 400 !important; font-size: 18px; color: var(--kf-navy) !important; }
${R} details.cn-faq summary::after { color: var(--kf-navy) !important; font-weight: 300 !important; font-size: 28px !important; }

/* fields: soft grey, no border, 16px corners */
${R} input:not([type=radio]):not([type=checkbox]), ${R} select, ${R} textarea {
  background: var(--kf-field) !important; border: 0 !important; border-radius: 16px !important; box-shadow: none !important; min-height: 54px;
}
${R} input:focus-visible, ${R} select:focus-visible, ${R} textarea:focus-visible { outline: 2px solid var(--kf-navy) !important; outline-offset: 2px; }
${R} .cn-card.epo-intake, ${K} .epo-intake { background: var(--kf-white) !important; border: 0 !important; border-radius: 28px !important; box-shadow: none !important; }
${K} .epo-intake input:not([type=radio]):not([type=checkbox]), ${K} .epo-intake select, ${K} .epo-intake textarea {
  background: var(--kf-field) !important; border: 0 !important; border-radius: 16px !important; box-shadow: none !important;
}
${R} :focus-visible { outline: 2px solid var(--kf-navy); outline-offset: 3px; }
`;
