import React from "react";
import Rich from "../../seo/rich";
import { packages } from "../data";
import { Sketch } from "../../custom-website/sections/Draw";

// S4 packages: one currency (ج.م). 2 plans side by side, neither raised (the source names no favourite). Each draws
// its size: the basic store = one store front with a product grid; the advanced = a store linked to several branches
// and stores. The advanced plan has no price (as in the source). Pattern: plus marks.
// Also used by the Salla page (data prop; draw "ready" = one ready store, "grow" = store + campaign banner + loyalty card).
export default function Plans({ data = packages }) {
  const p = data;
  return (
    <section id="packages" className="hub-sec hub-screen cw-packages os-plans-sec pat pat-cross">
      <div className="hub-wrap">
        <div className="hub-head center">
          <span className="eds-eyebrow">{p.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={p.title} /></h2>
          <p className="hub-lead">{p.lead}</p>
        </div>
        <div className="cw-plans os-plans">
          {p.plans.map((pl) => (
            <article key={pl.name} className="eds-tile cw-plan">
              {pl.draw === "branches" ? (
                <span className="os-branches" aria-hidden="true"><Sketch kind="products" /><i /><i /><i /></span>
              ) : pl.draw === "grow" ? (
                <span className="os-grow" aria-hidden="true"><Sketch kind="products" /><i className="camp" /><i className="loyal" /></span>
              ) : pl.draw === "ready" ? (
                <span className="cw-size" aria-hidden="true"><Sketch kind="company" /></span>
              ) : (
                <span className="cw-size" aria-hidden="true"><Sketch kind="products" /></span>
              )}
              <h3 className="eds-h3">{pl.name}</h3>
              <p className="eds-small">{pl.desc}</p>
              {pl.price && <p className="cw-price"><strong>{pl.price}</strong> {p.currency}</p>}
              <ul className="eds-list cw-ticks">
                {pl.top.map((t) => <li key={t}><i className="eds-tick" aria-hidden="true">✓</i>{t}</li>)}
              </ul>
              {pl.more && (
                <details className="cw-more">
                  <summary>{p.all}</summary>
                  <ul className="eds-list cw-ticks">
                    {pl.more.map((t) => <li key={t}><i className="eds-tick" aria-hidden="true">✓</i>{t}</li>)}
                  </ul>
                </details>
              )}
              <a className={"eds-btn" + (pl.price ? "" : " eds-btn-ghost")} href={pl.cta.href}>{pl.cta.label}</a>
            </article>
          ))}
        </div>
        <p className="cw-note"><Rich text={p.note} /></p>
      </div>
    </section>
  );
}
