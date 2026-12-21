import React from "react";
import { useSimple, SIMPLE_KIT_CSS } from "../simple";
import Head from "next/head";
import Navbar from "../../components/Layouts/Navbar";
import Footer from "../../components/Layouts/Footer";
import { EDS_CSS } from "../system";
import { SEO_CSS } from "./styles";
import { SEO_RESP_CSS } from "./responsive";
import source from "../../data/content-new/seo-v2-quote"; // title, meta and JSON-LD only, from the team's page
import Hero from "./sections/Hero";
import Intro from "./sections/Intro";
import Problems from "./sections/Problems";
import Benefits from "./sections/Benefits";
import Services from "./sections/Services";
import Cases from "./sections/Cases";
import Process from "./sections/Process";
import Why from "./sections/Why";
import Measure from "./sections/Measure";
import Geo from "./sections/Geo";
import Faq from "./sections/Faq";
import Quote from "./sections/Quote";
import { useReveal, useReadProgress } from "./useReveal";
import { ServiceSubNav, useHeroGlide, SERVICE_TOP_CSS } from "../service-top";

// SEO page design (app/design-pages/seo). Owner, 2026-12-05: liked the layout wireframe
// (new-design-system/wireframes/seo/02-proposal.html), build it fully on the design system.
// Content = quote V2, word for word (./data.js). Same section order + headings as the source.
// View: /lab/pages/seo/. Rounds are logged in ./NOTES.md.
const REVEAL =
  ".seo-head, .seo-intro, .seo-rows > li, .seo-list2 > *, .seo-chart, .seo-svc, .seo-ba, .seo-cases > *, .seo-tl > li, " +
  ".eds-tile.seo-testi, .seo-report li, .seo-pts li, .seo-stack, .seo-bridge, .eds-faq-row, .seo-form-tile, .seo-urgency";

// shared service-page top (../service-top.js): the hero (Hero.js) is the email-style photo band, then the
// sticky sub-nav, then the intro (Intro.js, the old split hero) filling the screen under navbar + sub-nav.
const SEO_TOP_CSS = `
.seo .seo-hero { min-height: calc(100vh - var(--wsv-nav-h)); padding: 64px 0; }
.seo .svc-band h1 { color: #fff; }
@media (min-width: 992px) { .seo .seo-screen { min-height: calc(100vh - var(--wsv-nav-h)); } }
@media (max-width: 991px) { .seo .seo-hero { min-height: 0; padding: 48px 0; } }
`;

export default function SeoDesign() {
  const simple = useSimple(); // simpler design (../simple.js); ?s=0 = without
  useReveal("main.seo", REVEAL);
  useHeroGlide("main.seo .svc-band");
  useHeroGlide("main.seo .seo-hero"); // the intro's buttons too
  const read = useReadProgress();
  return (
    <>
      <Head>
        <title>{source.title}</title>
        {source.meta.map((m, i) => <meta key={i} {...m} />)}
        <meta name="robots" content="noindex, nofollow" />
        {source.jsonLd.map((j, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: j }} />
        ))}
      </Head>
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + SEO_CSS + SERVICE_TOP_CSS + SEO_TOP_CSS + SEO_RESP_CSS + (simple ? SIMPLE_KIT_CSS : "") }} />
      <div className="seo-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className={"eds seo" + (simple ? " svc-simple" : "")} dir="rtl">
        <Hero />
        <ServiceSubNav sections="main.seo > section" eyebrow=".eds-eyebrow" />
        <Intro />
        {!simple && <Problems />}
        {!simple && <Benefits />}
        <Services />
        {!simple && <Cases />}
        <Process />
        <Why />
        {!simple && <Measure />}
        <Geo />
        <Faq only={simple ? [3, 4, 5, 6, 7] : undefined} />
        {!simple && <Quote />}
      </main>
      <Footer />
    </>
  );
}
