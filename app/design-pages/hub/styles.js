// Web services hub layout (wireframe 02-proposal, services round 2) on the design system. Scoped under .hub;
// tokens and components come from ../system.js (.eds-*), the top from ../service-top.js. Never edit style.scss.
export const HUB_CSS = `
.hub { background: var(--eds-ground); direction: rtl; overflow-x: clip; }
:where(.hub) :where(h1, h2, h3, p, ul, ol, figure) { margin: 0; padding: 0; }
.hub a { text-decoration: none; }
.hub-wrap { max-width: 1200px; margin: 0 auto; padding: 0 24px; width: 100%; }
.hub-sec { padding: 104px 0; }
.hub-sec.band { background: var(--eds-band); }
/* desktop: one section = one screen under navbar + sub-nav; it can grow, never cut */
.hub-screen { min-height: calc(100vh - var(--wsv-nav-h)); display: flex; flex-direction: column; justify-content: center; }
.hub-split { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
.hub-split.top { align-items: start; }
.hub-split.end { align-items: end; }
.hub-sticky { position: sticky; top: 200px; }
@media (min-width: 992px) { .hub-split.hub-cols-faq { grid-template-columns: 0.7fr 1.3fr; } }
.hub-head { display: grid; gap: 12px; max-width: 800px; }
.hub-head.center { text-align: center; margin: 0 auto; justify-items: center; }
.hub-lead { font-size: 18px; line-height: 1.85; color: var(--eds-body); }
.hub .eds-h2 { margin: 0; }
.hub mark.seo-mark { background: linear-gradient(transparent 62%, rgba(224,168,46,.55) 62%); color: inherit; padding: 0 2px;
  -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.hub .seo-inline-link { color: var(--eds-heading); font-weight: 700; box-shadow: inset 0 -2px 0 var(--eds-cyan); }
.hub-progress { position: fixed; top: 0; right: 0; left: 0; height: 3px; background: var(--eds-cyan); transform-origin: right; z-index: 3000; pointer-events: none; }

/* S2 work: the live hub's cover-flow ring */
.hub-work .hub-head { margin-bottom: 44px; }
.hub-ring { width: 100%; }
.hub-lightbox { border: 0; padding: 0; background: transparent; max-width: min(1100px, 92vw); overflow: visible; }
.hub-lightbox::backdrop { background: rgba(10,31,68,.78); }
.hub-lightbox img { display: block; width: 100%; height: auto; border-radius: var(--eds-r-media); }
.hub-lightbox figcaption { color: #fff; text-align: center; margin-top: 12px; font-weight: 700; }
.hub-lightbox-x { position: absolute; top: -18px; left: -18px; width: 40px; height: 40px; border-radius: 50%; border: 0;
  background: #fff; color: var(--eds-navy); font-size: 24px; line-height: 1; cursor: pointer; box-shadow: var(--eds-raise-light); }

/* S3 intro */
.hub-svc-intro { padding: 88px 0 64px; }
.hub-svc-head { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: end; }
.hub-cur-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 18px; margin-top: 18px; }
.hub-cur { display: inline-flex; gap: 4px; padding: 4px; border-radius: var(--eds-r-pill); background: var(--eds-surface); box-shadow: var(--eds-raise-light); }
.hub-cur button { border: 0; background: none; padding: 7px 18px; border-radius: var(--eds-r-pill); font: 700 14px "Almarai", sans-serif;
  color: var(--eds-body); cursor: pointer; transition: background-color .25s ease, color .25s ease; }
.hub-cur button[aria-pressed="true"] { background: var(--eds-cyan); color: var(--eds-navy); }
.hub-cur button:focus-visible { outline: 2px solid var(--eds-navy); outline-offset: 2px; }
.hub-incl { font-size: 14px; font-weight: 700; color: var(--eds-heading); }
.hub-index { list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 48px; border-top: 1px solid rgba(15,23,42,.1); }
.hub-index a { display: flex; gap: 12px; align-items: baseline; padding: 20px 4px 4px; font-weight: 700; font-size: 17px; color: var(--eds-heading);
  transition: color .25s ease; }
.hub-index a b { color: var(--eds-spice); font-size: 15px; }
.hub-index a:hover { color: var(--eds-navy-hover); }
.hub-index a::after { content: "←"; margin-inline-start: auto; color: var(--eds-disabled); transition: transform .3s var(--eds-ease); }
.hub-index a:hover::after { transform: translateX(-4px); color: var(--eds-navy); }

/* S3 shared service pieces */
.hub-no { display: block; font-size: 64px; font-weight: 800; line-height: 1; color: var(--eds-spice); opacity: .9; margin-bottom: 14px; }
.hub-svc .eds-eyebrow { display: block; margin-bottom: 8px; }
.hub-svc-h { font-size: 38px; line-height: 1.4; font-weight: 700; color: var(--eds-heading); margin-bottom: 14px !important; }
.hub-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-top: 32px; }
.hub-price small { display: block; font-size: 13px; color: var(--eds-body); }
.hub-price strong { font-size: 30px; line-height: 1.2; color: var(--eds-heading); white-space: nowrap; }
.hub-price strong span { font-size: 16px; margin-inline-start: 6px; }
.hub-price.big strong { font-size: 44px; }
/* number beside the title (WordPress, owner 2026-12-06: on top it added height) */
.hub-no-row { display: flex; align-items: center; justify-content: center; gap: 18px; }
.hub-no-row .hub-no { margin: 0; font-size: 52px; }
.hub-no-row .hub-svc-h { margin-bottom: 0 !important; }
.hub-wp .hub-lead { margin-top: 8px; }
.hub-center-buy { display: flex; justify-content: center; }
.hub-center-buy .hub-buy { margin-top: 36px; }

/* drawn stand-ins for the content's missing project images: soft screens, no text inside */
.hub-device, .hub-panel, .hub-shop, .hub-phone { --ln: #dfe3e8; --blk: #cfd5dc; }

/* S3.1 custom: build line + a wireframe that fills in */
.hub-build { list-style: none; counter-reset: b; margin-top: 26px; border-inline-start: 2px solid rgba(15,23,42,.1); padding-inline-start: 24px; }
.hub-build li { counter-increment: b; position: relative; padding: 10px 0; font-weight: 700; color: var(--eds-heading); }
.hub-build li::before { content: counter(b); position: absolute; right: -40px; top: 9px; width: 30px; height: 30px; border-radius: 50%;
  background: var(--eds-surface); box-shadow: var(--eds-raise-light); color: var(--eds-spice); font-size: 14px; font-weight: 800;
  display: flex; align-items: center; justify-content: center; }
.hub-device { position: relative; padding: 0 0 40px 40px; }
.hub-laptop { background: var(--eds-surface); border-radius: 14px; padding: 14px; box-shadow: var(--eds-raise); }
.hub-screenbox { position: relative; aspect-ratio: 16 / 10; border-radius: 6px; background: var(--eds-ground); padding: 16px; display: grid;
  grid-template-columns: repeat(3, 1fr); grid-template-rows: 18px 1fr 10px 10px 1fr; gap: 10px; }
.hub-screenbox i, .hub-phone-sm i { display: block; border-radius: 4px; background: var(--ln); transition: background-color .8s var(--eds-ease); }
.hub-screenbox .nav { grid-column: 1 / -1; }
.hub-screenbox .heroblk { grid-column: 1 / -1; }
.hub-screenbox .l1 { grid-column: 1 / 3; } .hub-screenbox .l2 { grid-column: 1 / 2; }
.hub-phone-sm { position: absolute; left: 0; bottom: 0; width: 26%; aspect-ratio: 9 / 18; background: var(--eds-surface); border-radius: 18px;
  box-shadow: var(--eds-raise); padding: 10px; display: grid; grid-template-rows: 1fr 8px 1.4fr; gap: 8px; }
/* filled = the finished site (default, and once in view) */
.hub-screenbox .nav { background: var(--eds-navy); }
.hub-screenbox .heroblk, .hub-phone-sm .heroblk { background: linear-gradient(135deg, #bfeefa, var(--eds-tint)); }
.hub-screenbox .l1, .hub-phone-sm .l1 { background: var(--eds-heading); opacity: .75; }
.hub-screenbox .c1, .hub-phone-sm .c1 { background: var(--eds-surface); box-shadow: var(--eds-raise-light); }
.hub-screenbox .c2 { background: var(--eds-surface); box-shadow: var(--eds-raise-light); }
.hub-screenbox .c3 { background: var(--eds-cyan); }
/* before view: plain wireframe */
.hub-device.seo-rv:not(.seo-in) i { background: var(--ln) !important; box-shadow: none !important; opacity: 1 !important; }
.hub-device.seo-rv i { transition-delay: .5s; }

/* S3.2 WordPress: panel + pinned callouts */
.hub-stage { position: relative; max-width: 760px; margin: 32px auto 0; }
.hub-panel { display: grid; grid-template-columns: 150px 1fr; height: 280px; background: var(--eds-surface); border-radius: 14px;
  box-shadow: var(--eds-raise); overflow: hidden; }
.hub-panel .side { background: var(--eds-navy); padding: 22px 16px; display: grid; align-content: start; gap: 12px; }
.hub-panel .side i { display: block; height: 10px; border-radius: 5px; background: rgba(255,255,255,.22); }
.hub-panel .side i.on { background: var(--eds-cyan); }
.hub-panel .main { padding: 24px; display: grid; align-content: start; gap: 12px; }
.hub-panel .main i { display: block; height: 10px; border-radius: 5px; background: var(--ln); }
.hub-panel .main .t { width: 40%; height: 16px; background: var(--blk); }
.hub-panel .main .s { width: 70%; }
.hub-panel .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 10px; }
.hub-panel .cards i { height: 96px; border-radius: 10px; background: var(--eds-ground); }
.hub-callouts { list-style: none; }
.hub-callouts li { position: absolute; max-width: 230px; padding: 14px 16px; border-radius: 12px; background: var(--eds-surface);
  box-shadow: var(--eds-raise); font-weight: 700; font-size: 15px; line-height: 1.6; color: var(--eds-heading); }
.hub-callouts li::after { content: ""; position: absolute; top: 50%; width: 46px; height: 2px; background: var(--eds-spice); }
.hub-callouts li::before { content: ""; position: absolute; top: calc(50% - 4px); width: 10px; height: 10px; border-radius: 50%; background: var(--eds-spice); }
.hub-callouts .c1 { top: 26px; right: -210px; } .hub-callouts .c1::after { left: -46px; } .hub-callouts .c1::before { left: -52px; }
.hub-callouts .c2 { top: 130px; left: -220px; } .hub-callouts .c2::after { right: -46px; } .hub-callouts .c2::before { right: -52px; }
.hub-callouts .c3 { bottom: 26px; right: -200px; } .hub-callouts .c3::after { left: -46px; } .hub-callouts .c3::before { left: -52px; }

/* S3.3 store: shelf + journey path */
.hub-store .hub-lead { padding-bottom: 6px; }
.hub-shop { margin-top: 36px; height: 210px; border-radius: 14px; background: var(--eds-surface); box-shadow: var(--eds-raise); padding: 22px;
  display: grid; grid-template-columns: repeat(4, 1fr) 140px; gap: 16px; }
.hub-shop i { display: block; border-radius: 10px; background: var(--eds-ground); position: relative; }
.hub-shop i::after { content: ""; position: absolute; left: 14px; right: 14px; bottom: 14px; height: 10px; border-radius: 5px; background: var(--blk); }
.hub-shop i.cart { background: var(--eds-tint); }
.hub-shop i.cart::after { background: var(--eds-cyan); height: 36px; border-radius: var(--eds-r-btn); }
.hub-journey { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr) 1.25fr; margin-top: 34px; position: relative; }
.hub-journey::before { content: ""; position: absolute; top: 21px; right: 22px; left: 30%; border-top: 2px dashed rgba(15,23,42,.16); }
.hub-journey::after { content: ""; position: absolute; top: 20px; right: 22px; height: 4px; width: calc(70% - 22px); border-radius: 2px;
  background: var(--eds-spice); transform-origin: right; transform: scaleX(1); transition: transform 1.6s var(--eds-ease) .3s; }
.hub-journey.seo-rv:not(.seo-in)::after { transform: scaleX(0); }
.hub-journey li { position: relative; padding-inline-end: 24px; z-index: 1; }
.hub-journey li b { display: flex; width: 44px; height: 44px; border-radius: 50%; background: var(--eds-surface); box-shadow: var(--eds-raise-light);
  color: var(--eds-spice); font-size: 18px; font-weight: 800; align-items: center; justify-content: center; margin-bottom: 14px; }
.hub-journey li > span { display: block; font-weight: 700; color: var(--eds-heading); line-height: 1.6; }
.hub-journey li.end .hub-buy { margin-top: 0; flex-direction: column; align-items: flex-start; gap: 12px; }
.hub-journey li.end { padding-inline-start: 56px; } /* gap between the line's end and the price */

/* S3.4 Salla: phone + self-ticking checklist */
.hub-phone-wrap { display: flex; justify-content: center; }
.hub-phone { width: 270px; aspect-ratio: 9 / 18.5; border-radius: 40px; background: var(--eds-surface); box-shadow: var(--eds-raise);
  padding: 18px 14px; display: grid; grid-template-rows: 14px 1.1fr 2fr 42px; gap: 12px; border: 8px solid #20232a; }
.hub-phone i { display: block; border-radius: 8px; }
.hub-phone .bar { width: 40%; margin: 0 auto; background: var(--ln); border-radius: 7px; }
.hub-phone .banner { background: linear-gradient(135deg, #bfeefa, var(--eds-tint)); border-radius: 14px; }
.hub-phone .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.hub-phone .grid i { background: var(--eds-ground); border-radius: 12px; }
.hub-phone .buy { background: var(--eds-cyan); border-radius: var(--eds-r-btn); }
.hub-checklist { list-style: none; margin-top: 22px; }
.hub-checklist li { display: flex; gap: 14px; align-items: center; padding: 14px 0; font-weight: 700; color: var(--eds-heading); }
.hub-checklist li + li { border-top: 1px solid rgba(15,23,42,.08); }
.hub-checklist li i { flex: none; width: 28px; height: 28px; border-radius: 8px; display: flex; align-items: center; justify-content: center;
  font-style: normal; font-size: 15px; background: var(--eds-spice); color: var(--eds-navy); transition: background-color .4s ease, color .4s ease; }
.hub-checklist li.seo-rv:not(.seo-in) i { background: var(--eds-surface); color: transparent; box-shadow: inset 0 0 0 2px rgba(15,23,42,.14); }
.hub-checklist li.seo-rv i { transition-delay: calc(var(--i, 0) * 350ms + .4s); }
.hub-note { text-align: center; margin-top: 56px; color: var(--eds-body); font-size: 17px; }

/* S4 why */
.hub-rows { list-style: none; margin-top: 18px; }
.hub-rows > li { display: grid; grid-template-columns: 40px 1fr; gap: 2px 12px; padding: 16px 0; }
.hub-rows > li + li { border-top: 1px solid rgba(15,23,42,.08); }
.hub-n { grid-row: span 2; font-size: 18px; font-weight: 700; color: var(--eds-spice); line-height: 1.6; }
.hub-rows .eds-h3 { margin: 0; }
.hub-rating { padding: 44px 36px; text-align: center; display: grid; gap: 10px; justify-items: center; }
.hub-rating strong { font-size: 46px; line-height: 1.2; color: var(--eds-heading); }
.hub-rating .eds-btn { margin-top: 12px; }
.hub-logos-t { margin-top: 56px; font-weight: 700; color: var(--eds-heading); }
.hub-logos { list-style: none; display: grid; grid-template-columns: repeat(6, 1fr); gap: 28px; margin-top: 16px; }
.hub-logos li { height: 48px; border-radius: var(--eds-r-media); background: rgba(15,23,42,.05); display: flex; align-items: center;
  justify-content: center; font-size: 13px; color: var(--eds-disabled); }
.hub-office { display: flex; gap: 36px; align-items: center; margin-top: 36px; padding-top: 28px; border-top: 1px solid rgba(15,23,42,.08); }
.hub-office .eds-btn { flex: none; }

/* S5 audit */
.hub-checks { list-style: none; margin: 18px 0 28px; }
.hub-checks li { padding: 14px 0; }
.hub-checks li + li { border-top: 1px solid rgba(15,23,42,.08); }
.hub-checks .eds-h3 { margin: 0 0 2px; }
.hub-sheet { padding: 36px 40px; }
.hub-sheet-no { color: var(--eds-spice); font-weight: 800; }
.hub-sheet-t { font-size: 22px; font-weight: 700; color: var(--eds-heading); margin: 2px 0 10px !important; }
.hub-sheet ul { list-style: none; }
.hub-sheet li { padding: 14px 0; }
.hub-sheet li + li { border-top: 1px solid rgba(15,23,42,.08); }
.hub-sheet li > div { display: flex; justify-content: space-between; font-weight: 700; color: var(--eds-heading); }
.hub-bar { display: block; height: 8px; border-radius: 4px; background: var(--eds-ground); margin-top: 8px; overflow: hidden; }
.hub-bar i { display: block; height: 100%; border-radius: 4px; background: var(--eds-spice); transform-origin: right; transition: transform 1.2s var(--eds-ease) .3s; }
.hub-sheet.seo-rv:not(.seo-in) .hub-bar i { transform: scaleX(0); }
.hub-sheet .eds-small { margin-top: 12px; }

/* S6 FAQ */
.hub-faq .eds-faq { max-width: none; margin: 0; }
.hub-faq .eds-faq-a { color: var(--eds-body); line-height: 1.85; }
.hub-acc { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .4s var(--eds-ease); }
.hub-acc.open { grid-template-rows: 1fr; }
.hub-acc > div { min-height: 0; overflow: hidden; }

/* S7 CTA */
.hub-cta-sec { padding-top: 24px; }
.hub-cta { padding: 64px 48px; text-align: center; display: grid; gap: 14px; justify-items: center; }
.hub-cta .eds-actions { justify-content: center; margin-top: 12px; }

/* reveal (../seo/useReveal.js adds seo-rv / seo-in) */
.hub .seo-rv { opacity: 0; transform: translateY(22px); transition: opacity .7s var(--eds-ease) calc(var(--i,0) * 80ms), transform .7s var(--eds-ease) calc(var(--i,0) * 80ms); }
.hub .seo-rv.seo-in { opacity: 1; transform: none; }

/* callouts don't fit beside the panel below ~1280px: list them under it */
@media (max-width: 1279px) {
  .hub-stage { max-width: none; }
  .hub-callouts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 18px; }
  .hub-callouts li { position: static; max-width: none; }
  .hub-callouts li::after, .hub-callouts li::before { display: none; }
}
@media (max-width: 991px) {
  .hub-sec { padding: 72px 0; }
  .hub-screen { min-height: 0; }
  .hub-split, .hub-svc-head { grid-template-columns: 1fr; gap: 40px; }
  .hub-sticky { position: static; }
  .hub-svc-h { font-size: 28px; }
  .hub-no { font-size: 44px; }
  .hub-index { grid-template-columns: 1fr 1fr; }
  .hub-callouts { grid-template-columns: 1fr; }
  .hub-panel { grid-template-columns: 90px 1fr; height: 240px; }
  .hub-panel .cards i { height: 70px; }
  .hub-shop { height: 150px; grid-template-columns: repeat(3, 1fr) 90px; }
  .hub-shop i:nth-child(3) { display: none; }
  .hub-journey { grid-template-columns: 1fr; gap: 18px; }
  .hub-journey::before, .hub-journey::after { display: none; }
  .hub-journey li { display: grid; grid-template-columns: 44px 1fr; gap: 14px; align-items: center; }
  .hub-journey li b { margin: 0; }
  .hub-journey li.end { display: block; padding-inline-start: 0; }
  .hub-salla .hub-phone-wrap { order: 2; }
  .hub-phone { width: 220px; }
  .hub-logos { grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .hub-office { flex-direction: column; align-items: flex-start; gap: 18px; }
  .hub-sheet { padding: 26px 22px; }
  .hub-cta { padding: 40px 22px; }
}
@media (max-width: 575px) {
  .hub-index { grid-template-columns: 1fr; }
  .hub-device { padding: 0 0 28px 28px; }
  .hub-price.big strong { font-size: 36px; }
}
@media (prefers-reduced-motion: reduce) {
  .hub .seo-rv { opacity: 1; transform: none; transition: none; }
  .hub-device i, .hub-checklist li i, .hub-bar i, .hub-journey::after, .hub-acc, .hub-cur button, .hub-index a::after { transition: none !important; }
  .hub-journey.seo-rv:not(.seo-in)::after, .hub-sheet.seo-rv:not(.seo-in) .hub-bar i { transform: none; }
  .hub-checklist li.seo-rv:not(.seo-in) i { background: var(--eds-spice); color: var(--eds-navy); box-shadow: none; }
}
/* audit on navy (../patterns.js pat-navy): divider lines turn light */
.hub-audit.pat-navy .hub-checks li + li { border-top-color: rgba(255,255,255,.14); }
`;
