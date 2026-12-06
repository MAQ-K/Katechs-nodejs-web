import React from "react";
import Rich from "../../seo/rich";
import { cta } from "../data";

// S7 closing CTA: the design system's white tile (not the dark slab).
export default function Cta() {
  return (
    <section className="hub-sec hub-cta-sec">
      <div className="hub-wrap">
        <div className="eds-tile hub-cta">
          <h2 className="eds-h2"><Rich text={cta.title} /></h2>
          <p className="hub-lead">{cta.text}</p>
          <div className="eds-actions">
            <a className="eds-btn" href={cta.primary.href}>{cta.primary.label}</a>
            <a className="eds-btn eds-btn-ghost" href={cta.secondary.href} target="_blank" rel="noopener noreferrer">{cta.secondary.label}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
