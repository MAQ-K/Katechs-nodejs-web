import React from "react";
import Rich from "../../seo/rich";
import { hero } from "../data";
import { ServiceTopBand } from "../../service-top";

// S1: the shared service-page top (photo band), same as the email and SEO pages. The sticky sub-nav follows (index.js).
export default function Hero() {
  return (
    <ServiceTopBand crumb={hero.crumb}>
      <h1><Rich text={hero.title} /></h1>
      <p className="svc-band-sub">{hero.sub}</p>
      <div className="svc-band-ctas">
        <a className="eds-btn" href={hero.primary.href}>{hero.primary.label}</a>
        <a className="eds-btn svc-band-ghost" href={hero.secondary.href} target="_blank" rel="noopener noreferrer">{hero.secondary.label}</a>
      </div>
      <ul className="svc-band-trust">
        {hero.trust.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </ServiceTopBand>
  );
}
