// Online store page layout (wireframe new-design-system/wireframes/online-store/02-proposal.html, R2). Builds on the
// hub base (../hub/styles.js), the shared patterns and the custom page's parts (../custom-website/styles.js: drawings,
// plans, timeline, quote); only the online-store parts live here (.os-*). Never edit style.scss.
export const OS_CSS = `
/* S2 three ways to sell (owner: no table) */
.os-path-list { list-style: none; max-width: 1080px; margin: 44px auto 0; }
.os-path-list > li { display: grid; grid-template-columns: 132px 1fr 1.25fr; gap: 40px; align-items: center; padding: 28px 32px; }
.os-path-list > li + li { border-top: 1px solid rgba(15,23,42,.09); }
.os-path-list > li.ours { padding: 36px 32px; margin-bottom: 10px; box-shadow: var(--eds-raise); }
.os-path-list > li.ours + li { border-top: 0; }
.os-path-list > li:not(.ours) .os-path-draw { opacity: .6; }
.os-path-draw { width: 132px; }
.os-path-list .eds-h3 { margin: 0; font-size: 22px; }
.os-fit { margin: 8px 0 0; font-size: 18px; font-weight: 700; color: var(--eds-heading); line-height: 1.6; }
.os-fit small, .os-facts dt { display: block; font-size: 12.5px; font-weight: 700; color: var(--eds-disabled); }
.os-facts { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 32px; margin: 0; }
.os-facts dd { margin: 2px 0 0; font-size: 15.5px; font-weight: 700; color: var(--eds-body); }
.os-path-list > li.ours .os-facts dd { color: var(--eds-heading); }
.cw-sk i.frame { height: 12px; border-radius: 4px; background: rgba(15,23,42,.4); }
.cw-plug { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
.cw-plug i { height: 13px !important; background: transparent !important; box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.22); border-style: dashed; }

/* S3 the order's journey */
.os-journey { position: relative; margin-top: 52px; }
.os-journey::before { content: ""; position: absolute; top: 237px; right: 16.6%; left: 16.6%; border-top: 2px dashed rgba(15,23,42,.22); }
.os-stations { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 48px; position: relative; }
.os-token { position: absolute; z-index: 2; top: 223px; right: calc(83.4% - 15px); width: 30px; height: 30px; border-radius: 8px;
  background: var(--eds-spice); box-shadow: 0 0 0 6px var(--eds-band); transition: right 1.8s var(--eds-ease) .4s; }
.os-journey.seo-rv:not(.seo-in) .os-token { right: calc(16.6% - 15px); }
.os-station { height: 224px; margin-bottom: 40px; padding: 14px; gap: 9px; box-shadow: var(--eds-raise); }
.os-stations .cw-no { display: block; margin-bottom: 10px; font-size: 30px; }
.os-stations .eds-h3 { font-size: 22px; }
.os-station i.t { height: 10px; width: 46%; background: var(--eds-heading); opacity: .75; }
.os-st-front .prod { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.os-st-front .prod > span { display: grid; gap: 8px; align-content: start; }
.os-st-front i.img { height: 150px; border-radius: 8px; background: linear-gradient(135deg, #bfeefa, var(--eds-tint)); }
.os-st-front i.buy { height: 26px; margin-top: 10px; border-radius: var(--eds-r-btn); background: var(--eds-cyan); }
.os-st-orders .o { display: grid; grid-template-columns: 1fr 54px; gap: 10px; align-items: center; padding: 9px 10px; border-radius: 8px; background: var(--eds-ground); }
.os-st-orders .o > span { display: grid; gap: 6px; }
.os-st-orders i.tag { height: 16px; border-radius: 8px; background: rgba(15,23,42,.1); }
.os-st-orders .o.new { background: var(--eds-surface); box-shadow: var(--eds-raise-light), inset 0 0 0 2px var(--eds-cyan);
  transition: opacity .6s ease 1.9s, transform .6s var(--eds-ease) 1.9s; }
.os-st-orders .o.new i.tag { background: var(--eds-spice); }
.os-journey.seo-rv:not(.seo-in) .os-st-orders .o.new { opacity: 0; transform: translateY(-12px); }
.os-st-links { position: relative; display: block; }
.os-st-links svg { position: absolute; inset: 14px; width: calc(100% - 28px); height: calc(100% - 28px); }
.os-st-links path { fill: none; stroke: rgba(15,23,42,.28); stroke-width: 2; stroke-dasharray: 5 5; vector-effect: non-scaling-stroke; }
.os-st-links i { position: absolute; transform: translate(50%, -50%); border-radius: 10px; }
.os-st-links .core { right: 50%; top: 52%; width: 74px; height: 74px; background: var(--eds-navy); }
.os-st-links .n { width: 62px; height: 42px; background: var(--eds-surface); box-shadow: inset 0 0 0 2px var(--eds-tint-2); }
.os-st-links .n1 { right: 50%; top: 18%; } .os-st-links .n2 { right: 82%; top: 82%; } .os-st-links .n3 { right: 18%; top: 82%; }

/* S4 two plans */
.os-plans { grid-template-columns: 1fr 1fr; max-width: 940px; margin-inline: auto; }
.os-plans .cw-size .cw-sk { width: 104px; }
.os-branches { display: flex; align-items: flex-end; gap: 12px; height: 100px; }
.os-branches .cw-sk { width: 96px; height: 94px; padding: 8px; gap: 5px; }
.os-branches .cw-sk .cw-row i { height: 16px !important; }
.os-branches > i { position: relative; width: 46px; height: 40px; border-radius: 8px; background: var(--eds-surface); box-shadow: inset 0 0 0 2px var(--eds-tint-2); }
.os-branches > i::before { content: ""; position: absolute; top: 50%; right: 100%; width: 12px; border-top: 2px dashed rgba(15,23,42,.25); }

/* S5 standards on the navy: checkout phone + bordered tiles */
.os-checkout { width: 200px; margin-top: 34px; border-radius: 28px; padding: 16px 14px; gap: 10px; box-shadow: none; }
.os-checkout .steps { display: flex; gap: 6px; }
.os-checkout .steps i { flex: 1; height: 5px; background: rgba(15,23,42,.12); } .os-checkout .steps i.on { background: var(--eds-cyan); }
.os-checkout i.t { width: 50%; height: 9px; background: var(--eds-heading); opacity: .75; margin-top: 4px; }
.os-checkout i.f { height: 30px; border-radius: 7px; background: var(--eds-surface); box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.14); }
.os-checkout .pay { display: block; height: 34px; margin-top: 4px; border-radius: var(--eds-r-btn); background: rgba(15,23,42,.1); overflow: hidden; }
.os-checkout .pay b { display: block; height: 100%; background: var(--eds-cyan); transform-origin: right; transition: transform 1s var(--eds-ease) .6s; }
.os-checkout.seo-rv:not(.seo-in) .pay b { transform: scaleX(0); }
.os-tiles { gap: 16px; }
.os-tiles > li { padding: 22px 24px; border-radius: 12px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.03); }
.os-standards .os-tiles .eds-h3 { color: #fff; }

/* S6 step drawings */
.cw-sk-trio { grid-template-columns: repeat(3, 1fr); gap: 5px; }
.cw-trio { display: grid; gap: 4px; align-content: start; padding: 4px; border-radius: 4px; box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.18); }
.cw-trio i { height: 4px !important; } .cw-trio i.b { height: 22px !important; background: transparent; box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.14); }
.cw-linked { display: grid; grid-template-columns: 1fr 28px; gap: 6px; align-items: center; }
.cw-linked i.pay { height: 18px; border-radius: 4px; background: var(--eds-cyan); }
.cw-sk-linked .cw-row i { height: 14px !important; }
.cw-sk-first i.note1 { width: 40px; height: 16px; border-radius: 8px; background: var(--eds-spice); margin-bottom: 4px; }

@media (max-width: 991px) {
  .os-path-list > li { grid-template-columns: 1fr; gap: 16px; padding: 24px 20px; }
  .os-path-draw { width: 110px; }
  .os-journey::before, .os-token { display: none; }
  .os-stations { grid-template-columns: 1fr; gap: 44px; }
  .os-checkout { display: none; }
}
@media (max-width: 575px) { .os-facts { grid-template-columns: 1fr; gap: 10px; } .os-plans { grid-template-columns: 1fr; } } /* plans: 2 per row down to tablet (responsive pass 2026-12-07) */
@media (prefers-reduced-motion: reduce) {
  .os-token, .os-st-orders .o.new, .os-checkout .pay b { transition: none !important; }
  .os-journey.seo-rv:not(.seo-in) .os-token { right: calc(83.4% - 15px); }
  .os-journey.seo-rv:not(.seo-in) .os-st-orders .o.new { opacity: 1; transform: none; }
  .os-checkout.seo-rv:not(.seo-in) .pay b { transform: none; }
}
`;
