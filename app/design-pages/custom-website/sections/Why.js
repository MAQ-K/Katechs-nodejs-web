import React from "react";
import Rich from "../../seo/rich";
import { why } from "../data";

// S9 why Katechs: text | the white rating tile (same as the hub). Pattern: nested squares cut by the corner.
export default function Why({ data = why }) {
  const w = data;
  const r = w.rating;
  return (
    <section className="hub-sec band hub-screen cw-why pat pat-squares">
      <div className="hub-wrap hub-split">
        <div className="hub-head">
          <span className="eds-eyebrow">{w.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={w.title} /></h2>
          {w.text.map((t) => <p key={t} className="hub-lead">{t}</p>)}
          {w.points && (
            <ol className="hub-rows kit-rows">
              {w.points.map((p, i) => (
                <li key={p.title}><span className="hub-n">{i + 1}</span><h3 className="eds-h3">{p.title}</h3><p className="eds-p">{p.text}</p></li>
              ))}
            </ol>
          )}
        </div>
        <div className="eds-tile hub-rating">
          <span className="eds-eyebrow">{r.label}</span>
          <strong>{r.value}</strong>
          <p className="eds-p">{r.count}</p>
          <a className="eds-btn" href={r.cta.href}>{r.cta.label}</a>
        </div>
      </div>
    </section>
  );
}
