// The ONLY visual changes on top of the original homepage (owner, 2026-11-30). Everything is scoped
// under .hpo, so the original components stay untouched. !important is deliberate: the originals are
// styled-jsx (class + hash) and this layer must win without editing them.
//
// 1. grey / light-grey section backgrounds — light sections alternate #F2F2F2 / #E9E9E9
//    (dark sections stay as they are: hero, app dev, stores, marketing)
// 2. raised white cards — the design system's soft-emboss tile: white, no border, radius 16
// 3. cyan buttons — every button / active tab that was white or navy becomes cyan with navy text
// 4. mustard highlight — .hpo-mark, added under each section title's key words by ./marks.js
// (5. plans as their own section — done in ./index.js)

// thin shadows (design system update 2026-12-07). Old: "0 7.77px 16px …, 0 3px 3px …, inset 0 -8px …, inset 0 4px …"
const RAISE =
  "0 1px 2px rgba(15,23,42,.07), 0 2px 6px rgba(15,23,42,.05), inset 0 -3px 0 rgba(0,0,0,.025), inset 0 1.5px 0 rgba(255,255,255,.6)";
const RAISE_HOVER =
  "0 1px 2px rgba(15,23,42,.07), 0 8px 18px -8px rgba(15,23,42,.14), inset 0 -3px 0 rgba(0,0,0,.025), inset 0 1.5px 0 rgba(255,255,255,.6)";

