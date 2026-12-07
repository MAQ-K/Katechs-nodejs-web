import React from "react";
import Rich from "../../seo/rich";
import { reasons } from "../data";

// S2 why Salla: the 4 reasons as numbered rows beside a drawn merchant app on a phone (reason 4, "تطبيق للتاجر"):
// today's sales on top, the orders list under it. In view a new order drops in at the top. Pattern: dot block.
// Reduced motion: the new order is simply there.
export default function Reasons() {
  const r = reasons;
  return (
    <section className="hub-sec hub-screen sl-reasons pat pat-dots">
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
          <span className="cw-sk sl-phone" aria-hidden="true">
            <i className="t" />
            <span className="sales"><i className="s" /><span className="bars">{[40, 62, 48, 80, 66, 92, 74].map((h, k) => <b key={k} style={{ height: h + "%" }} />)}</span></span>
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className={"o" + (k === 0 ? " new" : "")}><i className="av" /><span><i className="s" /><i className="xs" /></span><i className="tag" /></span>
            ))}
          </span>
        </div>
        <p className="cw-note"><Rich text={r.note} /></p>
      </div>
    </section>
  );
}
