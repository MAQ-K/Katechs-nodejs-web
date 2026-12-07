// Custom website page layout (wireframe new-design-system/wireframes/custom-website/02-proposal.html, round 2).
// Shares the hub's base layout (../hub/styles.js: .hub-sec, .hub-wrap, .hub-head, .hub-split, FAQ, rating tile,
// carousel) and adds the .cw-* parts here. Tokens and components from ../system.js. Never edit style.scss.
export const CW_CSS = `
.cw-note { text-align: center; margin-top: 36px; color: var(--eds-body); line-height: 1.8; }
.cw-note.start { text-align: start; margin-top: 22px; }
.cw .seo-inline-link { color: var(--eds-heading); font-weight: 700; text-decoration: underline; text-decoration-color: var(--eds-spice); text-underline-offset: 5px; }

/* drawn pages (Draw.js) */
.cw-sk { display: grid; gap: 6px; align-content: start; background: var(--eds-surface); border-radius: 10px; padding: 10px; box-shadow: var(--eds-raise-light); }
.cw-sk i { display: block; height: 6px; border-radius: 3px; background: rgba(15,23,42,.12); }
.cw-sk i.d { height: 8px; background: var(--eds-navy); }
.cw-sk i.b { height: 34px; background: linear-gradient(135deg, #bfeefa, var(--eds-tint)); }
.cw-sk i.c { height: 14px; width: 42%; border-radius: 4px; background: var(--eds-cyan); }
.cw-sk i.s { width: 60%; } .cw-sk i.xs { width: 35%; } .cw-sk i.mid { justify-self: center; }
.cw-sk i.t { height: 9px; background: var(--eds-heading); opacity: .75; justify-self: center; }
.cw-sk i.field { height: 13px; background: var(--eds-surface); box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.14); }
.cw-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }
.cw-row i { height: 24px !important; background: var(--eds-ground) !important; }
.cw-row.tall i { height: 30px !important; }
.cw-twocol { display: grid; grid-template-columns: 2fr 1fr; gap: 5px; }
.cw-twocol i { height: 22px; background: var(--eds-ground); }
.cw-twocol i.c { width: auto; height: 22px; }

/* S2 versus */
.cw-vs { display: grid; grid-template-columns: 170px 1fr 1fr; margin-top: 44px; align-items: stretch; }
.cw-col { display: grid; grid-template-rows: auto repeat(5, minmax(64px, auto)); }
.cw-col > div { display: flex; align-items: center; padding: 14px 24px; border-top: 1px solid rgba(15,23,42,.08); line-height: 1.6; }
.cw-col > div:first-child { border: 0; flex-direction: column; align-items: flex-start; justify-content: flex-end; gap: 12px;
  font-size: 19px; font-weight: 700; color: var(--eds-heading); padding-bottom: 18px; }
.cw-col.labels > div { font-weight: 700; color: var(--eds-heading); padding-inline-start: 0; }
.cw-col.labels > div:first-child { align-items: flex-start; }
.cw-col.ours { margin: -18px 0; padding: 18px 0; border-radius: var(--eds-r-card); }
.cw-col.ours > div { font-weight: 700; color: var(--eds-heading); }
.cw-col.theirs > div { color: var(--eds-body); }
.cw-thumb { width: 124px; }
.cw-tpl { display: flex; gap: 5px; width: 124px; opacity: .55; }
.cw-tpl .cw-sk { flex: 1; padding: 6px; gap: 4px; box-shadow: none; border: 1px solid rgba(15,23,42,.1); }
.cw-tpl .cw-sk i.b { height: 20px; background: rgba(15,23,42,.08); }
.cw-tpl .cw-sk i.d { background: rgba(15,23,42,.35); }

/* S3 types */
.cw-type-list { list-style: none; }
.cw-type-list > li { display: grid; grid-template-columns: 64px 1fr 150px; gap: 20px; align-items: center; padding: 26px 0; }
.cw-type-list > li + li { border-top: 1px solid rgba(15,23,42,.08); }
.cw-no { align-self: start; font-size: 34px; font-weight: 800; line-height: 1; color: var(--eds-spice); }
.cw-type-list .eds-h3 { font-size: 22px; }
.cw-chip { display: inline-block; margin-top: 12px; padding: 8px 14px; border-radius: 8px; background: var(--eds-surface);
  box-shadow: var(--eds-raise-light); font-size: 14px; font-weight: 700; color: var(--eds-heading); line-height: 1.6; }
.cw-type-draw { width: 150px; }

/* S4 system (navy section) */
.cw-sys { display: grid; grid-template-columns: 1.6fr 1fr; padding: 0; overflow: hidden; }
.cw-sys-main { padding: 48px; display: grid; gap: 12px; align-content: start; }
.cw-sys-main .eds-h2 { font-size: 30px; }
.cw-sys-side { padding: 48px; border-inline-start: 1px solid rgba(15,23,42,.08); display: grid; gap: 10px; align-content: center; justify-items: start; }
.cw-sys-side strong { font-size: 32px; line-height: 1.3; color: var(--eds-heading); }
.cw-ticks { display: grid; gap: 8px; }
.cw-book { display: block; max-width: 440px; margin-top: 18px; border-radius: 12px; overflow: hidden; background: var(--eds-ground);
  box-shadow: inset 0 0 0 1px rgba(15,23,42,.08); }
.cw-book i { display: block; border-radius: 4px; }
.cw-book .bar { display: flex; gap: 5px; padding: 8px 10px; background: var(--eds-navy); }
.cw-book .bar b { width: 7px; height: 7px; border-radius: 50%; background: rgba(255,255,255,.35); }
.cw-book .body { display: grid; grid-template-columns: 1fr 96px; gap: 10px; padding: 12px; }
.cw-book .people { display: grid; gap: 10px; align-content: start; order: 2; }
.cw-book .people > span { display: flex; align-items: center; gap: 7px; }
.cw-book .people i { height: 6px; flex: 1; background: rgba(15,23,42,.14); }
.cw-book .people i.av { flex: none; width: 18px; height: 18px; border-radius: 50%; background: var(--eds-tint-2); }
.cw-book .week { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
.cw-book .day { display: grid; gap: 5px; align-content: start; min-height: 104px; padding: 6px 5px; border-radius: 6px; background: var(--eds-surface); }
.cw-book .dh { height: 5px; width: 60%; background: rgba(15,23,42,.18); margin-bottom: 3px; }
.cw-book .ap { background: var(--eds-navy); opacity: .85; } .cw-book .ap.h1 { height: 14px; } .cw-book .ap.h2 { height: 26px; }
.cw-book .ap.new { background: var(--eds-cyan); opacity: 1; transition: opacity .5s ease .9s, transform .5s var(--eds-ease) .9s; }
.cw-sys.seo-rv:not(.seo-in) .cw-book .ap.new { opacity: 0; transform: translateY(-10px); }

/* S5 packages */
.cw-plans { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; margin-top: 44px; align-items: start; }
.cw-plan { position: relative; padding: 30px; display: flex; flex-direction: column; gap: 10px; }
.cw-plan.best { transform: translateY(-14px); box-shadow: var(--eds-raise-hover), inset 0 0 0 2px var(--eds-cyan); }
.cw-badge { position: absolute; top: 22px; left: 22px; padding: 4px 12px; border-radius: var(--eds-r-pill); background: var(--eds-spice);
  color: var(--eds-navy); font-size: 12px; font-weight: 800; }
.cw-plan .eds-h3 { margin: 0; }
.cw-price { margin: 4px 0 2px !important; color: var(--eds-heading); font-size: 16px; font-weight: 700; white-space: nowrap; }
.cw-price strong { font-size: 36px; }
.cw-more summary { cursor: pointer; font-size: 14px; font-weight: 700; color: var(--eds-body); padding: 4px 0; }
.cw-more[open] summary { margin-bottom: 8px; }
.cw-plan .eds-btn { margin-top: 8px; justify-content: center; }
.cw-size { position: relative; display: block; height: 100px; width: 120px; isolation: isolate; }
.cw-size .cw-sk { position: absolute; bottom: 0; right: 0; width: 88px; height: 94px; padding: 8px; gap: 5px; }
.cw-size .cw-row i { height: 16px !important; }
.cw-size.stack .back1 { right: 14px; bottom: 6px; z-index: -1; opacity: .8; }
.cw-size.stack .back2 { right: 28px; bottom: 12px; z-index: -2; opacity: .6; }
.cw-wide { display: grid; grid-template-columns: auto 1fr 1.5fr auto; gap: 32px; align-items: center; padding: 28px 32px; margin-top: 24px; }
.cw-wide .eds-h3 { margin: 0 0 4px; }
.cw-ticks.two { grid-template-columns: 1fr 1fr; gap: 8px 24px; }
.cw-panel { display: grid; grid-template-columns: 46px 1fr; gap: 7px; width: 200px; height: 112px; padding: 8px; }
.cw-panel .nav { background: var(--eds-navy); border-radius: 6px; display: grid; gap: 6px; padding: 8px 6px; align-content: start; }
.cw-panel .nav i { background: rgba(255,255,255,.25); height: 5px; } .cw-panel .nav i.on { background: var(--eds-cyan); }
.cw-panel .main { display: grid; gap: 6px; align-content: start; }
.cw-panel .cw-row i { height: 22px !important; }

/* S6 standards */
.cw-phone { width: 180px; margin-top: 34px; border-radius: 28px; padding: 14px 12px; gap: 8px; box-shadow: var(--eds-raise); }
.cw-phone i.tallb { height: 64px; }
.cw-load { display: block; height: 4px; border-radius: 2px; background: var(--eds-ground); overflow: hidden; }
.cw-load b { display: block; height: 100%; background: var(--eds-cyan); transform-origin: right; transition: transform 1.1s var(--eds-ease) .3s; }
.cw-phone.seo-rv:not(.seo-in) .cw-load b { transform: scaleX(0); }
.cw-phone > i, .cw-phone > .cw-row { transition: opacity .5s ease 1.2s; }
.cw-phone.seo-rv:not(.seo-in) > i, .cw-phone.seo-rv:not(.seo-in) > .cw-row { opacity: 0; }
.cw-list2 { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 34px 44px; }
.cw-list2 .eds-h3 { margin-bottom: 4px; }
/* R2 (owner): the custom page standards as tiles with a light simple border */
.cw-standards .cw-list2 { gap: 16px; }
.cw-standards .cw-list2 > li { padding: 22px 24px; border-radius: 12px; border: 1px solid rgba(15,23,42,.1); background: rgba(255,255,255,.45); }

/* S7 timeline */
.cw-tl { list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; margin-top: 56px; position: relative; }
.cw-tl::before { content: ""; position: absolute; top: 27px; right: 28px; left: calc((100% - 84px) / 4 - 28px); height: 2px; background: rgba(15,23,42,.12); }
.cw-tl::after { content: ""; position: absolute; top: 26px; right: 28px; left: calc((100% - 84px) / 4 - 28px); height: 4px; border-radius: 2px; background: var(--eds-spice);
  transform-origin: right; transition: transform 1.6s var(--eds-ease) .2s; }
.cw-tl.seo-rv:not(.seo-in)::after { transform: scaleX(0); }
.cw-tl li { position: relative; z-index: 1; }
.cw-dot { display: flex; width: 56px; height: 56px; border-radius: 50%; background: var(--eds-surface); box-shadow: var(--eds-raise-light);
  align-items: center; justify-content: center; color: var(--eds-spice); font-size: 22px; font-weight: 800; margin-bottom: 18px; }
.cw-step-draw { width: 132px; height: 86px; margin-bottom: 16px; padding: 9px; gap: 5px; transition: opacity .5s ease, transform .5s var(--eds-ease);
  transition-delay: calc(var(--d) + .3s); }
.cw-tl.seo-rv:not(.seo-in) .cw-step-draw { opacity: 0; transform: translateY(10px); }
.cw-sk-brief i { height: 5px; }
.cw-sk-wire i { background: transparent; box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.2); border-radius: 3px; }
.cw-sk-wire i.b { height: 28px; background: transparent; }
.cw-sk-code { background: var(--eds-navy); }
.cw-sk-code i { height: 5px; background: rgba(255,255,255,.28); }
.cw-sk-code i.in { width: 70%; margin-inline-start: 12px; background: var(--eds-cyan); opacity: .7; }
.cw-sk-code i.in2 { width: 48%; margin-inline-start: 12px; }
.cw-sk-live { position: relative; }
.cw-sk-live .cw-row i { height: 14px !important; }
.cw-cursor { position: absolute; bottom: 12px; left: 16px; width: 11px; height: 15px; background: var(--eds-navy);
  clip-path: polygon(0 0, 100% 70%, 45% 65%, 30% 100%); }

/* S9 why */
.cw-why .hub-head { gap: 16px; }

/* S11 quote */
.cw-quote-tile { display: grid; grid-template-columns: 1fr 1.15fr; gap: 48px; padding: 56px; align-items: center; }
.cw-quote-text { display: grid; gap: 16px; justify-items: start; }
.cw-form { max-width: none; margin: 0; }
.cw-form select.eds-input { appearance: auto; }
.cw-form .eds-btn-block { padding: 16px; font-size: 16px; }
.cw-quote-text .eds-btn-ghost { box-shadow: inset 0 0 0 1.5px rgba(10,31,68,.22); padding-inline: 26px; }

@media (max-width: 991px) {
  .cw-vs { grid-template-columns: 1fr; gap: 16px; }
  .cw-col.labels { display: none; }
  .cw-col { grid-template-rows: none; }
  .cw-col.ours { margin: 0; }
  .cw-col.theirs { background: rgba(255,255,255,.5); border-radius: var(--eds-r-card); }
  .cw-col > div:not(:first-child) { flex-direction: column; align-items: flex-start; gap: 2px; padding: 12px 22px; }
  .cw-col > div:not(:first-child)::before { content: attr(data-label); font-size: 13px; font-weight: 700; color: var(--eds-disabled); }
  .cw-type-list > li { grid-template-columns: 48px 1fr; }
  .cw-type-draw { display: none; }
  .cw-sys { grid-template-columns: 1fr; }
  .cw-sys-main, .cw-sys-side { padding: 28px 22px; }
  .cw-sys-side { border-inline-start: 0; border-top: 1px solid rgba(15,23,42,.08); }
  .cw-plans { grid-template-columns: 1fr; }
  .cw-plan.best { transform: none; order: -1; }
  .cw-wide { grid-template-columns: 1fr; gap: 18px; padding: 26px 22px; }
  .cw-ticks.two { grid-template-columns: 1fr; }
  .cw-phone { display: none; }
  .cw-list2 { grid-template-columns: 1fr; gap: 22px; }
  .cw-tl { grid-template-columns: 1fr 1fr; gap: 32px 20px; }
  .cw-tl::before, .cw-tl::after { display: none; }
  .cw-quote-tile { grid-template-columns: 1fr; gap: 28px; padding: 30px 20px; }
  .cw-form { grid-template-columns: 1fr; }
}
@media (max-width: 575px) { .cw-tl { grid-template-columns: 1fr; } }
/* phones (owner 2026-12-07): number beside the step, joined by a line */
@media (max-width: 575px) {
  .cw-tl { gap: 26px; margin-top: 36px; }
  .cw-tl li { display: grid; grid-template-columns: 44px minmax(0, 1fr); column-gap: 14px; justify-items: start; align-content: start; }
  .cw-tl li > .cw-dot { grid-column: 1; grid-row: 1 / span 3; align-self: start; width: 44px; height: 44px; margin: 0; font-size: 18px; }
  .cw-tl li > :not(.cw-dot) { grid-column: 2; }
  .cw-tl li .cw-step-draw { margin-bottom: 10px; }
  .cw-tl li:not(:last-child)::after { content: ""; position: absolute; right: 21px; top: 50px; bottom: -20px; width: 2px; background: rgba(15,23,42,.14); }
  .pat-navy .cw-tl li:not(:last-child)::after { background: rgba(255,255,255,.2); }
}
/* responsive pass 2026-12-07 (T-067), shared by every kit page: */
@media (min-width: 576px) and (max-width: 991px) {
  /* tablet: plans two per row instead of one half-empty card per row; an odd last one sits centred */
  .cw-plans { grid-template-columns: 1fr 1fr; align-items: stretch; }
  .cw-plans > .cw-plan:nth-last-child(1 of .cw-plan):nth-child(odd of .cw-plan):not(.best),
  .cw-plans > .cw-plan:nth-child(even of .cw-plan):has(+ .cw-plan.best:nth-last-child(1 of .cw-plan)) { /* best is moved first */ grid-column: 1 / -1; justify-self: center; width: calc(50% - 11px); }
}
@media (pointer: coarse) { .cw-more summary { padding: 12px 0; } } /* 44px tap target */
@media (prefers-reduced-motion: reduce) {
  .cw-load b, .cw-phone > i, .cw-phone > .cw-row, .cw-tl::after, .cw-step-draw, .cw-book .ap.new { transition: none !important; }
  .cw-sys.seo-rv:not(.seo-in) .cw-book .ap.new { opacity: 1; transform: none; }
  .cw-phone.seo-rv:not(.seo-in) .cw-load b, .cw-tl.seo-rv:not(.seo-in)::after, .cw-tl.seo-rv:not(.seo-in) .cw-step-draw { transform: none; opacity: 1; }
  .cw-phone.seo-rv:not(.seo-in) > i, .cw-phone.seo-rv:not(.seo-in) > .cw-row { opacity: 1; }
}
`;
