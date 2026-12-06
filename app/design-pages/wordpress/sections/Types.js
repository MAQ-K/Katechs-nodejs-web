import React from "react";
import Rich from "../../seo/rich";
import { types } from "../data";
import { Sketch } from "../../custom-website/sections/Draw";

// S3 what we build: 3 columns, no card boxes — a drawn page on top of each (company site / news site / WooCommerce
// store), then number, title, text and the example chip. Pattern: grid lines.
export default function Types() {
  return (
    <section className="hub-sec band hub-screen wp-types pat pat-grid">
      <div className="hub-wrap">
        <div className="hub-head center">
          <span className="eds-eyebrow">{types.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={types.title} /></h2>
          <p className="hub-lead">{types.lead}</p>
        </div>
        <ol className="wp-cols">
          {types.items.map((t, i) => (
            <li key={t.title}>
              <Sketch kind={t.draw} className="wp-col-draw" />
              <span className="cw-no">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="eds-h3">{t.title}</h3>
              <p className="eds-p">{t.text}</p>
              <span className="cw-chip">{t.ex}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
