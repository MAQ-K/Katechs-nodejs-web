import React from "react";
import Rich from "../../seo/rich";
import Buy from "./Buy";
import { services } from "../data";

// S3.4 Salla store. Idea: "start selling in the shortest time". A phone with the store, and a "ready to sell"
// checklist that ticks itself one by one in view. The biggest price of the four. The services note closes S3.
export default function SvcSalla({ s }) {
  return (
    <section id={"svc-" + s.id} className="hub-sec band hub-screen hub-svc hub-salla">
      <div className="hub-wrap">
        <div className="hub-split">
          <div className="hub-phone-wrap">
            <div className="hub-phone" role="img" aria-label={s.image}>
              <i className="bar" /><i className="banner" /><div className="grid"><i /><i /><i /><i /></div><i className="buy" />
            </div>
          </div>
          <div>
            <span className="hub-no" aria-hidden="true">04</span>
            <span className="eds-eyebrow">{s.name}</span>
            <h2 className="hub-svc-h">{s.title}</h2>
            <p className="hub-lead">{s.text}</p>
            <ul className="hub-checklist">{s.ticks.map((t) => <li key={t}><i aria-hidden="true">✓</i>{t}</li>)}</ul>
            <Buy s={s} big />
          </div>
        </div>
        <p className="hub-note"><Rich text={services.note} /></p>
      </div>
    </section>
  );
}
