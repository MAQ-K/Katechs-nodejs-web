// R9 creative first section (owner picked "type your company name", 2026-12-21). The section after the sub-nav
// (#cn-s0, "why"): the navy picture box is replaced by a live preview. The visitor types the company name and sees
// their own addresses. info / sales / support come from the page's steps text ("إنشاء إيميل info وsales وsupport").
// The hero's buttons and ticks (hidden in the breadcrumb band by r8.js) are copied under the why text.
// NEW UI TEXT, needs the owner's approval: the field label "اكتب اسم شركتك" and the default name "yourcompany".
// ?r9=0 = without it.
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const BOXES = ["info", "sales", "support"];
const FALLBACK = "yourcompany";
const clean = (v) => v.trim().toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9\u0600-\u06FF-]/g, "").slice(0, 30);

function NamePreview() {
  const [name, setName] = useState("");
  const domain = (clean(name) || FALLBACK) + ".com";
  return (
    <div className="r9-card">
      <label className="r9-label" htmlFor="r9-name">اكتب اسم شركتك</label>
      <div className="r9-field">
        <input id="r9-name" dir="ltr" autoComplete="organization" placeholder={FALLBACK} value={name}
          onChange={(e) => setName(e.target.value)} maxLength={40} />
        <span dir="ltr">.com</span>
      </div>
      <ul className="r9-list" aria-live="polite">
        {BOXES.map((b) => (
          <li key={b} dir="ltr"><span className="r9-at">{b}@</span><b key={domain}>{domain}</b><i className="bx bx-check" aria-hidden="true" /></li>
        ))}
      </ul>
    </div>
  );
}

export function NameHero({ on }) {
  const [host, setHost] = useState(null);
  useEffect(() => {
    if (!on) return undefined;
    // the team's markup and the section ids arrive after the first render: wait for them
    let undo = null, tries = 0, raf = 0;
    const tryMount = () => {
      const slot = document.querySelector(".epo .cn-root .cn-split > .cn-imgslot");
      const text = slot && slot.parentElement.querySelector(":scope > div:first-child");
      if (!slot || !text) { if (tries++ < 120) raf = requestAnimationFrame(tryMount); return; }
      undo = mount(slot, text);
    };
    tryMount();
    return () => { cancelAnimationFrame(raf); if (undo) undo(); };
  }, [on]);
  function mount(slot, text) {
    const el = document.createElement("div");
    el.className = "r9-host";
    slot.after(el);
    slot.style.display = "none";
    // copy the hero's buttons + ticks under the why text (team markup is plain HTML, copies are safe)
    const added = [".cn-ctas", ".cn-trust"].map((sel) => {
      const src = document.querySelector(".epo .cn-hero " + sel);
      if (!src) return null;
      const c = src.cloneNode(true);
      c.classList.add("r9-copy");
      text.appendChild(c);
      return c;
    });
    setHost(el);
    return () => { el.remove(); slot.style.display = ""; added.forEach((n) => n && n.remove()); setHost(null); };
  }
  return host ? createPortal(<NamePreview />, host) : null;
}

const S = ".epo.epo-r9 .cn-root";
export const R9_CSS = `
${S} .cn-split:has(.r9-host) { align-items: center !important; }
${S} .r9-host { align-self: center; min-width: 0; }
${S} .r9-card { background: #0A1F44; color: #fff; border-radius: 12px; padding: 36px; }
${S} .r9-label { display: block; font-size: 15px; color: rgba(255,255,255,.75); margin-bottom: 10px; }
${S} .r9-field { display: flex; align-items: center; direction: ltr; background: #fff; border-radius: 14px; padding: 0 18px; min-height: 56px; }
${S} .r9-field input { flex: 1; min-width: 0; border: 0 !important; background: transparent !important; box-shadow: none !important;
  font: inherit; font-size: 18px; color: #0A1F44; padding: 0 !important; min-height: 54px; outline: 0; }
${S} .r9-field span { color: #737370; font-size: 18px; }
${S} .r9-field:focus-within { box-shadow: 0 0 0 3px #1DD3F8; }
${S} .r9-list { list-style: none; margin: 24px 0 0; padding: 0; display: grid; gap: 10px; }
${S} .r9-list li { display: flex; align-items: center; gap: 2px; background: rgba(255,255,255,.07); border-radius: 12px; padding: 14px 16px; font-size: 17px; }
${S} .r9-at { color: #1DD3F8; font-weight: 700; }
${S} .r9-list b { font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; animation: r9in .35s ease; }
${S} .r9-list i { margin-left: auto; color: #1DD3F8; font-size: 22px; }
@keyframes r9in { from { opacity: .3; transform: translateY(3px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { ${S} .r9-list b { animation: none; } }
/* the copied hero buttons + ticks, on the light section */
${S} .r9-copy.cn-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; justify-content: flex-start; }
${S} .r9-copy .cn-btn-ghost { color: #0A1F44 !important; border: 1.5px solid #0A1F44 !important; background: transparent !important; }
${S} .r9-copy.cn-trust { display: flex; flex-wrap: wrap; gap: 8px 22px; margin-top: 18px; justify-content: flex-start; color: #4A4A4A; font-size: 14px; }
${S} .r9-copy.cn-trust span::before { color: #0A1F44 !important; }
@media (max-width: 720px) { ${S} .r9-card { padding: 24px 18px; } ${S} .r9-list li { font-size: 15px; } }
`;
