// Salla store page layout (wireframe new-design-system/wireframes/salla-store/02-proposal.html). Builds on the hub
// base, the shared patterns, the custom page's parts and the online store page's parts (plans, drawings); only the
// Salla parts live here (.sl-*). Never edit style.scss.
export const SL_CSS = `
/* S2 merchant app on a phone */
.sl-phone { justify-self: center; width: 250px; border-radius: 32px; padding: 18px 14px; gap: 10px; box-shadow: var(--eds-raise); }
.sl-phone i.t { width: 44%; height: 10px; background: var(--eds-heading); opacity: .75; }
.sl-phone .sales { display: grid; gap: 8px; padding: 10px; border-radius: 10px; background: var(--eds-ground); }
.sl-phone .bars { display: flex; align-items: flex-end; gap: 5px; height: 54px; }
.sl-phone .bars b { flex: 1; border-radius: 3px 3px 0 0; background: var(--eds-tint-2); }
.sl-phone .bars b:last-child { background: var(--eds-cyan); }
.sl-phone .o { display: grid; grid-template-columns: 22px 1fr 40px; gap: 9px; align-items: center; padding: 9px; border-radius: 9px; background: var(--eds-ground); }
.sl-phone .o > span { display: grid; gap: 6px; }
.sl-phone i.av { width: 22px; height: 22px; border-radius: 50%; background: var(--eds-tint-2); }
.sl-phone i.tag { height: 14px; border-radius: 7px; background: rgba(15,23,42,.1); }
.sl-phone .o.new { background: var(--eds-surface); box-shadow: var(--eds-raise-light), inset 0 0 0 2px var(--eds-cyan);
  transition: opacity .6s ease .8s, transform .6s var(--eds-ease) .8s; }
.sl-phone .o.new i.tag { background: var(--eds-spice); }
.sl-phone.seo-rv:not(.seo-in) .o.new { opacity: 0; transform: translateY(-14px); }

/* S3 the store handed over ready: 3 numbered layers */
.sl-items { list-style: none; margin-top: 8px; }
.sl-items > li { display: grid; grid-template-columns: 60px 1fr; gap: 16px; padding: 22px 0; }
.sl-items > li + li { border-top: 1px solid rgba(15,23,42,.08); }
.sl-items .eds-h3 { font-size: 21px; margin-bottom: 4px; }
.sl-store { padding: 16px; gap: 14px; box-shadow: var(--eds-raise); }
.sl-store .top { display: grid; grid-template-columns: 30px 1fr 26px; gap: 10px; align-items: center; }
.sl-store .top i.logo { height: 22px; border-radius: 6px; background: var(--eds-navy); }
.sl-store .top i.cart { height: 18px; border-radius: 5px; background: var(--eds-spice); }
.sl-store .layer { position: relative; display: grid; gap: 8px; padding: 12px; border-radius: 10px; box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.12);
  transition: opacity .6s ease, transform .6s var(--eds-ease); }
.sl-store .layer b { position: absolute; top: -12px; left: -12px; display: flex; align-items: center; justify-content: center; width: 30px; height: 30px;
  border-radius: 50%; background: var(--eds-spice); color: var(--eds-navy); font-size: 12px; font-weight: 800; }
.sl-store i.banner { height: 84px; border-radius: 8px; background: linear-gradient(135deg, #bfeefa, var(--eds-tint)); }
.sl-store .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.sl-store .grid i { height: 52px; border-radius: 7px; background: var(--eds-ground); }
.sl-store .chk { display: grid; grid-template-columns: 1fr 1fr 96px; gap: 8px; }
.sl-store .chk i { height: 30px; border-radius: 7px; background: var(--eds-surface); box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.14); }
.sl-store .chk i.pay { background: var(--eds-cyan); box-shadow: none; border-radius: var(--eds-r-btn); }
.sl-store .l1 { transition-delay: .3s; } .sl-store .l2 { transition-delay: .8s; } .sl-store .l3 { transition-delay: 1.3s; }
.sl-store.seo-rv:not(.seo-in) .layer { opacity: 0; transform: translateY(12px); }

/* S4 advanced plan: store + campaign banner + loyalty card */
.os-grow { display: flex; align-items: flex-end; gap: 10px; height: 100px; }
.os-grow .cw-sk { width: 96px; height: 94px; padding: 8px; gap: 5px; }
.os-grow .cw-sk .cw-row i { height: 16px !important; }
.os-grow i.camp { width: 74px; height: 44px; border-radius: 8px; background: linear-gradient(135deg, #bfeefa, var(--eds-tint)); }
.os-grow i.loyal { width: 54px; height: 34px; border-radius: 7px; background: var(--eds-spice); opacity: .85; }
.sl .cw-plans .cw-size .cw-sk { width: 104px; }

/* S5 the timeline on the navy */
.sl-process .cw-tl::before { background: rgba(255,255,255,.18); }
.sl-process .cw-dot { box-shadow: none; }
.cw-sk-account i.field { height: 14px; background: var(--eds-ground); }
.cw-plans3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }
.cw-plans3 i { height: 20px !important; border-radius: 4px; background: transparent !important; box-shadow: inset 0 0 0 1.5px rgba(15,23,42,.16); }
.cw-plans3 i.on { box-shadow: inset 0 0 0 2px var(--eds-cyan); background: rgba(29,211,248,.12) !important; }

/* S5 step 4 (copied from the WordPress page): the control panel with a cursor (training) */
.cw-sk-train { position: relative; }
.cw-mini-admin { display: grid; grid-template-columns: 30px 1fr; gap: 7px; height: 100%; }
.cw-mini-admin .nav { background: var(--eds-navy); border-radius: 5px; display: grid; gap: 5px; padding: 6px 5px; align-content: start; }
.cw-mini-admin .nav i { height: 4px; background: rgba(255,255,255,.3); } .cw-mini-admin .nav i.on { background: var(--eds-cyan); }
.cw-mini-admin .main { display: grid; gap: 6px; align-content: start; }

@media (max-width: 991px) {
  .sl-phone { width: 220px; margin-top: 10px; }
  .sl-store { margin-top: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .sl-phone .o.new, .sl-store .layer { transition: none !important; }
  .sl-phone.seo-rv:not(.seo-in) .o.new, .sl-store.seo-rv:not(.seo-in) .layer { opacity: 1; transform: none; }
}
`;
