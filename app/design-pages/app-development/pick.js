// "Pick your app" (owner chose it, 2026-12-21): the creative first section of the simpler app page.
// The visitor taps a platform and what the app needs; a drawn phone changes with each tap, and the matching
// package (from data.js packages) is named, with a button that glides to it and marks its card.
// Matching only uses what each package lists: one platform → الانطلاق, both → النمو, a dashboard or a link
// to their systems / payment gateways → الشركات. NEW UI TEXT below needs the owner's approval.
import React, { useState } from "react";

export const pick = {
  eyebrow: "تطبيقك",
  title: "اختر ما يحتاجه تطبيقك",
  lead: "اختر المنصة وما يحتاجه تطبيقك، ونقترح عليك الباقة المناسبة.",
  platformLabel: "المنصة",
  platforms: [
    { key: "android", label: "أندرويد" },
    { key: "ios", label: "iOS" },
    { key: "both", label: "المنصتان" },
  ],
  needsLabel: "يحتاج تطبيقي إلى",
  needs: [
    { key: "dash", label: "لوحة تحكم" },
    { key: "link", label: "ربط بأنظمتي أو بوابات الدفع" },
  ],
  resultLabel: "الباقة المناسبة لك",
  go: "شاهد الباقة",
  store: { android: "Google Play", ios: "App Store" },
};

function planIndex(platform, needs) {
  if (needs.dash || needs.link) return 2;
  return platform === "both" ? 1 : 0;
}

function Phone({ os, screen }) {
  return (
    <span className={"pk-phone " + os}>
      <i className="pk-cam" />
      <img src={screen} alt="" />
      <b className="pk-store">{pick.store[os]}</b>
    </span>
  );
}

export function Pick({ plans }) {
  const [platform, setPlatform] = useState("android");
  const [needs, setNeeds] = useState({});
  const idx = planIndex(platform, needs);
  const plan = plans[idx];

  const go = (e) => {
    const sec = document.getElementById("packages");
    if (!sec) return;
    e.preventDefault();
    sec.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    const cards = sec.querySelectorAll(".cw-plan");
    cards.forEach((c, i) => c.classList.toggle("pk-picked", i === idx));
  };

  const oses = platform === "both" ? ["android", "ios"] : [platform];
  return (
    <section className="hub-sec pk-sec" data-subnav={pick.eyebrow}>
      <div className="hub-wrap pk-grid">
        <div className="pk-copy">
          <span className="eds-eyebrow">{pick.eyebrow}</span>
          <h2 className="eds-h2">{pick.title}</h2>
          <p className="hub-lead">{pick.lead}</p>

          <p className="pk-label">{pick.platformLabel}</p>
          <div className="pk-chips" role="radiogroup" aria-label={pick.platformLabel}>
            {pick.platforms.map((p) => (
              <button key={p.key} type="button" role="radio" aria-checked={platform === p.key}
                className={"pk-chip" + (platform === p.key ? " on" : "")} onClick={() => setPlatform(p.key)}>{p.label}</button>
            ))}
          </div>

          <p className="pk-label">{pick.needsLabel}</p>
          <div className="pk-chips">
            {pick.needs.map((n) => (
              <button key={n.key} type="button" aria-pressed={!!needs[n.key]}
                className={"pk-chip" + (needs[n.key] ? " on" : "")} onClick={() => setNeeds((v) => ({ ...v, [n.key]: !v[n.key] }))}>{n.label}</button>
            ))}
          </div>

          <div className="pk-result" aria-live="polite">
            <span className="pk-label">{pick.resultLabel}</span>
            <strong key={plan.name} className="pk-plan">{plan.name}</strong>
            <span className="pk-desc">{plan.desc}</span>
            <a className="eds-btn" href="#packages" onClick={go}>{pick.go}</a>
          </div>
        </div>

        <div className={"pk-stage" + (needs.dash ? " dash" : "") + (needs.link ? " link" : "") + (oses.length > 1 ? " two" : "")} aria-hidden="true">
          <span className="pk-panel"><i className="side" /><i className="b1" /><i className="b2" /><i className="b3" /></span>
          <span className="pk-srv"><i /><i /><i /></span>
          <span className="pk-wire" />
          <span className="pk-phones">
            {oses.map((os, i) => <Phone key={os} os={os} screen={"/images/design/app-screens/" + (i ? "food" : "store") + ".svg"} />)}
          </span>
        </div>
      </div>
    </section>
  );
}

