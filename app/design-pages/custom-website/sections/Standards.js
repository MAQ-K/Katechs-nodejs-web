import React from "react";
import Rich from "../../seo/rich";
import { standards } from "../data";
import { Sketch } from "./Draw";

// S6 our standards: title on the side + a drawn phone loading the site (mobile first + speed in one picture) |
// the 6 standards as a 2-column text list, no cards. Pattern: a small dot block in the corner.
export default function Standards() {
  return (
    <section className="hub-sec hub-screen cw-standards pat pat-dots">
      <div className="hub-wrap hub-split top">
        <div>
          <div className="hub-head">
            <span className="eds-eyebrow">{standards.eyebrow}</span>
            <h2 className="eds-h2"><Rich text={standards.title} /></h2>
            <p className="hub-lead">{standards.lead}</p>
          </div>
          <Sketch kind="phone" className="cw-phone" />
        </div>
        <ul className="cw-list2">
          {standards.items.map((s) => <li key={s.title}><h3 className="eds-h3">{s.title}</h3><p className="eds-p">{s.text}</p></li>)}
        </ul>
      </div>
    </section>
  );
}
