// SEO page layout (the 02-proposal wireframe) on the design system. Everything is scoped under .seo;
// tokens and components come from ../system.js (.eds-*). Never edit style.scss from here.
export const SEO_CSS = `
.seo { background: var(--eds-ground); direction: rtl; overflow-x: clip; }
/* zero-specificity reset, so every class below (and .eds-*) can set its own spacing */
:where(.seo) :where(h1, h2, h3, p, ul, ol, figure, blockquote) { margin: 0; padding: 0; }
.seo a { text-decoration: none; }
.seo-wrap { max-width: 1200px; margin: 0 auto; padding: 0 24px; width: 100%; }
.seo-sec { padding: 104px 0; }
.seo-sec.band { background: var(--eds-band); }
/* desktop: one section = one screen below the bar; it can grow, never cut */
.seo-screen { min-height: calc(100vh - 90px); display: flex; align-items: center; }
.seo-split { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
.seo-split.top { align-items: start; }
.seo-sticky { position: sticky; top: 130px; }
@media (min-width: 992px) {
  .seo-split.seo-cols-a { grid-template-columns: 0.8fr 1.2fr; }
  .seo-split.seo-cols-why { grid-template-columns: 1.15fr 0.85fr; }
  .seo-split.seo-cols-m { grid-template-columns: 0.75fr 1.25fr; }
  .seo-split.seo-cols-faq { grid-template-columns: 0.7fr 1.3fr; }
  .seo-split.seo-cols-q { grid-template-columns: 0.9fr 1.1fr; }
}
.seo-head { display: grid; gap: 12px; max-width: 800px; }
.seo-head.center { text-align: center; margin: 0 auto; justify-items: center; }
.seo-lead { font-size: 18px; line-height: 1.85; color: var(--eds-body); }
.seo .eds-h2 { margin: 0; }
mark.seo-mark { background: linear-gradient(transparent 62%, rgba(224,168,46,.55) 62%); color: inherit; padding: 0 2px;
  -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.seo-inline-link { color: var(--eds-heading); font-weight: 700; box-shadow: inset 0 -2px 0 var(--eds-cyan); }
.seo-inline-link:hover { color: var(--eds-navy-hover); }
.seo-line { border-top: 1px solid rgba(15,23,42,.08); }

/* media placeholders: borderless screen (design system) */
.seo-media { position: relative; border-radius: var(--eds-r-media); background: linear-gradient(135deg,#d9dde3,#c4cad3);
  display: flex; align-items: center; justify-content: center; text-align: center; color: #5b6472; font-size: 14px; padding: 20px; overflow: hidden; }
.seo-media.r169 { aspect-ratio: 16 / 9; }
.seo-play { position: absolute; inset: 0; margin: auto; width: 76px; height: 76px; border-radius: 50%; border: 0; cursor: pointer;
  background: var(--eds-cyan); box-shadow: 0 12px 30px -10px rgba(10,31,68,.45); transition: transform .3s var(--eds-ease); }
.seo-play::after { content: ""; position: absolute; top: 50%; left: 50%; transform: translate(-40%,-50%);
  border-style: solid; border-width: 11px 0 11px 18px; border-color: transparent transparent transparent var(--eds-navy); }
.seo-play:hover { transform: scale(1.06); }
.seo-play:focus-visible { outline: 2px solid var(--eds-navy); outline-offset: 4px; }
.seo-media .seo-dur { position: absolute; bottom: 14px; left: 14px; }
.seo-media .seo-poster { position: absolute; top: 14px; right: 16px; }
.seo-caption { margin-top: 12px; }

/* S1 hero: the site navbar sits over the page top (~115px desktop, ~75px phone), so the hero starts below it */
.seo .seo-hero { min-height: 100vh; padding: 150px 0 64px; }
.seo-hero .eds-hero { margin: 0; }
.seo-hero-sub { font-size: 20px; line-height: 1.8; margin-top: 20px; color: var(--eds-body); max-width: 560px; }
.seo-hero .eds-actions { margin-top: 34px; }
.seo-trust { display: flex; flex-wrap: wrap; margin-top: 34px; font-size: 14px; color: var(--eds-body); row-gap: 8px; }
.seo-trust li { list-style: none; padding: 0 16px; border-inline-start: 1px solid rgba(15,23,42,.14); }
.seo-trust li:first-child { padding-inline-start: 0; border: 0; }

/* S2 problems */
.seo-intro { font-size: 23px; line-height: 1.8; color: var(--eds-heading); max-width: 1000px; margin-bottom: 64px; }
.seo-rows > li { list-style: none; display: grid; grid-template-columns: 40px 1fr; gap: 4px 12px; padding: 20px 0; }
.seo-rows > li + li { border-top: 1px solid rgba(15,23,42,.08); }
.seo-n { font-size: 18px; font-weight: 700; color: var(--eds-disabled); line-height: 1.6; grid-row: span 2; }
.seo-rows .eds-h3 { margin: 0; }
.seo-bridge { margin-top: 28px; font-size: 18px; font-weight: 700; color: var(--eds-heading); }
.seo-problems .eds-eyebrow { display: block; margin-bottom: 6px; }

/* S3 benefits + S7 reasons: text list, no boxes */
.seo-list2 { display: grid; grid-template-columns: 1fr 1fr; gap: 40px 44px; }
.seo-list2 .eds-h3 { margin-bottom: 8px; }

/* S4 services selector */
.seo-svc { display: grid; grid-template-columns: 380px 1fr; gap: 44px; margin-top: 48px; align-items: stretch; }
.seo-svc-list { display: grid; align-content: start; }
.seo-svc-tab { position: relative; display: flex; gap: 14px; align-items: baseline; width: 100%; text-align: start; background: none; border: 0;
  padding: 16px 18px; border-radius: 10px; font: 700 16px/1.5 "Almarai", sans-serif; color: var(--eds-body); cursor: pointer;
  transition: background-color .25s ease, color .25s ease; }
.seo-svc-tab .seo-n { grid-row: auto; font-size: 15px; }
.seo-svc-tab:hover { color: var(--eds-heading); background: rgba(15,23,42,.04); }
.seo-svc-tab[aria-selected="true"] { color: var(--eds-heading); background: var(--eds-surface); box-shadow: var(--eds-raise-light); }
.seo-svc-tab[aria-selected="true"] .seo-n { color: var(--eds-spice); }
.seo-svc-tab:focus-visible { outline: 2px solid var(--eds-navy); outline-offset: 2px; }
.seo-svc-item.off { display: none; } /* a class, not [hidden]: Bootstrap makes [hidden] !important */
.seo-svc-panel { display: flex; flex-direction: column; padding: 48px 44px; }
.seo-svc-big { font-size: 64px; font-weight: 800; line-height: 1; color: var(--eds-spice); }
.seo-svc-item h3 { font-size: 26px; line-height: 1.45; font-weight: 700; color: var(--eds-heading); margin: 18px 0 14px; }
.seo-svc-item p { font-size: 17px; line-height: 1.85; }
.seo-fit { margin-top: 28px; padding: 16px 20px; border-radius: var(--eds-r-btn); background: var(--eds-tint); color: var(--eds-navy); font-weight: 700; }
.seo-svc-note { margin-top: auto; padding-top: 32px; }

/* S5 cases */
.seo-ba { position: relative; border-radius: var(--eds-r-media); overflow: hidden; height: 380px; margin-top: 48px; user-select: none; }
.seo-ba .seo-media { position: absolute; inset: 0; border-radius: 0; }
.seo-ba .after { background: linear-gradient(135deg,#cfd6df,#b7c0cc); }
.seo-ba input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: ew-resize; margin: 0; z-index: 3; }
.seo-ba-handle { position: absolute; top: 0; bottom: 0; width: 2px; background: #fff; z-index: 2; pointer-events: none; }
.seo-ba-handle::after { content: "⟷"; position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); width: 48px; height: 48px;
  border-radius: 50%; background: #fff; box-shadow: var(--eds-raise-light); display: flex; align-items: center; justify-content: center;
  color: var(--eds-navy); font-weight: 700; }
.seo-ba .eds-tag { position: absolute; top: 16px; z-index: 2; }
.seo-ba .tag-before { right: 16px; } .seo-ba .tag-after { left: 16px; }
.seo-ba input:focus-visible ~ .seo-ba-handle::after { outline: 2px solid var(--eds-navy); outline-offset: 2px; }
.seo-cases { display: grid; grid-template-columns: repeat(3,1fr); gap: 44px; margin-top: 64px; }
.seo-met { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; padding-bottom: 18px; border-bottom: 1px solid rgba(15,23,42,.1); }
.seo-met strong { display: block; font-size: 28px; line-height: 1.3; color: var(--eds-heading); }
.seo-met span { font-size: 13px; line-height: 1.5; display: block; }
.seo-case .eds-tag { margin: 18px 0 10px; }
.seo-case .eds-small + .eds-small { margin-top: 6px; }
.seo-case .seo-media { height: 160px; margin-top: 18px; }

/* S6 timeline */
.seo-tl { display: grid; grid-template-columns: repeat(5,1fr); gap: 28px; margin-top: 64px; position: relative; list-style: none; }
.seo-tl::before { content: ""; position: absolute; top: 27px; right: 28px; left: 28px; height: 2px; background: rgba(15,23,42,.1); }
.seo-tl li { position: relative; display: grid; gap: 8px; align-content: start; }
.seo-dot { width: 56px; height: 56px; border-radius: 50%; background: var(--eds-surface); box-shadow: var(--eds-raise-light);
  display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 800; color: var(--eds-spice); margin-bottom: 10px; }

/* S7 testimonial */
.seo-testi { padding: 20px; display: grid; gap: 18px; }
.seo-testi blockquote { font-size: 19px; line-height: 1.75; color: var(--eds-heading); font-weight: 700; padding: 0 6px; }
.seo-testi figcaption { display: flex; gap: 12px; align-items: center; padding: 0 6px 6px; }
.seo-testi figcaption span:last-child { display: grid; }

/* S8 report sheet */
.seo-report { padding: 8px 40px; }
.seo-report li { list-style: none; display: grid; grid-template-columns: 230px 1fr; gap: 24px; padding: 22px 0; align-items: baseline; }
.seo-report li + li { border-top: 1px solid rgba(15,23,42,.08); }
.seo-report b { color: var(--eds-heading); font-size: 17px; }

/* S9 GEO */
.seo-pts { list-style: none; margin-top: 28px; counter-reset: p; }
.seo-pts li { counter-increment: p; display: grid; grid-template-columns: 34px 1fr; gap: 2px 12px; padding: 14px 0; }
.seo-pts li + li { border-top: 1px solid rgba(15,23,42,.08); }
.seo-pts li::before { content: counter(p); grid-row: span 2; width: 28px; height: 28px; border-radius: 50%; background: var(--eds-tint);
  color: var(--eds-navy); font-weight: 700; font-size: 13px; display: flex; align-items: center; justify-content: center; margin-top: 2px; }
.seo-pts b { color: var(--eds-heading); }
.seo-stack { position: relative; height: 520px; }
.seo-stack .seo-media { position: absolute; width: 80%; height: 290px; }
.seo-stack .a { top: 0; left: 0; }
.seo-stack .b { bottom: 0; right: 0; background: linear-gradient(135deg,#cfd6df,#b7c0cc); outline: 10px solid var(--eds-band); }
.seo-geo .seo-bridge { text-align: center; max-width: 860px; margin: 56px auto 0; }

/* S10 FAQ */
.seo-faq .eds-faq { max-width: none; margin: 0; }
.seo-faq .eds-faq-a { color: var(--eds-body); line-height: 1.85; }
.seo-faq .eds-small { margin-top: 14px; }
.seo-faq .eds-btn { margin-top: 28px; }

/* S11 quote */
.seo-ticks { margin-top: 26px; }
.seo-urgency { margin-top: 26px; font-size: 18px; font-weight: 700; color: var(--eds-heading); padding-inline-start: 16px;
  border-inline-start: 3px solid var(--eds-spice); }
.seo-form-tile { padding: 40px; }
.seo-form-tile .eds-form { max-width: none; }
.seo-form-tile select.eds-input { appearance: auto; }
.seo-form-tile .eds-btn-block { padding: 18px; font-size: 16px; }
.seo-form-tile .eds-small { text-align: center; margin-top: 12px; }

/* ---------- interactions + drawn visuals (R2) ---------- */
/* reading progress, above the site navbar */
.seo-progress { position: fixed; top: 0; right: 0; left: 0; height: 3px; background: var(--eds-cyan); transform-origin: right; z-index: 3000; pointer-events: none; }

/* fade-up on scroll (useReveal.js) */
.seo-rv { opacity: 0; transform: translateY(22px); transition: opacity .7s var(--eds-ease) calc(var(--i,0) * 80ms), transform .7s var(--eds-ease) calc(var(--i,0) * 80ms); }
.seo-rv.seo-in { opacity: 1; transform: none; }

/* S1: search results, drawn as lines; "your" row climbs to 1st */
.seo-hero-visual { display: flex; align-items: center; }
.seo-serp { width: 100%; background: var(--eds-surface); border-radius: var(--eds-r-card); box-shadow: var(--eds-raise); padding: 30px 30px 18px; }
.seo-serp-bar { display: flex; align-items: center; gap: 10px; height: 54px; padding: 0 18px 0 8px; border-radius: var(--eds-r-pill); background: var(--eds-ground);
  box-shadow: inset 0 2px 4px rgba(15,23,42,.08), inset 0 -1px 0 rgba(255,255,255,.7); }
.seo-serp-q { width: 38%; height: 10px; border-radius: 5px; background: #c9ced6; }
.seo-serp-caret { width: 2px; height: 22px; background: var(--eds-navy); animation: seoBlink 1s steps(2) infinite; }
.seo-serp-go { margin-inline-start: auto; width: 76px; height: 38px; border-radius: var(--eds-r-pill); background: var(--eds-cyan); }
.seo-serp-list { list-style: none; margin-top: 18px; display: grid; gap: 4px; }
.seo-serp-row { display: grid; grid-template-columns: 1fr; gap: 8px; padding: 16px 18px; border-radius: 12px; background: var(--eds-surface); position: relative; }
.seo-serp-row .l { display: block; height: 8px; border-radius: 4px; background: #e3e6ea; }
.seo-serp-row .url { width: 28%; height: 7px; }
.seo-serp-row .title { width: 62%; height: 12px; background: #cfd4db; }
.seo-serp-row .desc { width: 92%; } .seo-serp-row .desc.short { width: 70%; }
.seo-serp-row.you { background: var(--eds-tint); z-index: 1; box-shadow: var(--eds-raise-light); }
.seo-serp-row.you .title { background: var(--eds-navy); }
.seo-serp-row.you .url { background: var(--eds-spice); }
.seo-serp-row.you .desc { background: #bfeefa; }
@keyframes seoBlink { to { opacity: 0; } }

/* S3: SEO vs ads lines */
.seo-chart { margin-top: 30px; }
.seo-chart svg { width: 100%; height: 170px; display: block; overflow: visible; }
.seo-chart .base { stroke: rgba(15,23,42,.12); stroke-width: 1; }
.seo-chart .stop { stroke: rgba(15,23,42,.18); stroke-width: 1; stroke-dasharray: 4 5; }
.seo-chart .l { fill: none; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; stroke-dasharray: 1; stroke-dashoffset: 0; }
.seo-chart .l.seo { stroke: var(--eds-cyan); stroke-width: 3.5; }
.seo-chart .l.ads { stroke: #a3aab5; stroke-width: 2.5; }
.seo-chart.seo-rv .l { stroke-dashoffset: 1; transition: stroke-dashoffset 1.8s var(--eds-ease) .3s; }
.seo-chart.seo-rv .l.seo { transition-delay: .7s; }
.seo-chart.seo-rv.seo-in .l { stroke-dashoffset: 0; }
.seo-chart figcaption { display: flex; gap: 22px; margin-top: 12px; font-size: 14px; font-weight: 700; color: var(--eds-heading); }
.seo-chart figcaption span { display: inline-flex; align-items: center; gap: 8px; }
.seo-chart .k { width: 18px; height: 3px; border-radius: 2px; display: inline-block; }
.seo-chart .k.seo { background: var(--eds-cyan); } .seo-chart .k.ads { background: #a3aab5; }

/* S4: the chosen service slides in */
.seo-svc-item:not(.off) { animation: seoSwap .45s var(--eds-ease); }
@keyframes seoSwap { from { opacity: 0; transform: translateX(-14px); } to { opacity: 1; transform: none; } }

/* S6: the line fills and the dots light up as you scroll (--p from Process.js) */
.seo-tl::after { content: ""; position: absolute; top: 27px; right: 28px; height: 2px; width: calc((100% - 56px) * var(--p, 0));
  background: var(--eds-spice); transition: width .15s linear; }
.seo-dot { transition: background-color .4s ease, color .4s ease, transform .4s var(--eds-ease); position: relative; z-index: 1; }
.seo-tl li.on .seo-dot { background: var(--eds-spice); color: var(--eds-navy); transform: scale(1.06); }

/* S9: screenshots are buttons; the front one sits on top */
.seo-stack button.seo-media { border: 0; font: inherit; cursor: pointer; transition: transform .5s var(--eds-ease), box-shadow .5s var(--eds-ease); z-index: 1; }
.seo-stack button.seo-media.front { z-index: 2; cursor: default; box-shadow: 0 0 0 10px var(--eds-band); }
.seo-stack .seo-media.b { outline: 0; }
.seo-stack button.seo-media:not(.front):hover { transform: translateY(-6px); }
.seo-stack button.seo-media:focus-visible { outline: 2px solid var(--eds-navy); outline-offset: 4px; }

/* S10: answers open smoothly (text stays in the HTML) */
.seo-acc { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .4s var(--eds-ease); }
.seo-acc.open { grid-template-rows: 1fr; }
.seo-acc > div { min-height: 0; overflow: hidden; }

@media (max-width: 991px) {
  .seo-tl::after { top: 28px; right: 27px; width: 2px; height: calc((100% - 56px) * var(--p, 0)); transition: height .15s linear; }
  .seo-serp { padding: 20px 18px 10px; }
  .seo-stack button.seo-media.front { box-shadow: none; }
}
@media (prefers-reduced-motion: reduce) {
  .seo-rv { opacity: 1; transform: none; transition: none; }
  .seo-chart .l { stroke-dashoffset: 0 !important; transition: none !important; }
  .seo-svc-item:not(.off) { animation: none; }
  .seo-serp-caret { animation: none; }
  .seo-acc, .seo-dot, .seo-tl::after { transition: none; }
}

@media (max-width: 991px) {
  .seo-sec { padding: 72px 0; }
  .seo-screen { min-height: 0; }
  .seo-split, .seo-svc, .seo-list2, .seo-cases { grid-template-columns: 1fr; gap: 40px; }
  .seo-sticky { position: static; }
  .seo .seo-hero { min-height: 0; padding: 112px 0 56px; }
  .seo-intro { font-size: 19px; margin-bottom: 40px; }
  /* services: no selector on phones, every service is its own tile */
  .seo-svc-list { display: none; }
  .seo-svc-panel { background: none; box-shadow: none; padding: 0; gap: 16px; }
  .seo-svc-item.off { display: block; }
  .seo-svc-item { background: var(--eds-surface); border-radius: var(--eds-r-card); box-shadow: var(--eds-raise); padding: 28px 24px; }
  .seo-svc-big { font-size: 40px; }
  .seo-svc-item h3 { font-size: 20px; }
  .seo-svc-note { padding-top: 8px; }
  .seo-ba { height: 260px; }
  .seo-tl { grid-template-columns: 1fr; gap: 20px; }
  .seo-tl::before { top: 28px; bottom: 28px; right: 27px; left: auto; width: 2px; height: auto; }
  .seo-tl li { grid-template-columns: 56px 1fr; column-gap: 16px; }
  .seo-dot { grid-row: span 2; margin: 0; }
  .seo-report { padding: 4px 22px; }
  .seo-report li { grid-template-columns: 1fr; gap: 4px; }
  .seo-stack { height: auto; display: grid; gap: 16px; }
  .seo-stack .seo-media { position: static; width: 100%; height: 220px; outline: 0; }
  .seo-form-tile { padding: 26px 20px; }
}
@media (max-width: 575px) {
  .seo-trust { display: grid; gap: 6px; }
  .seo-trust li { padding: 0; border: 0; }
  .seo-met strong { font-size: 22px; }
}
@media (prefers-reduced-motion: reduce) {
  .seo-play, .seo-svc-tab { transition: none; }
}
`;