const NAVY = "#0A1F44";
export const PICK_CSS = `
.ad .pk-sec { padding-bottom: 96px; }
.ad .pk-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; align-items: center; }
.ad .pk-copy .eds-h2 { margin-top: 8px; }
.ad .pk-label { display: block; margin: 28px 0 10px; font-size: 14px; font-weight: 700; color: rgba(10,31,68,.6); }
.ad .pk-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.ad .pk-chip { font: inherit; font-size: 15px; font-weight: 700; padding: 11px 18px; border-radius: 10px; border: 1px solid rgba(10,31,68,.14);
  background: #FFFFFF; color: ${NAVY}; cursor: pointer; transition: background .2s, color .2s, border-color .2s; min-height: 44px; }
.ad .pk-chip:hover { border-color: ${NAVY}; }
.ad .pk-chip.on { background: ${NAVY}; border-color: ${NAVY}; color: #FFFFFF; }
.ad .pk-chip:focus-visible { outline: 2px solid #1DD3F8; outline-offset: 2px; }
.ad .pk-result { margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(10,31,68,.12); display: grid; grid-template-columns: 1fr auto; gap: 4px 16px; align-items: center; }
.ad .pk-result .pk-label { margin: 0; grid-column: 1 / -1; }
.ad .pk-plan { font-size: 26px; font-weight: 700; color: ${NAVY}; animation: pkIn .4s ease; }
.ad .pk-desc { grid-column: 1; font-size: 15px; color: rgba(10,31,68,.7); }
.ad .pk-result .eds-btn { grid-column: 2; grid-row: 2 / span 2; }
@keyframes pkIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

/* the drawn stage */
.ad .pk-stage { position: relative; height: 520px; border-radius: 12px; background: ${NAVY}; overflow: hidden; }
.ad .pk-phones { z-index: 1; position: absolute; inset: 0; display: flex; justify-content: center; align-items: center; gap: 0; transition: transform .5s cubic-bezier(.22,1,.36,1); }
.ad .pk-phone { position: relative; width: 200px; height: 410px; border-radius: 32px; padding: 8px; background: #1a2a4a;
  box-shadow: 0 0 0 2px rgba(255,255,255,.14); transition: transform .5s cubic-bezier(.22,1,.36,1); animation: pkIn .45s ease; }
.ad .pk-phone img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; border-radius: 25px; background: #fff; }
.ad .pk-cam { position: absolute; z-index: 1; top: 16px; left: 50%; transform: translateX(-50%); background: #0b1220; }
.ad .pk-phone.android .pk-cam { width: 10px; height: 10px; border-radius: 50%; }
.ad .pk-phone.ios .pk-cam { width: 64px; height: 18px; border-radius: 10px; }
.ad .pk-phone.ios { border-radius: 36px; }
.ad .pk-phone.ios img { border-radius: 29px; }
.ad .pk-store { position: absolute; bottom: -34px; left: 50%; transform: translateX(-50%); white-space: nowrap; font-size: 13px; font-weight: 700;
  color: rgba(255,255,255,.75); direction: ltr; }
.ad .pk-stage.two .pk-phone.android { transform: translateX(-12px) rotate(-4deg); }
.ad .pk-stage.two .pk-phone.ios { transform: translateX(12px) rotate(4deg) translateY(16px); }
/* dashboard: a panel slides in behind */
.ad .pk-panel { position: absolute; top: 40px; right: 24px; width: 40%; height: 170px; border-radius: 10px; background: #FFFFFF;
  display: grid; grid-template-columns: 26% 1fr; grid-template-rows: 1fr 1fr 1fr; gap: 10px; padding: 14px;
  opacity: 0; transform: translateY(16px); transition: opacity .4s, transform .4s; }
.ad .pk-panel i { border-radius: 4px; background: #E6ECF4; }
.ad .pk-panel .side { grid-row: 1 / -1; background: ${NAVY}; opacity: .85; }
.ad .pk-panel .b1 { background: #1DD3F8; width: 70%; }
.ad .pk-panel .b3 { width: 55%; }
.ad .pk-stage.dash .pk-panel { opacity: 1; transform: none; }
.ad .pk-stage:is(.dash, .link) .pk-phones { transform: translateX(-90px) scale(.84); }
.ad .pk-stage.two:is(.dash, .link) .pk-phones { transform: translateX(-110px) scale(.78); }
/* link to systems: a small server stack + a dashed wire */
.ad .pk-srv { position: absolute; bottom: 40px; right: 24px; display: grid; gap: 6px; width: 92px; opacity: 0; transform: translateY(16px); transition: opacity .4s, transform .4s; }
.ad .pk-srv i { height: 22px; border-radius: 5px; background: rgba(255,255,255,.9); position: relative; }
.ad .pk-srv i::after { content: ""; position: absolute; top: 8px; left: 10px; width: 6px; height: 6px; border-radius: 50%; background: #1DD3F8; }
.ad .pk-wire { position: absolute; bottom: 72px; right: 124px; width: 70px; z-index: 0; border-top: 2px dashed rgba(29,211,248,.7); opacity: 0; transition: opacity .4s; }
.ad .pk-stage.link .pk-srv { opacity: 1; transform: none; }
.ad .pk-stage.link .pk-wire { opacity: 1; }

/* the package the visitor picked gets marked when they jump to it */
.ad .cw-plan.pk-picked { box-shadow: 0 0 0 2px #1DD3F8 !important; }

@media (max-width: 991px) {
  .ad .pk-grid { grid-template-columns: 1fr; gap: 32px; }
  .ad .pk-stage { height: 440px; order: -1; }
  .ad .pk-phone { width: 160px; height: 330px; }
  .ad .pk-panel { width: 56%; height: 150px; }
}
@media (max-width: 480px) {
  .ad .pk-result { grid-template-columns: 1fr; }
  .ad .pk-result .eds-btn { grid-column: 1; grid-row: auto; margin-top: 12px; }
  .ad .pk-stage:is(.dash, .link) .pk-phones { transform: translateX(-70px) scale(.8); }
  .ad .pk-stage.two:is(.dash, .link) .pk-phones { transform: translateX(-48px) translateY(20px) scale(.64); }
}
@media (prefers-reduced-motion: reduce) {
  .ad .pk-phone, .ad .pk-plan { animation: none; }
  .ad .pk-phones, .ad .pk-phone, .ad .pk-panel, .ad .pk-srv { transition: none; }
}
`;
