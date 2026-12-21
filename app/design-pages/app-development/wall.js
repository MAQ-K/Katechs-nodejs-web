// "Big message + app wall" (owner chose it, 2026-12-21, after idea-to-store / pick-your-app were rejected).
// The page's message (services title + lead, the hero's three promises, two buttons) beside a wall of our
// drawn app screens drifting in three columns. All text is existing page copy; no new words.
import React from "react";

const SCREENS = ["store", "food", "booking", "tracking", "courses", "chat"].map((s) => "/images/design/app-screens/" + s + ".svg");
const COLS = [[0, 3, 1, 4], [2, 5, 0, 3], [4, 1, 5, 2]];

export function Wall({ d, hero, cta }) {
  return (
    <section className="hub-sec wl-sec" data-subnav={d.eyebrow}>
      <div className="hub-wrap wl-grid">
        <div className="wl-copy">
          <span className="eds-eyebrow">{d.eyebrow}</span>
          <h2 className="wl-title">{d.title}</h2>
          <p className="hub-lead">{d.lead}</p>
          <div className="wl-ctas">
            <a className="eds-btn" href={cta.href}>{cta.label}</a>
            <a className="eds-btn eds-btn-ghost" href={hero.secondary.href} target="_blank" rel="noopener noreferrer">{hero.secondary.label}</a>
          </div>
          <ul className="wl-trust">{hero.trust.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className="wl-wall" aria-hidden="true">
          {COLS.map((col, c) => (
            <span key={c} className={"wl-col c" + c}>
              <span className="wl-track">
                {[...col, ...col].map((s, i) => <span key={i} className="wl-shot"><img src={SCREENS[s]} alt="" loading="lazy" /></span>)}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const NAVY = "#0A1F44";
export const WALL_CSS = `
.ad .wl-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 64px; align-items: center; }
.ad .wl-title { margin: 10px 0 0; font-size: 44px; line-height: 1.3; font-weight: 700; color: ${NAVY}; }
.ad .wl-copy .hub-lead { margin-top: 16px; max-width: 520px; }
.ad .wl-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
.ad .wl-trust { display: flex; flex-wrap: wrap; gap: 8px 24px; list-style: none; margin: 24px 0 0; padding: 0; font-size: 15px; color: rgba(10,31,68,.75); }
.ad .wl-trust li::before { content: "✓"; margin-left: 8px; color: #0b8fb0; font-weight: 700; }

.ad .wl-wall { position: relative; height: 600px; border-radius: 12px; background: ${NAVY}; overflow: hidden;
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; padding: 0 20px;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 12%, #000 88%, transparent);
          mask-image: linear-gradient(180deg, transparent, #000 12%, #000 88%, transparent); }
.ad .wl-col { position: relative; overflow: hidden; }
.ad .wl-col.c1 { margin-top: -90px; }
.ad .wl-track { display: flex; flex-direction: column; gap: 16px; animation: wlUp 38s linear infinite; }
.ad .wl-col.c1 .wl-track { animation-name: wlDown; animation-duration: 44s; }
.ad .wl-col.c2 .wl-track { animation-duration: 34s; }
.ad .wl-wall:hover .wl-track { animation-play-state: paused; }
@keyframes wlUp { from { transform: translateY(0); } to { transform: translateY(calc(-50% - 8px)); } }
@keyframes wlDown { from { transform: translateY(calc(-50% - 8px)); } to { transform: translateY(0); } }
.ad .wl-shot { display: block; aspect-ratio: 9 / 19; border-radius: 22px; padding: 5px; background: #16284a; box-shadow: 0 0 0 1px rgba(255,255,255,.1); }
.ad .wl-shot img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; border-radius: 17px; background: #fff; }

@media (max-width: 1199px) { .ad .wl-title { font-size: 36px; } }
@media (max-width: 991px) {
  .ad .wl-grid { grid-template-columns: 1fr; gap: 36px; }
  .ad .wl-wall { height: 420px; }
}
@media (max-width: 720px) {
  .ad .wl-title { font-size: 28px; }
  .ad .wl-ctas .eds-btn { flex: 1 1 100%; text-align: center; }
  .ad .wl-wall { height: 360px; gap: 10px; padding: 0 12px; }
  .ad .wl-shot { border-radius: 16px; padding: 4px; }
  .ad .wl-shot img { border-radius: 12px; }
}
@media (prefers-reduced-motion: reduce) { .ad .wl-track { animation: none; } }
`;
