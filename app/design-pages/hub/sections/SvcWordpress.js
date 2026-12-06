import React from "react";
import Buy from "./Buy";

// S3.2 WordPress. Idea: "you run it yourself". One wide control-panel screen in the middle; the 3 ticks are
// pinned to it as callouts. On phones the callouts become a list under the screen.
export default function SvcWordpress({ s }) {
  return (
    <section id={"svc-" + s.id} className="hub-sec band hub-screen hub-svc hub-wp">
      <div className="hub-wrap">
        <div className="hub-head center" style={{ maxWidth: 820 }}>
          <span className="eds-eyebrow">{s.name}</span>
          <div className="hub-no-row"><span className="hub-no" aria-hidden="true">02</span><h2 className="hub-svc-h">{s.title}</h2></div>
          <p className="hub-lead">{s.text}</p>
        </div>
        <div className="hub-stage">
          <div className="hub-panel" role="img" aria-label={s.image}>
            <div className="side"><i /><i /><i className="on" /><i /><i /></div>
            <div className="main"><i className="t" /><i className="l" /><i className="l s" /><div className="cards"><i /><i /><i /></div></div>
          </div>
          <ul className="hub-callouts">
            {s.ticks.map((t, i) => <li key={t} className={"c" + (i + 1)}>{t}</li>)}
          </ul>
        </div>
        <div className="hub-center-buy"><Buy s={s} /></div>
      </div>
    </section>
  );
}
