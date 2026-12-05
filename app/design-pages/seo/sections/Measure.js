import React from "react";
import Rich from "../rich";
import { measure } from "../data";

// S8: what we measure, laid out as one report sheet (6 rows).
export default function Measure() {
  return (
    <section className="seo-sec seo-screen band">
      <div className="seo-wrap seo-split top seo-cols-m">
        <div className="seo-head seo-sticky">
          <span className="eds-eyebrow">{measure.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={measure.title} /></h2>
          <p className="seo-lead">{measure.lead}</p>
        </div>
        <ul className="eds-tile seo-report">
          {measure.items.map((m) => (
            <li key={m.title}>
              <b>{m.title}</b>
              <span className="eds-p">{m.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
