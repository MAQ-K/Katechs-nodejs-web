import React from "react";
import Buy from "./Buy";

// S3.1 Custom website. Idea: "built from scratch, not a template". The 3 ticks are a build line 1→2→3; the
// device beside it is drawn as a wireframe that fills in as the section comes into view (hub-in).
export default function SvcCustom({ s }) {
  return (
    <section id={"svc-" + s.id} className="hub-sec hub-screen hub-svc hub-custom pat pat-grid">
      <div className="hub-wrap hub-split">
        <div>
          <span className="hub-no" aria-hidden="true">01</span>
          <span className="eds-eyebrow">{s.name}</span>
          <h2 className="hub-svc-h">{s.title}</h2>
          <p className="hub-lead">{s.text}</p>
          <ol className="hub-build">{s.ticks.map((t) => <li key={t}>{t}</li>)}</ol>
          <Buy s={s} />
        </div>
        <div className="hub-device" role="img" aria-label={s.image}>
          <div className="hub-laptop">
            <div className="hub-screenbox">
              <i className="nav" /><i className="heroblk" /><i className="l1" /><i className="l2" />
              <i className="c1" /><i className="c2" /><i className="c3" />
            </div>
          </div>
          <div className="hub-phone-sm"><i className="heroblk" /><i className="l1" /><i className="c1" /></div>
        </div>
      </div>
    </section>
  );
}
