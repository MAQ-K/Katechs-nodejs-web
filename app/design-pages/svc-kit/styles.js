// KIT_CSS: the shared look for the app, marketing and hosting pages, on top of EDS + HUB + CW + PATTERN CSS.
// Animated start states are written as ".X.seo-rv:not(.seo-in)"; the default is the end state (reduced motion).
export const KIT_CSS = `
.kit-chips { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 22px; }
.kit-chips.center { justify-content: center; }
.kit-path-tag { display: inline-block; margin-bottom: 8px; }
.kit-chips-label { font-size: 14px; font-weight: 700; color: var(--eds-body); }
.kit-chip { padding: 7px 14px; border-radius: 8px; background: var(--eds-surface); box-shadow: var(--eds-raise-light); font-size: 14px; font-weight: 700; color: var(--eds-heading); }
.kit-rows.two { display: grid; grid-template-columns: 1fr 1fr; column-gap: 48px; }
.kit-rows.two > li:nth-child(2) { border-top: 0; }

/* plans */
.kit-plan-draw { display: flex; align-items: flex-end; height: 100px; margin-bottom: 6px; }
.kit-per { font-size: 15px; font-weight: 700; color: var(--eds-body); }
.kit-sub { margin-top: -6px; }
.kit-quote-price { font-size: 22px; font-weight: 700; color: var(--eds-body); margin: 8px 0 18px; }
.kit-plans-sec .cw-plan { display: flex; flex-direction: column; }
.kit-plans-sec .cw-plan .eds-btn { margin-top: auto; }

/* timeline: 4 or 5 steps */
.cw-tl.kit-tl5 { grid-template-columns: repeat(5, 1fr); gap: 24px; }
.cw-tl.kit-tl5::before, .cw-tl.kit-tl5::after { left: calc((100% - 96px) / 5 - 28px); }
.kit-step-draw { display: block; }
.kit-step-draw .cw-step-draw { width: 124px; }
.pat-navy .cw-tl::before { background: rgba(255,255,255,.18); }
.pat-navy .cw-dot { box-shadow: none; }
.kit-stepbars > span { display: flex; align-items: flex-end; gap: 6px; height: 50px; }
.kit-stepbars b { flex: 1; border-radius: 3px 3px 0 0; background: var(--eds-tint-2, #cdeffa); }
.kit-stepbars b:nth-child(1) { height: 60%; } .kit-stepbars b:nth-child(2) { height: 85%; background: var(--eds-cyan); }
.kit-stepbars b:nth-child(3) { height: 40%; } .kit-stepbars b:nth-child(4) { height: 70%; }

/* hosting: slow browser */
.kit-browser { justify-self: center; width: 100%; max-width: 600px; min-height: 440px; align-content: space-between; padding: 22px; gap: 16px; box-shadow: var(--eds-raise); }
.kit-browser .dots { display: flex; gap: 5px; } .kit-browser .dots i { width: 12px; height: 12px; border-radius: 50%; }
.kit-browser .load { height: 6px; border-radius: 2px; background: rgba(15,23,42,.08); overflow: hidden; }
.kit-browser .load b { display: block; height: 100%; width: 30%; background: var(--eds-cyan); animation: kit-crawl 6s var(--eds-ease) infinite; }
@keyframes kit-crawl { 0% { width: 4%; } 70% { width: 34%; } 100% { width: 36%; } }
.kit-browser .spin { width: 72px; height: 72px; margin: 18px auto; border-radius: 50%; border: 6px solid rgba(15,23,42,.08); border-top-color: var(--eds-navy); animation: kit-spin 1.1s linear infinite; }
@keyframes kit-spin { to { transform: rotate(360deg); } }
.kit-browser .fade { display: grid; gap: 14px; opacity: .3; }
.kit-browser .fade i.b { height: 90px; }

/* hosting: plans */
.kit-accts { display: grid; grid-template-columns: repeat(5, 15px); gap: 5px; }
.kit-accts i { height: 15px; border-radius: 3px; background: rgba(15,23,42,.1); }
.kit-accts i:first-child { background: var(--eds-navy); }
.kit-srv { display: grid; gap: 5px; width: 96px; padding: 8px; border-radius: 10px; background: var(--eds-surface); box-shadow: var(--eds-raise-light); }
.kit-srv i { position: relative; height: 16px; border-radius: 4px; background: var(--eds-ground); }
.kit-srv i::after { content: ""; position: absolute; left: 7px; top: 5px; width: 6px; height: 6px; border-radius: 50%; background: var(--eds-cyan); }

/* hosting: the move (on navy) */
.kit-move { display: grid; grid-template-columns: 170px 1fr 170px; align-items: center; gap: 26px; max-width: 780px; margin: 40px auto 8px; }
.kit-move .kit-srv { width: 100%; box-shadow: none; }
.kit-move .kit-srv.old { opacity: .45; }
.kit-move .lane { position: relative; border-top: 2px dashed rgba(255,255,255,.4); }
.kit-move .tok { position: absolute; top: -15px; right: calc(100% - 28px); width: 28px; height: 28px; border-radius: 8px; background: var(--eds-cyan);
  transition: right 1.8s var(--eds-ease) .4s; }
.kit-move.seo-rv:not(.seo-in) .tok { right: 0; }
.kit-move .site { grid-column: 1 / -1; justify-self: center; display: flex; align-items: center; gap: 10px; padding: 9px 16px; border-radius: 100px; background: var(--eds-surface); }
.kit-move .site i { width: 10px; height: 10px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 0 4px rgba(34,197,94,.18); }
.kit-move .site s { display: block; width: 120px; height: 8px; border-radius: 4px; background: rgba(15,23,42,.1); }

/* hosting: checklist */
.kit-check { justify-self: center; width: 100%; max-width: 420px; padding: 20px; gap: 14px; box-shadow: var(--eds-raise); }
.kit-check .ck { display: grid; grid-template-columns: 22px 1fr; gap: 12px; align-items: center; }
.kit-check .ck b { width: 22px; height: 22px; border-radius: 6px; box-shadow: inset 0 0 0 2px rgba(15,23,42,.18); position: relative; transition: background-color .3s ease; transition-delay: calc(var(--d) + .4s); background: var(--eds-cyan); }
.kit-check .ck b::after { content: "✓"; position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: var(--eds-navy); }
.kit-check.seo-rv:not(.seo-in) .ck b { background: transparent; }
.kit-check.seo-rv:not(.seo-in) .ck b::after { opacity: 0; }

/* marketing: funnel */
.kit-funnel { display: grid; gap: 10px; justify-items: center; width: 100%; max-width: 440px; justify-self: center; }
.kit-funnel i { display: block; height: 52px; border-radius: 10px; background: var(--eds-surface); box-shadow: var(--eds-raise-light); transition: width 1s var(--eds-ease); }
.kit-funnel i:nth-child(1) { width: 100%; } .kit-funnel i:nth-child(2) { width: 78%; transition-delay: .15s; }
.kit-funnel i:nth-child(3) { width: 56%; transition-delay: .3s; } .kit-funnel i:nth-child(4) { width: 34%; background: var(--eds-cyan); transition-delay: .45s; }
.kit-funnel.seo-rv:not(.seo-in) i { width: 100%; }

/* phones (social, app) */
.kit-phone { width: 230px; border-radius: 30px; padding: 18px 14px; gap: 10px; justify-self: center; box-shadow: var(--eds-raise); }
.kit-phone .top { display: grid; grid-template-columns: 22px 1fr; gap: 8px; align-items: center; }
.kit-phone i.av { width: 22px; height: 22px; border-radius: 50%; background: var(--eds-tint-2, #cdeffa); }
.kit-phone i.post { height: 120px; }
.kit-phone .cm { display: grid; grid-template-columns: 22px 1fr; gap: 8px; align-items: center; padding: 7px; border-radius: 9px; background: var(--eds-ground); }
.kit-phone .cm.reply { margin-inline-start: 26px; background: var(--eds-surface); box-shadow: inset 0 0 0 2px var(--eds-cyan); transition: opacity .5s ease .8s, transform .5s var(--eds-ease) .8s; }
.kit-social.seo-rv:not(.seo-in) .cm.reply { opacity: 0; transform: translateY(-10px); }
.kit-phone.dashed { background: transparent; box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.18); }
.kit-phone.dashed i { background: transparent; box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.16); }

/* marketing: report */
.kit-report { justify-self: center; width: 100%; max-width: 460px; padding: 20px; gap: 14px; box-shadow: var(--eds-raise); }
.kit-report .bars { display: flex; align-items: flex-end; gap: 12px; height: 130px; border-bottom: 1px solid rgba(15,23,42,.1); }
.kit-report .bars b { flex: 1; border-radius: 5px 5px 0 0; background: var(--eds-tint-2, #cdeffa); transform-origin: bottom; transition: transform .9s var(--eds-ease); }
.kit-report .bars b:nth-child(1) { height: 70%; } .kit-report .bars b:nth-child(2) { height: 45%; transition-delay: .1s; }
.kit-report .bars b:nth-child(3) { height: 88%; background: var(--eds-cyan); transition-delay: .2s; } .kit-report .bars b:nth-child(4) { height: 32%; transition-delay: .3s; }
.kit-report.seo-rv:not(.seo-in) .bars b { transform: scaleY(0); }
.kit-report svg { width: 100%; height: 46px; } .kit-report polyline { fill: none; stroke: var(--eds-navy); stroke-width: 2.5; stroke-linecap: round; }
.kit-report i.next { height: 32px; border-radius: 8px; background: transparent; box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.16); }
.kit-chan { display: flex; align-items: flex-end; gap: 6px; }
.kit-chan > i { width: 30px; height: 30px; border-radius: 8px; background: rgba(15,23,42,.1); } .kit-chan > i.on { background: var(--eds-navy); }
.kit-chan .doc { width: 56px; height: 74px; padding: 7px; gap: 4px; }

/* app: morph, sum, plan phones */
.kit-morph { position: relative; width: 240px; height: 440px; justify-self: center; }
.kit-morph .kit-phone { position: absolute; inset: 0; width: 100%; height: 100%; }
.kit-morph .kit-phone i.b { height: 100px; }
.kit-morph .over { clip-path: inset(0 0 0 0); transition: clip-path 1.6s var(--eds-ease) .3s; }
.kit-morph.seo-rv:not(.seo-in) .over { clip-path: inset(0 0 100% 0); }
.kit-sum { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 36px; flex-wrap: wrap; }
.kit-sum i { display: block; width: 84px; height: 54px; border-radius: 12px; background: var(--eds-surface); box-shadow: var(--eds-raise-light); }
.kit-sum i.res { width: 110px; background: var(--eds-cyan); }
.kit-sum em { font-style: normal; font-weight: 700; font-size: 22px; color: var(--eds-disabled); }
.kit-apps { display: flex; align-items: flex-end; gap: 8px; }
.kit-apps .kit-phone { width: 52px; height: 92px; border-radius: 11px; padding: 7px 6px; gap: 4px; box-shadow: var(--eds-raise-light); }
.kit-apps .kit-phone i { height: 4px; } .kit-apps .kit-phone i.b { height: 26px; } .kit-apps .kit-phone .cw-row { display: none; }
.kit-apps .dash { width: 96px; height: 64px; padding: 7px; gap: 4px; }
.kit-tiles4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 40px; }
.kit-tiles4 > li { list-style: none; padding: 22px 24px; border-radius: 12px; border: 1px solid rgba(15,23,42,.1); background: rgba(255,255,255,.45); }
.kit-tiles4 .eds-h3 { margin-bottom: 4px; }

/* app: the real handset in "custom or template" */
.kit-real { position: relative; display: block; width: 128px; aspect-ratio: 390 / 812; margin: 0 auto; padding: 6px; border-radius: 26px;
  background: linear-gradient(145deg, #e4e7ec, #6b7079 22%, #2b2e34 50%, #8d939c 78%, #3c4047); box-shadow: 0 18px 28px -16px rgba(15,23,42,.55), inset 0 0 0 1px rgba(255,255,255,.3); }
.kit-real::before, .kit-real::after { content: ""; position: absolute; width: 3px; border-radius: 2px; background: #7d828a; }
.kit-real::before { left: -3px; top: 50px; height: 24px; box-shadow: 0 32px 0 #7d828a; }
.kit-real::after { right: -3px; top: 66px; height: 40px; }
.kit-real .scr { display: block; height: 100%; border: 3px solid #05070a; border-radius: 21px; background: #fff; overflow: hidden; }
.kit-real img { display: block; width: 100%; height: 100%; object-fit: cover; }
.kit-real .isl { position: absolute; top: 13px; left: 50%; width: 34px; height: 10px; margin-left: -17px; border-radius: 99px; background: #05070a; }
.kit-real .tpl { display: flex; flex-direction: column; gap: 8px; height: 100%; padding: 28px 9px 10px; }
.kit-real .tpl i { display: block; height: 8px; border-radius: 4px; background: #dde1e7; }
.kit-real .tpl i.b { height: 62px; border-radius: 8px; }
.kit-real .tpl span { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; } .kit-real .tpl span i { height: 40px; border-radius: 7px; }
.kit-real .tpl i.c { height: 20px; margin-top: auto; border-radius: 99px; }

/* work slots (no real material yet) */
.kit-slot-list { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; margin-top: 40px; }
.kit-slot-img { display: flex; align-items: center; justify-content: center; aspect-ratio: 4 / 3; margin-bottom: 14px; border-radius: 6px;
  background: var(--eds-band); color: var(--eds-disabled); font-size: 14px; font-weight: 700; }

@media (max-width: 991px) {
  .kit-rows.two { grid-template-columns: 1fr; } .kit-rows.two > li:nth-child(2) { border-top: 1px solid rgba(15,23,42,.08); }
  .cw-tl.kit-tl5 { grid-template-columns: 1fr 1fr; }
  .kit-move { grid-template-columns: 1fr 1fr 1fr; gap: 14px; }
  .kit-tiles4, .kit-slot-list { grid-template-columns: 1fr 1fr; }
  .kit-morph { width: 200px; height: 370px; }
}
@media (max-width: 575px) {
  .cw-tl.kit-tl5 { grid-template-columns: 1fr; }
  .kit-tiles4, .kit-slot-list { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .kit-browser .load b, .kit-browser .spin { animation: none; }
  .kit-move .tok, .kit-check .ck b, .kit-funnel i, .kit-phone .cm.reply, .kit-report .bars b, .kit-morph .over { transition: none !important; }
}
`;
