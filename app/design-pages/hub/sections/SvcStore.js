import React from "react";
import Buy from "./Buy";

// S3.3 Custom online store. Idea (the content's own words): "from showing the product to the order arriving".
// A wide store screen, then the 3 ticks as stops on one path; the path draws itself in view; price at its end.
export default function SvcStore({ s }) {
  return (
    <section id={"svc-" + s.id} className="hub-sec hub-screen hub-svc hub-store pat pat-cross">
      <div className="hub-wrap">
        <div className="hub-split end">
          <div>
            <span className="hub-no" aria-hidden="true">03</span>
            <span className="eds-eyebrow">{s.name}</span>
            <h2 className="hub-svc-h">{s.title}</h2>
          </div>
          <p className="hub-lead">{s.text}</p>
        </div>
        <div className="hub-shop" role="img" aria-label={s.image}>
          <i /><i /><i /><i /><i className="cart" />
        </div>
        <ol className="hub-journey">
          {s.ticks.map((t, i) => <li key={t}><b>{i + 1}</b><span>{t}</span></li>)}
          <li className="end"><Buy s={s} /></li>
        </ol>
      </div>
    </section>
  );
}
