// Phones and tablets (owner, 2026-12-07): the top section tabs become a bottom bar: previous · current section
// (tap = the full list) · next. It mirrors the page's own tabs (hidden below 992px) and clicks them, so each page
// keeps its own scrolling. Desktop is unchanged.
import React, { useEffect, useState } from "react";

const SOURCES = ".svc-subnav a, .cn-subnav a, .hp-nav-item";
// skip tabs whose section is hidden (e.g. emails-new trim.js, 2026-12-21); no effect where nothing is hidden
const shownTarget = (a) => {
  const id = (a.getAttribute("href") || "").split("#")[1];
  const t = id && document.getElementById(id);
  return !t || getComputedStyle(t).display !== "none";
};
const links = () => Array.from(document.querySelectorAll(SOURCES)).filter(shownTarget);

// The menu button on the site's navbar had a light grey box (owner: remove it). Design pages only.
export const BURGER_CSS = `
.navbar-area .navbar-toggler { background: transparent !important; box-shadow: none !important; min-width: 44px; min-height: 44px; }
`;

export default function SectionBar() {
  const [state, setState] = useState({ labels: [], active: 0 });
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const read = () => {
      const all = links();
      const labels = all.map((a) => a.textContent.trim());
      const active = Math.max(0, all.findIndex((a) => a.getAttribute("aria-current") === "true"));
      setState((s) => (s.active === active && s.labels.join("|") === labels.join("|") ? s : { labels, active }));
    };
    // hidden on the first screen so the hero stays clean
    const onScroll = () => setShown(window.scrollY > 200);
    const mo = new MutationObserver(read);
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-current"] });
    read();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const { labels, active } = state;
  const go = (i) => {
    setOpen(false);
    const a = links()[i];
    if (a) a.click();
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {labels.length > 1 && (
        <div className={"secbar" + (shown ? " on" : "")} dir="rtl">
          {open && (
            <ul className="secbar-list" id="secbar-list">
              {labels.map((l, i) => (
                <li key={l}><button type="button" aria-current={i === active ? "true" : undefined} onClick={() => go(i)}>{l}</button></li>
              ))}
            </ul>
          )}
          <div className="secbar-row">
            <button type="button" className="step" disabled={active === 0} onClick={() => go(active - 1)} aria-label="القسم السابق">
              <i className="bx bx-chevron-right" aria-hidden="true" />السابق
            </button>
            <button type="button" className="now" aria-expanded={open} aria-controls="secbar-list" onClick={() => setOpen(!open)}>
              <b>{labels[active]}</b>
              <small>{active + 1} من {labels.length}</small>
            </button>
            <button type="button" className="step next" disabled={active === labels.length - 1} onClick={() => go(active + 1)} aria-label="القسم التالي">
              التالي<i className="bx bx-chevron-left" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

const CSS = BURGER_CSS + `
.secbar { display: none; }
@media (max-width: 991px) {
  .svc-subnav, .cn-subnav, .hp-nav { display: none !important; }
  html:root { --wsv-nav-h: 79px; }
  .secbar { display: block; position: fixed; inset-inline: 10px; bottom: calc(10px + env(safe-area-inset-bottom, 0px)); z-index: 1030;
    max-width: 520px; margin-inline: auto; font-family: "Almarai", system-ui, sans-serif;
    transform: translateY(160%); visibility: hidden; transition: transform .3s cubic-bezier(.22,1,.36,1), visibility .3s; }
  .secbar.on { transform: none; visibility: visible; }
  .secbar-row, .secbar-list { background: #0A1F44; border-radius: 16px; box-shadow: 0 10px 28px -10px rgba(10,31,68,.55); }
  .secbar-row { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 6px; padding: 6px; }
  .secbar button { border: 0; background: transparent; color: #fff; font: inherit; cursor: pointer; }
  .secbar .step { display: flex; align-items: center; justify-content: center; gap: 2px; min-width: 88px; min-height: 48px;
    border-radius: 12px; background: rgba(255,255,255,.1); font-size: 14px; font-weight: 700; }
  .secbar .step.next { background: #1DD3F8; color: #0A1F44; }
  .secbar .step:disabled { opacity: .35; }
  .secbar .step i { font-size: 20px; }
  .secbar .now { display: grid; justify-items: center; min-width: 0; min-height: 48px; align-content: center; line-height: 1.5; }
  .secbar .now b { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px; }
  .secbar .now small { font-size: 12px; color: #a9c0e0; }
  .secbar-list { list-style: none; margin: 0 0 8px; padding: 8px; max-height: 55vh; overflow: auto; }
  .secbar-list button { display: block; width: 100%; min-height: 44px; padding: 0 14px; border-radius: 10px; text-align: right; font-size: 15px; }
  .secbar-list button[aria-current="true"] { background: rgba(29,211,248,.18); color: #1DD3F8; font-weight: 700; }
  /* the floating WhatsApp and back-to-top buttons step above the bar */
  body:has(.secbar.on) .floatwhats, body:has(.secbar.on) .float, body:has(.secbar.on) .go-top { bottom: 86px !important; }
}
`;
