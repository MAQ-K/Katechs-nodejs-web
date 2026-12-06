import React from "react";
import Rich from "../../seo/rich";
import { standards } from "../data";

// S5 our standards — the page's NAVY section (light dashed grid). The lead blames heavy themes and too many plugins,
// so the side shows a drawn plugin list where only a few switches are on (they switch on in view; the rest stay
// off). The 6 standards as a 2-column text list, white on navy. No cards.
const SWITCHES = [true, false, true, false, false, true];

export default function Standards() {
  const s = standards;
  return (
    <section className="hub-sec hub-screen wp-standards pat pat-navy pat-dashed">
      <div className="hub-wrap hub-split top">
        <div className="hub-sticky">
          <div className="hub-head">
            <span className="eds-eyebrow">{s.eyebrow}</span>
            <h2 className="eds-h2"><Rich text={s.title} /></h2>
            <p className="hub-lead">{s.lead}</p>
          </div>
          <span className="wp-plugins" aria-hidden="true">
            {SWITCHES.map((on, i) => (
              <span key={i} style={{ "--d": i * 0.12 + "s" }}><i className={i % 2 ? "xs" : "s"} /><b className={on ? "sw on" : "sw"} /></span>
            ))}
          </span>
        </div>
        <ul className="cw-list2">
          {s.items.map((it) => <li key={it.title}><h3 className="eds-h3">{it.title}</h3><p className="eds-p">{it.text}</p></li>)}
        </ul>
      </div>
    </section>
  );
}
