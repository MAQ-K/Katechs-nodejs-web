import React from "react";
import Rich from "../../seo/rich";
import { paths } from "../data";
import { Sketch } from "../../custom-website/sections/Draw";

// S2 before you choose — owner R2: not a table. Three ways to sell online, one row each: a drawing, the name, who it
// suits (the source's "يناسب" row, big), then the other 4 criteria as small label + value facts. Ours first, as a
// raised white tile; Salla and WordPress as quiet rows under it. Pattern: dot block.
export default function Paths() {
  const p = paths;
  return (
    <section className="hub-sec hub-screen os-paths pat pat-dots">
      <div className="hub-wrap">
        <div className="hub-head center">
          <span className="eds-eyebrow">{p.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={p.title} /></h2>
          <p className="hub-lead">{p.lead}</p>
        </div>
        <ul className="os-path-list">
          {p.options.map((o, i) => (
            <li key={o.name} className={i === 0 ? "eds-tile ours" : ""}>
              <Sketch kind={o.draw} className="os-path-draw" />
              <div>
                <h3 className="eds-h3">{o.name}</h3>
                <p className="os-fit"><small>{p.fitLabel}</small>{o.fit}</p>
              </div>
              <dl className="os-facts">
                {p.labels.map((l, k) => <div key={l}><dt>{l}</dt><dd>{o.facts[k]}</dd></div>)}
              </dl>
            </li>
          ))}
        </ul>
        <p className="cw-note"><Rich text={p.note} /></p>
      </div>
    </section>
  );
}
