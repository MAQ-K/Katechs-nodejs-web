// The shared TOP of every service page (owner, 2026-12-06): breadcrumb pill, sticky sub-nav under the hero,
// and hero links to a section that glide there. Email page first (it already has the sub-nav from
// ContentPage), then SEO, web services…  The sub-nav itself is ContentPage's, reused as-is.
import React, { useEffect, useState } from "react";
import { arrive, SubNav } from "../components/ContentNew/ContentPage";
import SectionBar, { BURGER_CSS } from "./section-bar";

// Hero links to "#id" glide there (eased scroll + arrive animation), only if that section exists.
export function useHeroGlide(heroSelector) {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest(heroSelector + " a[href^='#']");
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      if (id && document.getElementById(id)) arrive(e, id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [heroSelector]);
}

// The email page's first section (the hero), shorter: navy-over-photo band, breadcrumb pill, then the page's
// hero content as children (h1, .svc-band-sub, .svc-band-ctas, .svc-band-trust).
export function ServiceTopBand({ crumb, children }) {
  return (
    <div className="svc-band">
      <nav className="svc-band-crumb" aria-label="مسار التنقل">
        {crumb.map((c, i) => (
          <React.Fragment key={c.label}>
            {i > 0 && <span aria-hidden="true">‹</span>}
            {c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
          </React.Fragment>
        ))}
      </nav>
      {children}
    </div>
  );
}

// Sticky sub-nav for design-system pages: one pill per section that has an eyebrow (its label = the
// eyebrow text, as on the email page). Sections without an id get one.
export function ServiceSubNav({ sections, eyebrow }) {
  const [items, setItems] = useState(null);
  useEffect(() => {
    const list = Array.from(document.querySelectorAll(sections))
      .map((s, i) => {
        const eb = s.querySelector(eyebrow);
        const label = s.dataset.subnav || (eb && eb.textContent.trim()); // data-subnav = a label without an eyebrow
        if (!label) return null;
        if (!s.id) s.id = "svc-s" + i;
        return { id: s.id, label };
      })
      .filter(Boolean);
    setItems(list.length ? list : null);
  }, [sections, eyebrow]);
  return (
    <>
      <div className="svc-subnav">{items && <SubNav items={items} />}</div>
      <SectionBar />
    </>
  );
}

// Looks like the email page's sub-nav with the design system on top: grey-tinted bar, no line,
// cyan active pill with navy text. Navbar + sub-nav heights feed the anchor landing line (--wsv-nav-h).
export const SERVICE_TOP_CSS = BURGER_CSS + `
html { --wsv-nav-h: 138px; }
@media (min-width: 992px) { html { --wsv-nav-h: 172px; } }
.svc-subnav { position: sticky; top: var(--cn-nav, 76px); z-index: 20; min-height: 59px;
  background: rgba(242,242,242,.94); backdrop-filter: blur(10px); box-shadow: 0 6px 18px rgba(15,23,42,.06); }
.svc-subnav ul { display: flex; gap: 4px; max-width: 1360px; margin: 0 auto; padding: 10px 24px; list-style: none;
  overflow-x: auto; scrollbar-width: none; }
.svc-subnav ul::-webkit-scrollbar { display: none; }
.svc-subnav li { margin: 0; flex: none; }
.svc-subnav li:first-child { margin-inline-start: auto; }
.svc-subnav li:last-child { margin-inline-end: auto; }
.svc-subnav a { display: block; white-space: nowrap; padding: 8px 14px; border-radius: 100px; font-size: 14px; font-weight: 700;
  color: var(--eds-heading, #0A1F44); text-decoration: none; transition: background .3s, color .3s; }
.svc-subnav a:hover { color: #0b8fb0; }
.svc-subnav a[aria-current="true"] { background: #1DD3F8; color: #0A1F44; }
@media (pointer: coarse) { .svc-subnav a { padding: 10px 14px; } } /* 44px tap target on touch (responsive pass 2026-12-07) */
section.cn-arrive > * { animation: svcArrive .75s cubic-bezier(.22,1,.36,1); }
@keyframes svcArrive { from { opacity: .8; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { section.cn-arrive > * { animation: none; } }

/* the band: same photo + navy wash + bottom arc as the email hero, only shorter */
.svc-band { position: relative; overflow: hidden; text-align: center; color: #fff; border-radius: 0 0 28px 28px;
  padding: calc(16px + 120px) 24px 64px;
  background: linear-gradient(180deg, rgba(10,31,68,.9), rgba(10,31,68,.74) 55%, rgba(10,31,68,.92)), url(/images/cta-bg.jpg) center/cover no-repeat; }
.svc-band::after { content: ""; position: absolute; inset: auto -10% -1px -10%; height: 44px; border-top: 1px solid rgba(255,255,255,.25);
  border-radius: 50% 50% 0 0 / 100% 100% 0 0; background: rgba(10,30,70,.22); }
.svc-band-crumb { position: relative; z-index: 1; display: inline-flex; gap: 8px; font-size: 13px; font-weight: 700; padding: 6px 16px;
  border-radius: 999px; border: 1px solid rgba(255,255,255,.45); background: rgba(255,255,255,.12); color: #fff; }
.svc-band-crumb a { color: #fff; text-decoration: none; }
.svc-band > * { position: relative; z-index: 1; }
.svc-band h1 { margin: 18px auto 0; max-width: 900px; font-size: 40px; line-height: 1.35; font-weight: 700; color: #fff; }
.svc-band-sub { margin: 12px auto 0; max-width: 640px; font-size: 19px; line-height: 1.8; color: #eef4fb; }
.svc-band-ctas { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 24px; }
.svc-band .svc-band-ghost { background: transparent; color: #fff; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.75); }
.svc-band .svc-band-ghost:hover { background: #fff; color: #0A1F44; }
.svc-band-trust { display: flex; gap: 10px 26px; justify-content: center; flex-wrap: wrap; margin: 16px 0 0; padding: 0;
  list-style: none; font-size: 14px; color: #e2ecf6; }
.svc-band-trust li::before { content: "✓"; margin-left: 6px; color: #1DD3F8; font-weight: 800; }
@media (max-width: 991px) { .svc-band { padding-top: calc(28px + 76px); padding-bottom: 52px; } }
@media (max-width: 720px) { .svc-band h1 { font-size: 30px; } .svc-band-sub { font-size: 17px; } .svc-band-ctas .eds-btn { width: 100%; } }

`;
