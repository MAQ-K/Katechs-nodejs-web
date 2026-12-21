// R8 (owner notes, 2026-12-21). Kept from R4–R7: only the theme borders + background (mix.js). Scoped under
// .epo.epo-r8; ?r8=0 = without it.
//  1. Breadcrumb band (the top navy band): little content, on the side not centred, a useful trail back to the
//     pages, no pill ("tag") and no buttons, a little shorter, the line at the bottom kept.
//     The sub-text, buttons and ticks are hidden here (not deleted); the creative hero below will use them.
//  2. Sub-nav: a floating pill, not a solid full-width bar.
//  3. No form on service pages (a payment system comes later): the order section becomes a CTA. The form is
//     hidden; the hero's two buttons are copied under the CTA text (useCtaButtons). The lead that says "send
//     your data" is hidden because there is no form now.
import { useEffect } from "react";

const R = ".epo.epo-r8 .cn-root";
const NAVY = "#0A1F44";

export const R8_CSS = `
/* 1. breadcrumb band, R12 (owner 2026-12-21: "no box" after the R11 card): the text sits straight on the photo. The
      shade covers the full width (owner: "now fade make it full"), a touch darker on the right behind the text.
      No tag, no buttons, no ticks; line at the bottom kept. */
${R} > .cn-hero {
  background: linear-gradient(270deg, rgba(10,31,68,.94) 0%, rgba(10,31,68,.86) 100%), url(/images/cta-bg.jpg) center/cover no-repeat !important;
  padding-top: calc(64px + 120px) !important; padding-bottom: 108px !important; /* 64 above, 64 + the 44px line area below */ text-align: start !important;
}
@media (max-width: 991px) { ${R} > .cn-hero { padding-top: calc(56px + 76px) !important; } }
${R} > .cn-hero .cn-ctas, ${R} > .cn-hero .cn-trust { display: none !important; }
${R} > .cn-hero > .cn-wrap {
  position: relative; z-index: 1; box-sizing: border-box;
  width: min(860px, calc(100% - 32px)) !important; max-width: none !important;
  margin-right: max(16px, calc((100% - 1290px) / 2)) !important; /* right edge = the navbar logo edge */ margin-left: auto !important;
  background: none; border-radius: 0; padding: 0 !important;
  display: flex !important; flex-direction: column; align-items: flex-start !important; gap: 12px;
}
${R} > .cn-hero h1 { margin: 0 !important; text-align: start !important; font-size: 34px !important; line-height: 1.4 !important; }
${R} > .cn-hero p.cn-sub { display: block !important; margin: 0 !important; max-width: 640px !important; text-align: start !important; font-size: 16px !important; line-height: 1.8 !important; color: rgba(255,255,255,.8) !important; }
${R} > .cn-hero .cn-crumb {
  margin: 0 !important; padding: 0 !important; background: none !important; border: 0 !important; border-radius: 0 !important;
  display: flex !important; align-items: center; gap: 10px; font-size: 14px !important; font-weight: 400 !important;
}
${R} > .cn-hero .cn-crumb a { color: rgba(255,255,255,.7) !important; text-decoration: none !important; padding: 6px 0; }
${R} > .cn-hero .cn-crumb a:hover { color: #FFFFFF !important; text-decoration: underline !important; text-underline-offset: 4px; }
${R} > .cn-hero .cn-crumb > span[aria-hidden] { color: rgba(255,255,255,.4) !important; }
${R} > .cn-hero .cn-crumb > span:last-child { color: #1DD3F8 !important; font-weight: 700 !important; }
@media (max-width: 720px) {
  /* on phones the text spans the width: an even shade so it stays readable */
  ${R} > .cn-hero { background: linear-gradient(180deg, rgba(10,31,68,.88), rgba(10,31,68,.8)), url(/images/cta-bg.jpg) center/cover no-repeat !important; padding-bottom: 64px !important; }
  ${R} > .cn-hero h1 { font-size: 26px !important; }
}

/* 2b. owner 2026-12-21: room at the top of each section for the floating sub-nav (was 24–36px on features,
      plans, FAQ; the pill covers ~70px when a tab scrolls to a section) */
${R} > section.cn-sec, ${R} > section.cn-sec[style] { padding-top: 96px !important; }

/* 2c. tab jumps: the sub-nav floats now, so a section lands right under the NAVBAR (109px), not under navbar +
      the old 63px bar (172px, which left a strip of the previous section showing). Its 96px top padding sits
      under the pill. Phones/tablets keep the section bar's own value (section-bar.js). */
@media (min-width: 992px) { html:root:has(.epo.epo-r8) { --wsv-nav-h: 109px; } }

/* 2. floating sub-nav: no bar, a pill that floats over the page */
${R} .cn-subnav {
  background: transparent !important; border: 0 !important; box-shadow: none !important; backdrop-filter: none !important;
  top: calc(var(--cn-nav, 76px) + 12px) !important; pointer-events: none; margin-top: 16px;
}
${R} .cn-subnav ul {
  pointer-events: auto; width: fit-content; max-width: calc(100% - 32px); margin: 0 auto !important; padding: 6px !important; gap: 2px !important;
  background: rgba(255,255,255,.88); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  border-radius: 999px; box-shadow: 0 8px 24px -12px rgba(10,31,68,.28), 0 0 0 1px rgba(10,31,68,.06);
}
${R} .cn-subnav li:first-child, ${R} .cn-subnav li:last-child { margin-inline: 0 !important; }

/* 3. owner 2026-12-21: "remove cta": the whole order section (form and CTA) is hidden, with its tab */
${R} > #quote { display: none !important; }
${R} .cn-subnav li:has(> a[href$="#quote"]) { display: none !important; }
/* (the CTA styling below is kept in case it comes back) */
${R} > #quote .cn-formbox > form, ${R} .epo-intake { display: none !important; }
${R} > #quote .cn-formbox { display: block !important; }
${R} > #quote .cn-form-intro {
  max-width: 760px; margin: 0 auto; text-align: center; background: ${NAVY}; color: #FFFFFF;
  border-radius: 12px; padding: 64px 48px;
}
${R} > #quote .cn-form-intro > .cn-lead { display: none !important; }
${R} > #quote .cn-form-intro .cn-h2 { color: #FFFFFF !important; }
${R} > #quote .cn-form-intro .cn-ticks { display: flex !important; flex-wrap: wrap; justify-content: center; gap: 10px 24px !important; margin: 24px 0 0 !important; }
${R} > #quote .cn-form-intro .cn-ticks li { color: rgba(255,255,255,.85) !important; }
${R} > #quote .cn-form-urgency { color: rgba(255,255,255,.7) !important; margin-top: 20px !important; font-weight: 400 !important; }
${R} > #quote .r8-ctas { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 32px; }
${R} > #quote .r8-ctas .cn-btn-ghost { color: #FFFFFF !important; border-color: rgba(255,255,255,.6) !important; background: transparent !important; }
@media (max-width: 720px) { ${R} > #quote .cn-form-intro { padding: 40px 22px; } }
`;

// Copies the hero's two buttons ("اختر خطتك" → #plans, WhatsApp) under the CTA text. The team's markup is an
// innerHTML string (not React), so a copied node is safe; it is removed again when R8 is off.
export function useCtaButtons(on) {
  useEffect(() => {
    if (!on) return undefined;
    const src = document.querySelector(".epo .cn-hero .cn-ctas");
    const intro = document.querySelector(".epo #quote .cn-form-intro");
    if (!src || !intro) return undefined;
    const copy = src.cloneNode(true);
    copy.className = "r8-ctas";
    intro.appendChild(copy);
    return () => copy.remove();
  }, [on]);
}
