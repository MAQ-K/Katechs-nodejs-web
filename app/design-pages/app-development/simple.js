// Simpler design (owner, 2026-12-21: boss says the site is "full"). The same treatment as the email page
// (emails-new mix.js + r8.js), rebuilt for this page's svc-kit / hub classes. Scoped under .ad.ad-s;
// ?s=0 = the page without it. Content is NOT cut here: that waits for the owner's section analysis.
//  1. Grounds: no white sections, two warm greys alternating (#F5F4F2 / #ECEBE8).
//  2. Cards flat: no shadow, no border, 12px corners; buttons 10px.
//  3. Breadcrumb band: photo under a full navy shade, trail + title + sub-text on the right (flush with the
//     logo edge), no pill, no buttons, no ticks; the line at the bottom kept.
//  4. Floating sub-nav pill instead of the full-width bar; sections get room on top; tabs land under the navbar.
//  5. Image stand-ins (our work) = navy boxes.

const R = ".ad.ad-s";
const G1 = "#F5F4F2";
const G2 = "#ECEBE8";

export const SIMPLE_CSS = `
/* 1. grounds */
${R} { background: ${G1}; }
${R} > section { background-color: ${G1} !important; }
/* order: before-you-start G1, platforms G2 (navy box inside), steps G1, packages G2, why G1, FAQ G2 */
${R} > section.ad-platforms, ${R} > #packages, ${R} > section.hub-faq { background-color: ${G2} !important; }
${R} > #svc-s1 > div:not(.hp-app) { background: transparent !important; }
${R} .ad-platforms #app-dev { background: transparent !important; }

/* 2. flat cards, 12px corners */
${R} .eds-tile, ${R} .eds-tile.cw-plan, ${R} .eds-tile.cw-plan.best, ${R} .eds-faq-row, ${R} .hub-rating, ${R} .cw-quote-tile {
  box-shadow: none !important; border: 0 !important; border-radius: 12px !important; outline: 0 !important;
}
${R} .eds-tile:hover { box-shadow: none !important; transform: none !important; }
${R} .ad-cost li { border: 0 !important; border-radius: 12px !important; background: rgba(255,255,255,.6) !important; }
${R} .ad-platforms .hp-app { border-radius: 12px !important; }
${R} .ad-platforms .hp-app li { border-radius: 12px !important; box-shadow: none !important; }
${R} .eds-btn, ${R} .cw-plan .eds-btn, ${R} .eds-input, ${R} .eds-select { border-radius: 10px !important; }
${R} .eds-input, ${R} .eds-select { box-shadow: none !important; }
${R} .eds-input:focus-visible { box-shadow: 0 0 0 2px #0A1F44 !important; }

/* 5. our-work image stand-ins = navy boxes */
${R} .kit-slot-img { background: #0A1F44 !important; color: transparent !important; border-radius: 12px !important; }
${R} .kit-slot-img * { visibility: hidden; }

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
  background: rgba(255,255,255,.88); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  border-radius: 999px; box-shadow: 0 8px 24px -12px rgba(10,31,68,.28), 0 0 0 1px rgba(10,31,68,.06);
}
${R} .svc-subnav li:first-child, ${R} .svc-subnav li:last-child { margin-inline: 0 !important; }
${R} > section { padding-top: 96px !important; }
@media (min-width: 992px) { html:root:has(.ad.ad-s) { --wsv-nav-h: 109px; } }
`;

// Owner 2026-12-21: "center the progress bar in طريقة العمل" + "the page feels heavy".
export const SIMPLE_FIX_CSS = `
/* steps: each step centred in its column; the bar runs from the first dot's centre to the last one's */
@media (min-width: 992px) {
  ${R} .cw-tl { padding: 0 !important; } /* the list kept a 32px side padding, pushing the steps off centre */
  ${R} .cw-tl li { display: flex; flex-direction: column; align-items: center; text-align: center; }
  ${R} .cw-tl::before, ${R} .cw-tl::after { right: calc((100% - 84px) / 8) !important; left: calc((100% - 84px) / 8) !important; }
}

/* lighter phones section: same look, less work for the browser */
${R} .svc-subnav ul { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; background: rgba(255,255,255,.97) !important; }
${R} .hp-app-ring { animation: none !important; filter: none !important; opacity: .45; }
${R} .hp-app-streak:nth-child(n+9):nth-child(-n+13) { display: none !important; } /* the 5 faint streaks */
${R} .ad-platforms.is-off .hp-app *, ${R} .ad-platforms.is-off .hp-app *::before, ${R} .ad-platforms.is-off .hp-app *::after { animation-play-state: paused !important; }
${R} .ad-platforms.is-off .app-orbit { visibility: hidden; }
`;

// pauses the phones section (streaks, haze, 3D phones) while it is off screen
import { useEffect } from "react";
export function usePauseOffscreen(on) {
  useEffect(() => {
    if (!on) return undefined;
    const sec = document.querySelector(".ad.ad-s .ad-platforms");
    if (!sec || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(([e]) => sec.classList.toggle("is-off", !e.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(sec);
    return () => io.disconnect();
  }, [on]);
}
