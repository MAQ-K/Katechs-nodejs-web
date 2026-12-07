import React from "react";
import Shell, { Hero } from "../company/kit";
import { SecHead, Rows, Steps } from "../svc-kit";
import { meta, hero, fields, steps, apply } from "./data";

// Jobs (design). View: /lab/pages/jobs/. Rounds: ./NOTES.md.
export default function JobsDesign() {
  return (
    <Shell {...meta} page="co-jobs">
      <Hero d={hero} />

      <section className="hub-sec hub-screen pat pat-dots">
        <div className="hub-wrap">
          <SecHead d={fields} center />
          <Rows items={fields.items} two />
        </div>
      </section>

      <Steps d={steps} pattern="pat pat-navy pat-dashed" />

      <section id="apply" className="hub-sec">
        <div className="hub-wrap">
          <SecHead d={apply} center />
          <div className="eds-tile co-frame">
            <iframe title={apply.frameTitle} src={apply.src} loading="lazy" />
          </div>
          <p className="cw-note"><a href={apply.src} target="_blank" rel="noopener noreferrer">{apply.fallback}</a></p>
        </div>
      </section>
    </Shell>
  );
}
