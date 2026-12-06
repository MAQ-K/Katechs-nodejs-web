import React from "react";
import Rich from "../../seo/rich";
import { compare } from "../data";
import { Sketch, Templates } from "./Draw";

// S2 "versus": criteria | our column raised as one white tile (with a page of its own drawn on top) |
// WordPress flat and quieter (three look-alike template pages). On phones: one card per option.
export default function Compare() {
  const c = compare;
  return (
    <section className="hub-sec hub-screen cw-compare pat pat-dots">
      <div className="hub-wrap">
        <div className="hub-head center">
          <span className="eds-eyebrow">{c.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={c.title} /></h2>
          <p className="hub-lead">{c.lead}</p>
        </div>
        <div className="cw-vs" role="table" aria-label={c.eyebrow}>
          <div className="cw-col labels" role="rowgroup">
            {c.labels.map((l, i) => <div key={l} role={i ? "rowheader" : "columnheader"}>{l}</div>)}
          </div>
          <div className="cw-col ours eds-tile" role="rowgroup">
            {c.ours.map((t, i) => (
              <div key={t} role={i ? "cell" : "columnheader"} data-label={c.labels[i]}>
                {i === 0 && <Sketch kind="ours" className="cw-thumb" />}{t}
              </div>
            ))}
          </div>
          <div className="cw-col theirs" role="rowgroup">
            {c.theirs.map((t, i) => (
              <div key={t} role={i ? "cell" : "columnheader"} data-label={c.labels[i]}>
                {i === 0 && <Templates />}{t}
              </div>
            ))}
          </div>
        </div>
        <p className="cw-note"><Rich text={c.note} /></p>
      </div>
    </section>
  );
}
