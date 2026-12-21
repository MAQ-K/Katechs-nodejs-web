// The simpler design (owner 2026-12-21: boss says the site is "full"), shared by the service pages built on
// the design system (seo, hub, custom-website, online-store, salla-store, wordpress, digital-marketing, hosting).
// Same rules as the email page (emails-new mix.js + r8.js) and the app page (app-development/simple.js).
// A page adds the class "svc-simple" to its <main> and SIMPLE_KIT_CSS to its styles; ?s=0 = the page without it.
// Design only: no content is hidden here (content cuts wait for the owner's approval, per page).
//  1. Grounds: no white sections, two warm greys alternating (#F5F4F2 / #ECEBE8).
//  2. Cards flat: no shadow, no border, 12px corners; buttons 10px.
//  3. Breadcrumb band: photo under a full navy shade, trail + title + sub-text on the right (flush with the
//     logo edge), no pill, no buttons, no ticks; the line at the bottom kept.
//  4. Floating sub-nav pill (solid, no blur: blur over moving parts made the app page heavy); sections get room
//     on top; tabs land under the navbar.
//  5. Step timelines centred (owner, app page).
import { useEffect } from "react";
import { useRouter } from "next/router";

// No forms on service pages (owner 2026-12-21): with the order section gone, every link to it (plan buttons,
// FAQ button…) opens WhatsApp until the payment system arrives.
const WHATSAPP = "https://wa.me/201555085828";

const R = "main.svc-simple";
const G1 = "#F5F4F2";
const G2 = "#ECEBE8";

export function useSimple() {
  const on = useRouter().query.s !== "0";
  useEffect(() => {
    if (!on || document.getElementById("quote")) return undefined;
    const links = [...document.querySelectorAll("main a[href$=\"#quote\"]")];
    links.forEach((l) => { l.dataset.was = l.getAttribute("href"); l.href = WHATSAPP; l.target = "_blank"; l.rel = "noopener noreferrer"; });
    return () => links.forEach((l) => { l.setAttribute("href", l.dataset.was); l.removeAttribute("target"); });
  }, [on]);
  return on;
}

