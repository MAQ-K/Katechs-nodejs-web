import React from "react";
import Rich from "../../seo/rich";
import { why } from "../data";

// S4 Why Katechs: title + the 4 questions as numbered rows | one white rating tile.
// Logos as a plain row (no boxes), the office line under a divider. One screen.
export default function Why() {
  const r = why.rating;
  return (
    <section className="hub-sec hub-screen hub-why pat pat-squares">
      <div className="hub-wrap">
        <div className="hub-split">
          <div>
            <div className="hub-head">
              <span className="eds-eyebrow">{why.eyebrow}</span>
              <h2 className="eds-h2"><Rich text={why.title} /></h2>
              <p className="hub-lead">{why.lead}</p>
            </div>
            <ol className="hub-rows">
              {why.items.map((w, i) => (
                <li key={w.title}><span className="hub-n">{i + 1}</span><h3 className="eds-h3">{w.title}</h3><p className="eds-p">{w.text}</p></li>
              ))}
            </ol>
          </div>
          <div className="eds-tile hub-rating">
            <span className="eds-eyebrow">{r.label}</span>
            <strong>{r.value}</strong>
            <p className="eds-p">{r.count}</p>
            <a className="eds-btn" href={r.cta.href}>{r.cta.label}</a>
          </div>
        </div>
        <p className="hub-logos-t">{why.logosTitle}</p>
        <ul className="hub-logos">{why.logos.map((l, i) => <li key={i}>{l}</li>)}</ul>
        <div className="hub-office">
          <p className="eds-p">{why.office}</p>
          <a className="eds-btn eds-btn-ghost" href={why.officeCta.href}>{why.officeCta.label}</a>
        </div>
      </div>
    </section>
  );
}
