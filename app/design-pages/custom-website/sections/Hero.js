import React from "react";
import Rich from "../../seo/rich";
import { hero } from "../data";
import { ServiceTopBand } from "../../service-top";

// S1: the shared service-page top (photo band + 3-level breadcrumb). The sticky sub-nav follows (index.js).
export default function Hero({ data = hero }) {
  const h = data;
  return (
    <ServiceTopBand crumb={h.crumb}>
      <h1><Rich text={h.title} /></h1>
      <p className="svc-band-sub">{h.sub}</p>
      <div className="svc-band-ctas">
        <a className="eds-btn" href={h.primary.href}>{h.primary.label}</a>
        <a className="eds-btn svc-band-ghost" href={h.secondary.href} target="_blank" rel="noopener noreferrer">{h.secondary.label}</a>
      </div>
      <ul className="svc-band-trust">{h.trust.map((t) => <li key={t}>{t}</li>)}</ul>
    </ServiceTopBand>
  );
}
