import React from "react";
import Rich from "../../seo/rich";
import { packages } from "../data";
import { Size, Panel } from "./Draw";

// S5 packages: one currency (ج.م). 3 fixed-price plans side by side, Plus raised with the badge; each draws its
// size (one page / a stack / a stack with products). The 4th plan (price on request) = a wide strip with a panel.
export default function Packages({ data = packages, band = true, pattern = "pat pat-cross" }) {
  const p = data;
  return (
    <section id="packages" className={"hub-sec cw-packages " + pattern + (band ? " band" : "")}>
      <div className="hub-wrap">
        <div className="hub-head center">
          <span className="eds-eyebrow">{p.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={p.title} /></h2>
          <p className="hub-lead">{p.lead}</p>
        </div>
        <div className="cw-plans">
          {p.plans.map((pl) => (
            <article key={pl.name} className={"eds-tile cw-plan" + (pl.best ? " best" : "")}>
              {pl.best && <span className="cw-badge">{p.badge}</span>}
              <Size size={pl.size} />
              <h3 className="eds-h3">{pl.name}</h3>
              <p className="eds-small">{pl.desc}</p>
              <p className="cw-price"><strong>{pl.price}</strong> {p.currency}</p>
              <ul className="eds-list cw-ticks">
                {pl.top.map((t) => <li key={t}><i className="eds-tick" aria-hidden="true">✓</i>{t}</li>)}
              </ul>
              <details className="cw-more">
                <summary>{p.all}</summary>
                <ul className="eds-list cw-ticks">
                  {pl.more.map((t) => <li key={t}><i className="eds-tick" aria-hidden="true">✓</i>{t}</li>)}
                </ul>
              </details>
              <a className={"eds-btn" + (pl.best ? "" : " eds-btn-ghost")} href={pl.cta.href}>{pl.cta.label}</a>
            </article>
          ))}
        </div>
        {p.panel && (<div className="eds-tile cw-wide">
          <Panel />
          <div><h3 className="eds-h3">{p.panel.name}</h3><p className="eds-small">{p.panel.desc}</p></div>
          <ul className="eds-list cw-ticks two">
            {p.panel.ticks.map((t) => <li key={t}><i className="eds-tick" aria-hidden="true">✓</i>{t}</li>)}
          </ul>
          <a className="eds-btn" href={p.panel.cta.href}>{p.panel.cta.label}</a>
        </div>)}
        <p className="cw-note"><Rich text={p.note} /></p>
      </div>
    </section>
  );
}
