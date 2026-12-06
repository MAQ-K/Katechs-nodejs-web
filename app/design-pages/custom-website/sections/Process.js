import React from "react";
import Rich from "../../seo/rich";
import { process } from "../data";
import { Sketch } from "./Draw";

// S7 how we work: 4 dots on one line that fills when it comes into view; under each dot a tiny drawing of what you
// get at that step (brief / wireframe / code / live site). Pattern: plus marks in one corner.
export default function Process({ data = process, pattern = "pat pat-cross" }) {
  const p = data;
  return (
    <section className={"hub-sec band hub-screen cw-process " + pattern}>
      <div className="hub-wrap">
        <div className="hub-head center">
          <span className="eds-eyebrow">{p.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={p.title} /></h2>
          <p className="hub-lead">{p.lead}</p>
        </div>
        <ol className="cw-tl">
          {p.steps.map((s, i) => (
            <li key={s.title} style={{ "--d": i * 0.35 + "s" }}>
              <span className="cw-dot">{i + 1}</span>
              <Sketch kind={s.draw} className="cw-step-draw" />
              <h3 className="eds-h3">{s.title}</h3>
              <p className="eds-p">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
