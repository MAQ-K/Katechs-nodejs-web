import React from "react";
import Head from "next/head";
import Navbar from "../../components/Layouts/Navbar";
import Footer from "../../components/Layouts/Footer";
import { EDS_CSS } from "../system";
import { SEO_CSS } from "./styles";
import source from "../../data/content-new/seo-v2-quote"; // title, meta and JSON-LD only, from the team's page
import Hero from "./sections/Hero";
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

// SEO page design (app/design-pages/seo). Owner, 2026-12-05: liked the layout wireframe
// (new-design-system/wireframes/seo/02-proposal.html), build it fully on the design system.
// Content = quote V2, word for word (./data.js). Same section order + headings as the source.
// View: /lab/pages/seo/. Rounds are logged in ./NOTES.md.
const REVEAL =
  ".seo-head, .seo-intro, .seo-rows > li, .seo-list2 > *, .seo-chart, .seo-svc, .seo-ba, .seo-cases > *, .seo-tl > li, " +
  ".eds-tile.seo-testi, .seo-report li, .seo-pts li, .seo-stack, .seo-bridge, .eds-faq-row, .seo-form-tile, .seo-urgency";

export default function SeoDesign() {
  useReveal("main.seo", REVEAL);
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
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + SEO_CSS }} />
      <div className="seo-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className="eds seo" dir="rtl">
        <Hero />
        <Problems />
        <Benefits />
        <Services />
        <Cases />
        <Process />
        <Why />
        <Measure />
        <Geo />
        <Faq />
        <Quote />
      </main>
      <Footer />
    </>
  );
}
