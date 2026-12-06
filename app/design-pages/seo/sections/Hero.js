import React from "react";
import Rich from "../rich";
import { hero } from "../data";
import { ServiceTopBand } from "../../service-top";

// S1 hero = the shared service-page top (owner, 2026-12-06): the email page's photo hero, short, carrying the
// SEO hero text. The sticky sub-nav follows it (index.js).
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
