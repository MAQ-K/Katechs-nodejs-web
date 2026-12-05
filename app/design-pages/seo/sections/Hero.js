import React from "react";
import Rich from "../rich";
import { hero } from "../data";
import SearchRise from "./SearchRise";

// S1: text + visual. The visual slot is new (the content has none); Quill decides what it shows.
export default function Hero() {
  return (
    <section className="seo-hero seo-sec seo-screen">
      <div className="seo-wrap seo-split">
        <div>
          <nav className="eds-crumb" aria-label="مسار التنقل">
            <a href={hero.crumb[0].href}>{hero.crumb[0].label}</a>
            <span aria-hidden="true">‹</span>
            <b>{hero.crumb[1].label}</b>
          </nav>
          <h1 className="eds-hero"><Rich text={hero.title} /></h1>
          <p className="seo-hero-sub">{hero.sub}</p>
          <div className="eds-actions">
            <a className="eds-btn" href={hero.primary.href}>{hero.primary.label}</a>
            <a className="eds-btn eds-btn-ghost" href={hero.secondary.href} target="_blank" rel="noopener noreferrer">{hero.secondary.label}</a>
          </div>
          <ul className="seo-trust">
            {hero.trust.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        {/* new slot, not in the content: a drawn illustration until Quill decides on a real visual */}
        <div className="seo-hero-visual"><SearchRise /></div>
      </div>
    </section>
  );
}