export const HPO_CSS = `
/* ---------- 1. section backgrounds ---------- */
.hpo, body:has(.hpo) { background: #F2F2F2; }
.hpo #web-services .hp-ws { background: #F2F2F2 !important; }
.hpo #plans .hp-ws { background: #E9E9E9 !important; padding-top: clamp(56px, 7vw, 88px); }
.hpo #mail .hp-mail { background: #F2F2F2 !important; }
.hpo #why-us .hp-why { background: #E9E9E9 !important; }
.hpo .pt-70, .hpo .logo-section, .hpo .trusted-customers-area { background: #F2F2F2 !important; }
.hpo .faq-vertical-area { background: #E9E9E9 !important; }

/* ---------- 2. raised white cards ---------- */
.hpo .hp-plan,
.hpo .hp-mkt-card,
.hpo .trusted-customer-card,
.hpo .faq-vertical-accordion .accordion__item {
  background: #FFFFFF !important;
  border: 0 !important;
  border-radius: 16px !important;
  box-shadow: ${RAISE} !important;
}
.hpo .hp-plan { transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s cubic-bezier(.22,1,.36,1); }
.hpo .hp-plan:hover { box-shadow: ${RAISE_HOVER} !important; }
/* the popular plan keeps its cyan cue as a 2px ring drawn by the shadow, not a border */
.hpo .hp-plan.is-popular { box-shadow: 0 0 0 2px #1DD3F8, ${RAISE} !important; }
.hpo .hp-plan.is-popular:hover { box-shadow: 0 0 0 2px #1DD3F8, ${RAISE_HOVER} !important; }

/* web services: the talk and the projects sit straight on the grey, no white card (owner, 2026-11-30) */
.hpo .hp-brief-card, .hpo .hp-marquee-card { background: transparent !important; box-shadow: none !important; border: 0 !important; }

/* app development: the phones were overlapping (158px wide, 150px apart on the ring). Smaller phones on a
   wider ring leave a clear gap between them, inside the same footprint (owner, 2026-11-30). */
.hpo #app-dev .app-orbit-phone:nth-child(1) { transform: rotateY(0deg) translateZ(225px) scale(1.05) !important; }
.hpo #app-dev .app-orbit-phone:nth-child(2) { transform: rotateY(60deg) translateZ(225px) scale(1.05) !important; }
.hpo #app-dev .app-orbit-phone:nth-child(3) { transform: rotateY(120deg) translateZ(225px) scale(1.05) !important; }
.hpo #app-dev .app-orbit-phone:nth-child(4) { transform: rotateY(180deg) translateZ(225px) scale(1.05) !important; }
.hpo #app-dev .app-orbit-phone:nth-child(5) { transform: rotateY(240deg) translateZ(225px) scale(1.05) !important; }
.hpo #app-dev .app-orbit-phone:nth-child(6) { transform: rotateY(300deg) translateZ(225px) scale(1.05) !important; }

/* app development: taller — fills one screen below the sticky bars (menu 79px + floating section tabs
   ≈ 70px), content centred (owner, 2026-11-30; standing one-section-one-screen rule) */
.hpo #app-dev .hp-app { min-height: calc(100vh - 118px); min-height: calc(100dvh - 118px); display: flex; align-items: center; } /* +30px over one screen: was +80 ("taller a bit"), then "decrease a bit" */

/* app development with SOFT CURVED EDGES (owner, 2026-11-30, option 3 — option 1 "floating panel" rejected):
   full width as before, but the top and bottom edges bow in a gentle arc instead of a hard straight cut.
   owner: "just corner curved" -> plain rounded corners (40px), no arc. Was 50% / 72px then 28px across the whole width. The greys behind the curves match
   the neighbours: plans above (#E9E9E9), email below (#F2F2F2). */
.hpo #app-dev { background: linear-gradient(#E9E9E9 50%, #F2F2F2 50%); }
.hpo #app-dev .hp-app { border-radius: 24px; border: 1px solid rgba(255, 255, 255, 0.16); }
@media (max-width: 767px) { .hpo #app-dev .hp-app { border-radius: 16px; } }
.hpo #app-dev .hp-app-inner { width: min(1320px, calc(100% - 48px)); }

/* app development: a light neon that travels around the border (owner, 2026-11-30).
   A rotating conic gradient, masked to a 1.5px ring; a blurred copy underneath gives the glow. */
@property --hpo-neon { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.hpo #app-dev .hp-app::before,
.hpo #app-dev .hp-app::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;
  padding: 1.5px;
  pointer-events: none;
  background: conic-gradient(from var(--hpo-neon), transparent 0deg 160deg, rgba(29,211,248,.0) 180deg, #1DD3F8 300deg, #ffffff 345deg, rgba(29,211,248,0) 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  animation: hpoNeon 2.2s linear infinite; /* faster so it reads as a living border (owner, 2026-11-30) */
}
.hpo #app-dev .hp-app::before { padding: 4px; filter: blur(6px); opacity: .7; }
@keyframes hpoNeon { to { --hpo-neon: 360deg; } }
@media (prefers-reduced-motion: reduce) { .hpo #app-dev .hp-app::before, .hpo #app-dev .hp-app::after { animation: none; } }

/* app development LAYOUT (owner, 2026-11-30): talk on the RIGHT, the 3 cards in a horizontal row UNDER
   the talk, the phones on the LEFT and bigger. RTL: the grid's first column is the right one. */
@media (min-width: 992px) {
  .hpo #app-dev .hp-app-inner {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr) !important;
    grid-template-areas: "text stage" "feat stage";
    align-items: center;
    row-gap: 36px !important;
  }
  .hpo #app-dev .hp-app-text { grid-area: text; align-self: end; }
  .hpo #app-dev .hp-app-features { grid-area: feat; align-self: start; grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .hpo #app-dev .hp-app-stage { grid-area: stage; height: min(640px, 78vh) !important; }
  .hpo #app-dev .hp-app-features li { flex-direction: column; align-items: flex-start; gap: 12px; padding: 18px; }
  .hpo #app-dev .hp-app-features h3 { font-size: 15px !important; line-height: 1.6; }
}

/* app development: grab-and-spin the phones with the mouse (owner, 2026-11-30). The orbit already
   handles the drag; the screenshots were catching the press and being dragged as images instead. */
.hpo #app-dev .app-orbit-phone,
.hpo #app-dev .app-orbit-screen,
.hpo #app-dev .app-orbit-screen-img {
  -webkit-user-drag: none;
  user-select: none;
}
.hpo #app-dev .app-orbit-screen-img { pointer-events: none; }
.hpo #app-dev .app-orbit-stage { cursor: grab; }
.hpo #app-dev .app-orbit-stage.is-dragging { cursor: grabbing; }

/* app development: 3D phones (owner, 2026-11-30) — thickness + back panel added by ./phones3d.js.
   Each phone becomes a 3D group: 12 titanium slices 1px apart behind the screen form the rim seen from the
   side, and a back panel faces the other way. The screen/notch hide their backs so they never bleed through. */
.hpo #app-dev .app-orbit-phone { transform-style: preserve-3d; backface-visibility: visible !important; }
.hpo #app-dev .app-orbit-notch,
.hpo #app-dev .app-orbit-screen { backface-visibility: hidden; transform: translateZ(0.5px); }
.hpo #app-dev .ph3-layer {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: linear-gradient(145deg, #c9cdd3 0%, #6b7079 30%, #2b2e34 55%, #8d939c 80%, #3c4047 100%);
  transform: translateZ(calc(var(--z) * -1px));
}
.hpo #app-dev .ph3-back {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  transform: translateZ(calc(var(--z) * -1px)) rotateY(180deg);
  background: radial-gradient(120% 80% at 30% 10%, rgba(255,255,255,.14), transparent 55%), linear-gradient(160deg, #2c323c 0%, #14181f 100%);
  box-shadow: inset 0 0 0 3px #5d636c;
}
.hpo #app-dev .ph3-cam {
  position: absolute;
  inset-block-start: 14px;
  inset-inline-start: 14px;
  width: 54px;
  height: 54px;
  border-radius: 16px;
  background: linear-gradient(145deg, #3a404a, #1b1f26);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.12), 0 4px 10px rgba(0,0,0,.5);
}
.hpo #app-dev .ph3-cam::before,
.hpo #app-dev .ph3-cam::after {
  content: "";
  position: absolute;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #4a5568, #05070a 70%);
  box-shadow: 0 0 0 2px #2a2f37;
}
.hpo #app-dev .ph3-cam::before { top: 7px; left: 7px; }
.hpo #app-dev .ph3-cam::after { bottom: 7px; right: 7px; }

/* ---------- stores (owner, 2026-11-30) ---------- */
/* the title more visible: label stacked above a bigger title */
.hpo #stores .hp-store-head { flex-direction: column; align-items: flex-start !important; gap: 10px !important; margin-bottom: clamp(28px, 4vh, 44px) !important; }
.hpo #stores .hp-store-head span { font-size: 15px !important; }
.hpo #stores .hp-store-head h2 { font-size: clamp(32px, 4.6vh, 48px) !important; line-height: 1.25 !important; }
/* the complete package card: one image only (the first), filling the slot */
.hpo #stores .hp-store-slot.is-pair img:not(:first-child) { display: none !important; }
.hpo #stores .hp-store-slot.is-pair img:first-child {
  flex: 1 1 100% !important;
  width: 100%;
  height: 100%;
  padding: 0 !important;
  background: none !important;
  object-fit: cover !important;
  border-radius: 12px;
}

/* ---------- marketing / SEO: the quote (owner: "looks really bad") ---------- */
/* no slab, no side bar: a clean statement led by a large mustard quotation mark */
.hpo #marketing .hp-mkt-quote {
  position: relative;
  margin: 28px 0 0 !important;
  padding: 0 !important;
  padding-inline-start: 46px !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: none !important;
}
.hpo #marketing .hp-mkt-quote::before {
  content: "\\201D";
  position: absolute;
  inset-inline-start: 0;
  top: -14px;
  font: 800 64px/1 Georgia, "Times New Roman", serif;
  color: #E0A82E;
}
.hpo #marketing .hp-mkt-quote p {
  font-size: clamp(17px, 1.7vw, 21px) !important;
  font-weight: 700 !important;
  line-height: 1.6 !important;
  color: #fff !important;
}

/* ---------- why us: the box on the left is an image (owner, 2026-11-30) ---------- */
/* one real client project per reason, switching with the active step; the icon/title/text in the box go */
.hpo #why-us .hp-why-box-wrap { background: #101828 center / cover no-repeat; transition: background-image .5s ease; min-height: 380px; }
.hpo #why-us .hp-why-box-wrap:has(.hp-why-box-dot:nth-child(1).is-active) { background-image: url("/images/projects/afaqedu-project.png"); }
.hpo #why-us .hp-why-box-wrap:has(.hp-why-box-dot:nth-child(2).is-active) { background-image: url("/images/projects/voirboutiq-project.png"); }
.hpo #why-us .hp-why-box-wrap:has(.hp-why-box-dot:nth-child(3).is-active) { background-image: url("/images/projects/Doffo-Project.png"); }
.hpo #why-us .hp-why-box-wrap:has(.hp-why-box-dot:nth-child(4).is-active) { background-image: url("/images/projects/tabqat-project.png"); }
.hpo #why-us .hp-why-box { visibility: hidden; }
.hpo #why-us .hp-why-box-dots { z-index: 2; }

/* app development, the 3 boxes on the left (owner's pick, 2026-11-30): raised dark tiles, icons kept.
   Solid tile, no border, no glass blur; the icon in plain cyan (no purple gradient); soft lift on hover. */
.hpo #app-dev .hp-app-features li {
  background: #0E1A33 !important;
  border: 0 !important;
  backdrop-filter: none !important;
  box-shadow: 0 14px 28px -16px rgba(0,0,0,.7), inset 0 -6px 0 rgba(0,0,0,.18), inset 0 2px 0 rgba(255,255,255,.05) !important;
  transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s cubic-bezier(.22,1,.36,1), background .25s ease !important;
}
.hpo #app-dev .hp-app-features li:hover {
  background: #12213F !important;
  transform: translateY(-4px);
  box-shadow: 0 22px 36px -18px rgba(0,0,0,.8), inset 0 -6px 0 rgba(0,0,0,.18), inset 0 2px 0 rgba(255,255,255,.06) !important;
}
.hpo #app-dev .hp-app-features i {
  background: rgba(29,211,248,.12) !important;
  color: #1DD3F8 !important;
}

/* ---------- 3. cyan buttons (navy text, as in the design system) ---------- */
.hpo .hp-plan-cta,
.hpo .hp-plan-more,
.hpo .hp-app-btn:not(.is-ghost),
.hpo .hp-why-btn {
  background: #1DD3F8 !important;
  color: #0A1F44 !important;
  border-color: transparent !important;
}
.hpo .hp-plan-cta:hover,
.hpo .hp-plan-more:hover,
.hpo .hp-app-btn:not(.is-ghost):hover,
.hpo .hp-why-btn:hover { background: #12C4E8 !important; color: #0A1F44 !important; }
.hpo .hp-mail-tabs button.is-active { background: #1DD3F8 !important; color: #0A1F44 !important; border-color: transparent !important; }
/* the floating section tabs: the sliding pill and the active label */
.hpo .hp-nav-pill { background: #1DD3F8 !important; box-shadow: none !important; }
.hpo .hp-nav-item.is-active { color: #0A1F44 !important; }
@media (max-width: 991px) { .hpo .hp-nav-item.is-active { background: #1DD3F8 !important; } }

/* ---------- 4. mustard highlight under the key words of section titles ---------- */
/* a <mark>, not a <span>: some originals style every span inside a title (e.g. .section-title h2 span) */
.hpo mark.hpo-mark { all: unset; display: inline; font: inherit; color: inherit; background: linear-gradient(transparent 62%, rgba(224,168,46,.55) 62%); padding: 0 2px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }


/* ================= RESPONSIVE (owner's notes, 2026-11-30) ================= */
@media (max-width: 991px) {
  /* section tabs: compact pills, the bar fits the screen width and scrolls; active pill kept centred (index.js) */
  .hpo .hp-nav-capsule { max-width: calc(100% - 16px) !important; padding: 4px !important; gap: 2px !important; }
  .hpo .hp-nav-item { padding: 7px 12px !important; font-size: 13px !important; }

  /* app development: smaller phones on a tighter ring, shorter stage */
  .hpo #app-dev .hp-app-stage { height: min(440px, 58vh) !important; }
  .hpo #app-dev .app-orbit-phone:nth-child(1) { transform: rotateY(0deg) translateZ(150px) scale(.66) !important; }
  .hpo #app-dev .app-orbit-phone:nth-child(2) { transform: rotateY(60deg) translateZ(150px) scale(.66) !important; }
  .hpo #app-dev .app-orbit-phone:nth-child(3) { transform: rotateY(120deg) translateZ(150px) scale(.66) !important; }
  .hpo #app-dev .app-orbit-phone:nth-child(4) { transform: rotateY(180deg) translateZ(150px) scale(.66) !important; }
  .hpo #app-dev .app-orbit-phone:nth-child(5) { transform: rotateY(240deg) translateZ(150px) scale(.66) !important; }
  .hpo #app-dev .app-orbit-phone:nth-child(6) { transform: rotateY(300deg) translateZ(150px) scale(.66) !important; }
  .hpo #app-dev .hp-app { min-height: 0 !important; padding-block: 32px !important; }
}
@media (max-width: 767px) {
  /* WhatsApp back in the bottom corner on phones (owner, 2026-11-30 — the lift to 96px is undone) */
  .floatwhats { bottom: 16px !important; right: 16px !important; left: auto !important; top: auto !important; }

  /* plan tabs: all three on one line */
  .hpo .hp-plans-tabs { flex-wrap: nowrap !important; gap: 6px !important; }
  .hpo .hp-plans-tabs button { padding: 10px 14px !important; font-size: 14px !important; white-space: nowrap; }
}

/* ---------- responsive pass 2026-12-07 (T-058) ---------- */
@media (max-width: 1199px) {
  /* menu button without its light box */
  .hpo .hp-topnav-toggle { background: transparent !important; border: 0 !important; min-width: 44px; min-height: 44px; }
}
@media (max-width: 991px) {
  .hpo .default-btn { min-height: 44px; display: inline-flex; align-items: center; justify-content: center; }
  .hpo .hp-plan-more { min-width: 44px; }
  .hpo .hp-plan-badge, .hpo .trusted-customer-role, .hpo .hp-store-box-tag { font-size: 13px !important; }
  .hpo #web-services span, .hpo #stores .hp-store-box p, .hpo #why-us p, .hpo #why-us .hp-why-num { font-size: 14px !important; }
  /* store cards: the drawings lay on top of the text; they now sit under it */
  .hpo #stores .hp-store-slot.is-bg, .hpo #stores .hp-store-slot.is-pair { position: static; display: flex; width: 100%; height: 120px; margin-top: 14px; }
  .hpo #stores .hp-store-box p { max-width: none; }
}
@media (max-width: 767px) {
  /* first screen: the domain search button sat under the WhatsApp button */
  .hpo .hp-domain-inner { padding-inline-start: 62px !important; }
  /* keep the whole placeholder visible in the narrower field */
  .hpo .hp-domain-input { padding-inline: 12px !important; }
  .hpo .hp-domain-input::placeholder { font-size: 13px; }
}

/* ---------- thin shadows everywhere on the light sections (design system update, owner 2026-12-07) ---------- */
.hpo .hp-custom, .hpo .hp-plan-more, .hpo .hp-why-skip, .hpo .hp-why-step-highlight, .hpo .hp-mail-tabs button {
  box-shadow: ${RAISE} !important;
}
.hpo .hp-mail-tabs button.is-active { box-shadow: 0 1px 2px rgba(15,23,42,.1), 0 4px 10px -4px rgba(10,31,68,.3) !important; }
/* images = borderless screen (design system): no drop shadow */
.hpo .hp-mail-figure img, .hpo .hp-why-box-wrap { box-shadow: none !important; }

/* ================= FINISH: the three bottom sections (owner 2026-12-07: "finish any section not finished") =========
   They only had backgrounds + white cards so far. Now on the design system: section-title = cyan eyebrow + bold
   34px title; logos quiet (grey until hover); testimonials as quote tiles; FAQ = the main FAQ (rows lift). */
.hpo .trusted-customers-area .section-title, .hpo .faq-vertical-area .section-title { max-width: 760px; margin: 0 auto 44px !important; text-align: center; }
.hpo .trusted-customers-area .section-title span, .hpo .faq-vertical-area .section-title span:not(.hpo-mark) {
  display: block; font-size: 14px !important; font-weight: 700 !important; color: #1DD3F8 !important; margin-bottom: 10px !important; }
.hpo .trusted-customers-area .section-title h2, .hpo .faq-vertical-area .section-title h2, .hpo .faq-vertical-area .section-title h3 {
  font-size: clamp(26px, 2.6vw, 34px) !important; font-weight: 700 !important; line-height: 1.45 !important; color: #212121 !important; margin: 0 !important; }

/* logos: one quiet row, grey until hover */
.hpo .pt-70 { padding-top: clamp(48px, 6vw, 72px) !important; }
.hpo .logo-section { padding-block: 8px !important; }
.hpo .logo-section img { filter: grayscale(1); opacity: .55; transition: filter .3s ease, opacity .3s ease; }
.hpo .logo-section .logo-box:hover img { filter: none; opacity: 1; }

/* testimonials: quote tiles, mustard stars and quote mark, navy initials, the row fades out at the edges */
.hpo .trusted-customers-area { padding-block: clamp(56px, 7vw, 96px) !important; }
.hpo .trusted-customers-track-wrap { -webkit-mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent); mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent); }
.hpo .trusted-customer-card { position: relative; padding: 30px 30px 26px !important; transition: transform .25s cubic-bezier(.22,1,.36,1), box-shadow .25s ease !important; }
.hpo .trusted-customer-card:hover { transform: translateY(-3px); box-shadow: ${RAISE_HOVER} !important; }
.hpo .trusted-customer-card::before { content: "\\201D"; position: absolute; top: 22px; inset-inline-end: 26px; font: 800 54px/1 Georgia, serif; color: #E0A82E; opacity: .35; }
.hpo .trusted-customer-stars i { color: #E0A82E !important; }
.hpo .trusted-customer-text { color: #424242 !important; font-size: 16px !important; line-height: 1.9 !important; }
.hpo .trusted-customer-author { border-top: 1px solid rgba(15,23,42,.08); padding-top: 16px; }
.hpo .trusted-customer-avatar { background: #0a1f44 !important; color: #fff !important; }
.hpo .trusted-customer-name { color: #212121 !important; font-weight: 700 !important; }

/* FAQ = the design system's main FAQ: centred head, one column of white rows that lift on hover */
.hpo .faq-vertical-area { padding-block: clamp(56px, 7vw, 96px) !important; }
.hpo .faq-vertical-accordion { max-width: 820px; margin: 0 auto; }
.hpo .faq-vertical-accordion .accordion__item { margin-bottom: 14px !important; transition: transform .2s cubic-bezier(.22,1,.36,1) !important; }
.hpo .faq-vertical-accordion .accordion__item:hover { transform: translateY(-3px); }
.hpo .faq-vertical-accordion .accordion__button { text-align: right !important; color: #212121 !important; font-weight: 700 !important; font-size: 17px !important; }
.hpo .faq-vertical-accordion .accordion__button i { width: 30px; height: 30px; border-radius: 50%; display: grid !important; place-items: center; background: #eafcff; color: #0a1f44 !important; }
.hpo .faq-vertical-accordion .accordion__panel, .hpo .faq-vertical-accordion .accordion__panel p { color: #424242 !important; font-size: 16px !important; line-height: 1.9 !important; }
@media (prefers-reduced-motion: reduce) {
  .hpo .trusted-customer-card, .hpo .faq-vertical-accordion .accordion__item, .hpo .logo-section img { transition: none !important; }
  .hpo .trusted-customer-card:hover, .hpo .faq-vertical-accordion .accordion__item:hover { transform: none; }
}
`;