export const SIMPLE_KIT_CSS = `
/* 1. grounds */
${R} { background: ${G1}; }
${R} > section { background-color: ${G1} !important; }
${R} > section:nth-of-type(even) { background-color: ${G2} !important; }

/* 1b. sections that were navy (pat-navy) are grey now, so their white text goes back to the normal dark text
      (owner 2026-12-21: "why white text") */
${R} > section.pat-navy { --eds-heading: #212121; --eds-body: #4d4d4d; color: var(--eds-body); }
${R} > section.pat-navy::before, ${R} > section.pat-navy::after { display: none !important; }
${R} > section.pat-navy .cw-tl::before { background: rgba(15,23,42,.12) !important; }
${R} > section.pat-navy .cw-tl li:not(:last-child)::after { background: rgba(15,23,42,.14) !important; }
${R} > section.pat-navy .hub-checks li + li { border-top-color: rgba(15,23,42,.1) !important; }

/* 2. flat cards, 12px corners */
${R} .eds-tile, ${R} .eds-faq-row, ${R} .hub-rating, ${R} .cw-quote-tile, ${R} .seo-card, ${R} .eds-card {
  box-shadow: none !important; border: 0 !important; border-radius: 12px !important; outline: 0 !important;
}
${R} .eds-tile:hover { box-shadow: none !important; transform: none !important; }
${R} .eds-btn, ${R} .eds-input, ${R} .eds-select { border-radius: 10px !important; }
${R} .eds-input, ${R} .eds-select { box-shadow: none !important; }
${R} .eds-input:focus-visible { box-shadow: 0 0 0 2px #0A1F44 !important; }

/* 3. breadcrumb band */
${R} .svc-band {
  background: linear-gradient(270deg, rgba(10,31,68,.94) 0%, rgba(10,31,68,.86) 100%), url(/images/cta-bg-band.jpg) center/cover no-repeat !important;
  padding: calc(64px + 120px) 0 108px !important; text-align: start !important;
  display: flex; flex-direction: column; align-items: flex-start; gap: 12px;
}
${R} .svc-band > :not(.svc-band-ctas):not(.svc-band-trust) {
  box-sizing: border-box; width: min(860px, calc(100% - 32px)) !important; max-width: none !important;
  margin: 0 max(16px, calc((100% - 1290px) / 2)) 0 auto !important; /* right edge = the navbar logo edge */
}
${R} .svc-band-ctas, ${R} .svc-band-trust { display: none !important; }
${R} .svc-band h1 { text-align: start !important; font-size: 34px !important; line-height: 1.4 !important; }
${R} .svc-band h1 .seo-mark { background: none !important; color: inherit !important; padding: 0 !important; box-shadow: none !important; }
${R} .svc-band h1 .seo-mark::before, ${R} .svc-band h1 .seo-mark::after { display: none !important; }
${R} .svc-band .svc-band-sub { text-align: start !important; max-width: 640px !important; font-size: 16px !important; line-height: 1.8 !important; color: rgba(255,255,255,.8) !important; }
${R} .svc-band-crumb {
  display: flex !important; align-items: center; gap: 10px; padding: 0 !important; background: none !important; border: 0 !important;
  border-radius: 0 !important; font-size: 14px !important; font-weight: 400 !important;
}
${R} .svc-band-crumb a { color: rgba(255,255,255,.7) !important; padding: 6px 0; }
${R} .svc-band-crumb a:hover { color: #FFFFFF !important; text-decoration: underline !important; text-underline-offset: 4px; }
${R} .svc-band-crumb > span[aria-hidden] { color: rgba(255,255,255,.4) !important; }
${R} .svc-band-crumb > span[aria-current] { color: #1DD3F8 !important; font-weight: 700 !important; }
@media (max-width: 991px) { ${R} .svc-band { padding-top: calc(56px + 76px) !important; } }
@media (max-width: 720px) {
  ${R} .svc-band { background: linear-gradient(180deg, rgba(10,31,68,.88), rgba(10,31,68,.8)), url(/images/cta-bg-band.jpg) center/cover no-repeat !important; padding-bottom: 64px !important; }
  ${R} .svc-band h1 { font-size: 26px !important; }
}

/* 4. floating sub-nav pill */
${R} .svc-subnav {
  background: transparent !important; box-shadow: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important;
  top: calc(var(--cn-nav, 76px) + 12px) !important; pointer-events: none; margin-top: 16px; min-height: 0 !important;
}
${R} .svc-subnav ul {
  pointer-events: auto; width: fit-content; max-width: calc(100% - 32px); margin: 0 auto !important; padding: 6px !important; gap: 2px !important;
  background: rgba(255,255,255,.97); border-radius: 999px; box-shadow: 0 8px 24px -12px rgba(10,31,68,.28), 0 0 0 1px rgba(10,31,68,.06);
}
${R} .svc-subnav li:first-child, ${R} .svc-subnav li:last-child { margin-inline: 0 !important; }
${R} > section { padding-top: 96px !important; }
@media (min-width: 992px) { html:root:has(main.svc-simple) { --wsv-nav-h: 109px; } }

/* 5. step timelines centred: each step centred in its column, the bar from the first dot to the last */
@media (min-width: 992px) {
  ${R} .cw-tl { padding: 0 !important; }
  ${R} .cw-tl li { display: flex; flex-direction: column; align-items: center; text-align: center; }
  ${R} .cw-tl::before, ${R} .cw-tl::after { right: calc((100% - 84px) / 8) !important; left: calc((100% - 84px) / 8) !important; }
  ${R} .cw-tl.kit-tl5::before, ${R} .cw-tl.kit-tl5::after { right: calc((100% - 96px) / 10) !important; left: calc((100% - 96px) / 10) !important; }
  ${R} .cw-tl.kit-tl3::before, ${R} .cw-tl.kit-tl3::after { right: calc((100% - 56px) / 6) !important; left: calc((100% - 56px) / 6) !important; }
}
`;
