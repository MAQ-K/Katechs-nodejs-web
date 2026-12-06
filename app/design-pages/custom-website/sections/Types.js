import React from "react";
import Rich from "../../seo/rich";
import { types } from "../data";
import { Sketch } from "./Draw";

// S3 what we design: title fixed on the side | 3 numbered rows, each with its example chip and its own drawn page
// (company site / landing page with a form / project gallery). Pattern: grid lines on the visual side.
export default function Types() {
  return (
    <section className="hub-sec band hub-screen cw-types pat pat-grid">
      <div className="hub-wrap hub-split top">
        <div className="hub-head hub-sticky">
          <span className="eds-eyebrow">{types.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={types.title} /></h2>
          <p className="hub-lead">{types.lead}</p>
        </div>
        <ol className="cw-type-list">
          {types.items.map((t, i) => (
            <li key={t.title}>
              <span className="cw-no">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="eds-h3">{t.title}</h3>
                <p className="eds-p">{t.text}</p>
                <span className="cw-chip">{t.ex}</span>
              </div>
              <Sketch kind={t.draw} className="cw-type-draw" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
