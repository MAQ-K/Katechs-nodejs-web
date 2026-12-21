// R6 (owner, 2026-12-21): back to the old design (overrides.js + air.js, without lite.js / kf.js), taking 2 things
// from the KaTechs flat theme (new-new-design/theme/): its background colour and its borders.
// Scoped under .epo.epo-mix. ?mix=0 = the old design without them.
const M = ".epo.epo-mix";
const R = `${M} .cn-root`;
const GROUND = "#F5F4F2"; // theme --kf-ground

export const MIX_CSS = `
/* 1. the theme's ground on the whole page (replaces the #F2F2F2 / #E9E9E9 alternating greys) */
${M}, ${R}, ${R} > #cn-s0, ${R} > #cn-s1, ${R} > #plans, ${R} > #cn-s3, ${R} > #cn-s4, ${R} > #cn-s5, ${R} > #cn-s6, ${R} > #quote {
  background: ${GROUND} !important;
}
${R} .cn-subnav { background: rgba(245,244,242,.94) !important; }
/* owner 2026-12-21: not every section the same background (no white): every other shown section takes the
   theme's stone #ECEBE8. Shown with trim.js: why · features · plans · FAQ · form */
${R} > #cn-s1, ${R} > #cn-s6 { background: #ECEBE8 !important; }

/* 2. the theme's borders (owner picked "flat, no shadow + big corners"): cards keep their white but lose the shadow
      and any outline, and take 12px corners (owner 2026-12-21: "reduce border radius to 12px"; buttons 10px). Open rows from air.js (problems, steps, FAQ) are not cards; unchanged. */
${R} .cn-card, ${R} .cn-imgslot, ${R} .cn-vid-btn, ${R} .cn-vid-poster, ${R} .cn-fx-w, ${R} .cn-fx-chart, ${R} .cn-fx-panel, ${R} .cn-ch-out {
  box-shadow: none !important; border: 0 !important;
}
${R} .cn-card, ${R} .cn-imgslot, ${R} .cn-vid-btn, ${R} .cn-vid-poster { border-radius: 12px !important; }
${R} .cn-pkg, ${R} .cn-qform, ${R} .cn-chooser, ${R} .cn-card.epo-intake { border-radius: 12px !important; }
${R} .cn-pkg.cn-best, ${R} .cn-pkgs .cn-pkg.cn-best { box-shadow: none !important; border: 0 !important; }
${R} .cn-card:hover, ${R} .cn-feat:hover { box-shadow: none !important; border-color: transparent !important; }
${R} .cn-fx-w, ${R} .cn-fx-chart, ${R} .cn-fx-panel, ${R} .cn-ch-out { border-radius: 12px !important; }
${R} .cn-fx-row, ${R} .cn-fx-ring, ${R} .cn-tabs button { box-shadow: none !important; border: 0 !important; }
${R} .cn-btn, ${R} .cn-pkg a[href], ${R} .cn-chooser button[type=submit] { border-radius: 10px !important; box-shadow: none !important; }
${R} input:not([type=radio]):not([type=checkbox]), ${R} select, ${R} textarea { border: 0 !important; border-radius: 12px !important; box-shadow: none !important; }
${R} input:focus-visible, ${R} select:focus-visible, ${R} textarea:focus-visible { box-shadow: 0 0 0 2px #0A1F44 !important; }
${M} .epo-intake { box-shadow: none !important; border: 0 !important; border-radius: 12px !important; }
${M} .epo-intake input:not([type=radio]):not([type=checkbox]), ${M} .epo-intake select, ${M} .epo-intake textarea { box-shadow: none !important; border: 0 !important; border-radius: 12px !important; }
`;
