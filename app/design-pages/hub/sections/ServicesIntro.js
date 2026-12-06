import React from "react";
import Rich from "../../seo/rich";
import { services } from "../data";

// S3 intro (short, not a full screen): title, lead, the "included" line (owner 2026-12-06: one currency, no switch), and an index of the 4 services (links to their screens).
export default function ServicesIntro() {
  return (
    <section id="services" className="hub-sec band hub-svc-intro pat pat-dots">
      <div className="hub-wrap">
        <div className="hub-svc-head">
          <div className="hub-head">
            <span className="eds-eyebrow">{services.eyebrow}</span>
            <h2 className="eds-h2"><Rich text={services.title} /></h2>
          </div>
          <div>
            <p className="hub-lead">{services.lead}</p>
            <div className="hub-cur-row">
              <span className="hub-incl">{services.included}</span>
            </div>
          </div>
        </div>
        <ol className="hub-index">
          {services.items.map((s, i) => (
            <li key={s.id}><a href={"#svc-" + s.id}><b>{String(i + 1).padStart(2, "0")}</b>{s.name}</a></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
