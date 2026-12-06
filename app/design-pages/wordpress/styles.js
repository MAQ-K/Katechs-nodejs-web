// WordPress page layout (wireframe new-design-system/wireframes/wordpress/02-proposal.html). Builds on the hub base
// (../hub/styles.js) and the custom page's parts (../custom-website/styles.js: drawings, plans, timeline, quote);
// only the WordPress-only parts live here (.wp-*). Never edit style.scss.
export const WP_CSS = `
/* S2 drawn control panel */
.wp-admin { display: grid; grid-template-columns: 118px 1fr; height: 380px; border-radius: 14px; overflow: hidden;
  background: var(--eds-surface); box-shadow: var(--eds-raise); }
.wp-admin i { display: block; height: 7px; border-radius: 4px; background: rgba(15,23,42,.12); }
.wp-admin .side { background: var(--eds-navy); display: grid; gap: 13px; padding: 22px 16px; align-content: start; }
.wp-admin .side i { background: rgba(255,255,255,.22); }
.wp-admin .side i.logo { width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,.14); margin-bottom: 8px; }
.wp-admin .side i.on { background: var(--eds-cyan); }
.wp-admin .main { padding: 20px; display: grid; gap: 16px; align-content: start; }
.wp-admin .bar { display: flex; justify-content: space-between; align-items: center; }
.wp-admin .bar i.t { width: 38%; height: 12px; background: var(--eds-heading); opacity: .75; }
.wp-admin .bar i.add { width: 96px; height: 30px; border-radius: var(--eds-r-btn); background: var(--eds-cyan); }
.wp-admin .list { display: grid; gap: 10px; }
.wp-admin .item { display: grid; grid-template-columns: 62px 1fr 52px; gap: 14px; align-items: center; padding: 10px; border-radius: 10px;
  background: var(--eds-ground); }
.wp-admin .item i.thumb { height: 42px; border-radius: 6px; background: linear-gradient(135deg, #bfeefa, var(--eds-tint)); }
.wp-admin .item span { display: grid; gap: 7px; }
.wp-admin .item i.s { width: 70%; } .wp-admin .item i.xs { width: 40%; }
.wp-admin .item i.pill { height: 18px; border-radius: 9px; background: rgba(15,23,42,.08); }
.wp-admin .item.new { background: var(--eds-surface); box-shadow: var(--eds-raise-light), inset 0 0 0 2px var(--eds-cyan); }
.wp-admin .item.new i.pill { background: var(--eds-spice); }
.wp-admin .item.new { transition: opacity .6s ease .9s, transform .6s var(--eds-ease) .9s; }
.wp-admin.seo-rv:not(.seo-in) .item.new { opacity: 0; transform: translateY(-14px); }

/* S3 three columns */
.wp-cols { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-top: 52px; }
.wp-col-draw { height: 172px; margin-bottom: 24px; gap: 7px; padding: 12px; }
.wp-cols .cw-no { display: block; margin-bottom: 10px; font-size: 30px; }
.wp-cols .eds-h3 { font-size: 22px; }
.cw-news { display: grid; grid-template-columns: 1.3fr 1fr; gap: 6px; }
.cw-news > span { display: grid; gap: 6px; align-content: start; }
.cw-shopbar { display: grid; grid-template-columns: 1fr 22px; gap: 6px; align-items: center; }
.cw-shopbar i.cart { height: 16px; border-radius: 4px; background: var(--eds-spice); }
.cw-sk-shop i.c { justify-self: end; }

/* S4 sizes: Arabic + English pages side by side */
.cw-size.two { display: flex; gap: 8px; width: auto; }
.cw-size.two .cw-sk { position: static; width: 82px; height: 94px; }
.cw-size.two .mirror { direction: ltr; }
.cw-size .cw-sk-shop { width: 104px; }
.cw-size .cw-sk-shop .cw-row i { height: 16px !important; }

/* S5 plugin switches on the navy */
.wp-plugins { display: grid; gap: 12px; width: 270px; margin-top: 34px; padding: 16px; border-radius: 14px;
  background: rgba(255,255,255,.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); }
.wp-plugins > span { display: flex; align-items: center; gap: 14px; }
.wp-plugins i { flex: 1; display: block; height: 7px; border-radius: 4px; background: rgba(255,255,255,.22); }
.wp-plugins i.s { flex: none; width: 70%; } .wp-plugins i.xs { flex: none; width: 48%; }
.wp-plugins > span i { margin-inline-end: auto; }
.wp-plugins .sw { flex: none; position: relative; width: 34px; height: 18px; border-radius: 9px; background: rgba(255,255,255,.18);
  transition: background-color .4s ease; transition-delay: calc(var(--d) + .5s); }
.wp-plugins .sw::after { content: ""; position: absolute; top: 3px; right: 3px; width: 12px; height: 12px; border-radius: 50%; background: #fff;
  transition: transform .4s var(--eds-ease); transition-delay: calc(var(--d) + .5s); }
.wp-plugins .sw.on { background: var(--eds-cyan); }
.wp-plugins .sw.on::after { transform: translateX(-16px); }
.wp-plugins.seo-rv:not(.seo-in) .sw.on { background: rgba(255,255,255,.18); }
.wp-plugins.seo-rv:not(.seo-in) .sw.on::after { transform: none; }
.wp-standards .cw-list2 .eds-h3 { color: #fff; }

/* S6 step 4: the control panel with a cursor (training) */
.cw-sk-train { position: relative; }
.cw-mini-admin { display: grid; grid-template-columns: 30px 1fr; gap: 7px; height: 100%; }
.cw-mini-admin .nav { background: var(--eds-navy); border-radius: 5px; display: grid; gap: 5px; padding: 6px 5px; align-content: start; }
.cw-mini-admin .nav i { height: 4px; background: rgba(255,255,255,.3); } .cw-mini-admin .nav i.on { background: var(--eds-cyan); }
.cw-mini-admin .main { display: grid; gap: 6px; align-content: start; }

@media (max-width: 991px) {
  .wp-admin { height: 300px; grid-template-columns: 80px 1fr; }
  .wp-cols { grid-template-columns: 1fr; gap: 44px; }
  .wp-plugins { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .wp-admin .item.new, .wp-plugins .sw, .wp-plugins .sw::after { transition: none !important; }
  .wp-admin.seo-rv:not(.seo-in) .item.new { opacity: 1; transform: none; }
  .wp-plugins.seo-rv:not(.seo-in) .sw.on { background: var(--eds-cyan); }
  .wp-plugins.seo-rv:not(.seo-in) .sw.on::after { transform: translateX(-16px); }
}
`;
