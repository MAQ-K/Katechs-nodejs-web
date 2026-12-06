import React from "react";
import { system } from "../data";
import { Slots } from "./Draw";

// S4 custom system: the page's one NAVY section (patterns.js pat-navy + light dashed grid). One white tile split
// by a line: offer + ticks + a drawn booking calendar | price "depends on requirements" + button.
export default function System() {
  const s = system;
  return (
    <section className="hub-sec hub-screen cw-system pat pat-navy pat-dashed">
      <div className="hub-wrap">
        <div className="eds-tile cw-sys">
          <div className="cw-sys-main">
            <span className="eds-eyebrow">{s.eyebrow}</span>
            <h2 className="eds-h2">{s.title}</h2>
            <p className="eds-p">{s.text}</p>
            <ul className="eds-list cw-ticks">
              {s.ticks.map((t) => <li key={t}><i className="eds-tick" aria-hidden="true">✓</i>{t}</li>)}
            </ul>
            <Slots />
          </div>
          <div className="cw-sys-side">
            <span className="eds-small">{s.priceLabel}</span>
            <strong>{s.price}</strong>
            <p className="eds-p">{s.priceNote}</p>
            <a className="eds-btn" href={s.cta.href}>{s.cta.label}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
