import React from "react";
import Rich from "../../seo/rich";
import { reasons } from "../data";

// S2 why WordPress — the page's idea, "you manage it yourself", shown: the 4 reasons as numbered rows beside a drawn
// Arabic control panel. When the panel comes into view a new page slides into the top of its list (reason 1
// happening). No cards. Pattern: dot block. Reduced motion: the new row is simply there.
export default function Reasons() {
  const r = reasons;
  return (
    <section className="hub-sec hub-screen wp-reasons pat pat-dots">
      <div className="hub-wrap">
        <div className="hub-split">
          <div>
            <div className="hub-head">
              <span className="eds-eyebrow">{r.eyebrow}</span>
              <h2 className="eds-h2"><Rich text={r.title} /></h2>
              <p className="hub-lead">{r.lead}</p>
            </div>
            <ol className="hub-rows">
              {r.items.map((w, i) => (
                <li key={w.title}><span className="hub-n">{i + 1}</span><h3 className="eds-h3">{w.title}</h3><p className="eds-p">{w.text}</p></li>
              ))}
            </ol>
          </div>
          <div className="wp-admin" aria-hidden="true">
            <span className="side"><i className="logo" /><i className="on" /><i /><i /><i /><i /></span>
            <span className="main">
              <span className="bar"><i className="t" /><i className="add" /></span>
              <span className="list">
                {[0, 1, 2, 3].map((k) => (
                  <span key={k} className={"item" + (k === 0 ? " new" : "")}><i className="thumb" /><span><i className="s" /><i className="xs" /></span><i className="pill" /></span>
                ))}
              </span>
            </span>
          </div>
        </div>
        <p className="cw-note"><Rich text={r.note} /></p>
      </div>
    </section>
  );
}
