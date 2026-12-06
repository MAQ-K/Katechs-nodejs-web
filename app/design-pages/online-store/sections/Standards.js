import React from "react";
import Rich from "../../seo/rich";
import { standards } from "../data";

// S5 our standards — the page's NAVY section (light dashed grid). The lead: every extra checkout step is a lost order,
// so the side shows a drawn phone checkout: 2 steps, 3 short fields, one pay button that fills in view (the order is
// placed). The 6 standards as tiles with a light border (owner's choice on the custom page).
export default function Standards() {
  const s = standards;
  return (
    <section className="hub-sec hub-screen os-standards pat pat-navy pat-dashed">
      <div className="hub-wrap hub-split top">
        <div className="hub-sticky">
          <div className="hub-head">
            <span className="eds-eyebrow">{s.eyebrow}</span>
            <h2 className="eds-h2"><Rich text={s.title} /></h2>
            <p className="hub-lead">{s.lead}</p>
          </div>
          <span className="cw-sk os-checkout" aria-hidden="true">
            <span className="steps"><i className="on" /><i /></span>
            <i className="t" />
            <i className="f" /><i className="f" /><i className="f" />
            <span className="pay"><b /></span>
          </span>
        </div>
        <ul className="cw-list2 os-tiles">
          {s.items.map((it) => <li key={it.title}><h3 className="eds-h3">{it.title}</h3><p className="eds-p">{it.text}</p></li>)}
        </ul>
      </div>
    </section>
  );
}
