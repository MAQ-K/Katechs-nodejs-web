import React from "react";
import Rich from "../rich";
import { hero, intro } from "../data";
import SearchRise from "./SearchRise";

// S1b: the old SEO hero's look exactly (title + mustard mark, sub, 2 buttons, trust lines | SearchRise) with its
// own text (data.js `intro`, a Manager draft). Title is an h2: the page's H1 is in the photo band (Hero.js).
// data-subnav = its pill in the sub-nav (no visible eyebrow, so the look stays the same).
export default function Intro() {
  return (
    <section className="seo-hero seo-sec seo-screen" data-subnav={intro.nav}>
      <div className="seo-wrap seo-split">
        <div>
          <h2 className="eds-hero"><Rich text={intro.title} /></h2>
          <p className="seo-hero-sub">{intro.sub}</p>
          <div className="eds-actions">
            <a className="eds-btn" href={hero.primary.href}>{hero.primary.label}</a>
            <a className="eds-btn eds-btn-ghost" href={hero.secondary.href} target="_blank" rel="noopener noreferrer">{hero.secondary.label}</a>
          </div>
          <ul className="seo-trust">
            {intro.trust.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        {/* new slot, not in the content: a drawn illustration until Quill decides on a real visual */}
        <div className="seo-hero-visual"><SearchRise /></div>
      </div>
    </section>
  );
}
