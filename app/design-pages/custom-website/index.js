import React from "react";
import { useSimple, SIMPLE_KIT_CSS } from "../simple";
import Head from "next/head";
import Navbar from "../../components/Layouts/Navbar";
import Footer from "../../components/Layouts/Footer";
import { EDS_CSS } from "../system";
import { HUB_CSS } from "../hub/styles";
import { PATTERN_CSS } from "../patterns";
import { CW_CSS } from "./styles";
import source from "../../data/content-new/web-design-custom-website"; // title, meta and JSON-LD only
import { work } from "./data";
import Hero from "./sections/Hero";
import Compare from "./sections/Compare";
import Types from "./sections/Types";
import System from "./sections/System";
import Packages from "./sections/Packages";
import Standards from "./sections/Standards";
import Process from "./sections/Process";
import Work from "../hub/sections/Work";
import Why from "./sections/Why";
import Faq from "./sections/Faq";
import Quote from "./sections/Quote";
import { useReveal, useReadProgress } from "../seo/useReveal";
import { ServiceSubNav, useHeroGlide, SERVICE_TOP_CSS } from "../service-top";

// Custom website page design (app/design-pages/custom-website). Owner, 2026-12-06: approved the wireframe
// new-design-system/wireframes/custom-website/02-proposal.html (round 2: drawn visuals + patterns) — "good".
// Content = katechs-custom-website_1.html word for word (./data.js), same section order + headings.
// View: /lab/pages/custom-website/. Rounds are logged in ./NOTES.md.
const REVEAL =
  ".hub-head, .cw-vs, .cw-type-list > li, .cw-sys, .cw-slots, .cw-plan, .cw-wide, .cw-phone, .cw-list2 > li, .cw-tl, " +
  ".hub-ring, .hub-rating, .eds-faq-row, .cw-quote-tile";

export default function CustomWebsiteDesign() {
  const simple = useSimple(); // simpler design (../simple.js); ?s=0 = without
  useReveal("main.cw", REVEAL);
  useHeroGlide("main.cw"); // every "#quote" / "#packages" link glides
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
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + HUB_CSS + SERVICE_TOP_CSS + PATTERN_CSS + CW_CSS + (simple ? SIMPLE_KIT_CSS : "") }} />
      <div className="hub-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className={"eds hub cw pat-bold" + (simple ? " svc-simple" : "")} dir="rtl">
        <Hero />
        <ServiceSubNav sections="main.cw > section" eyebrow=".eds-eyebrow" />
        <Compare />
        <Types />
        <System />
        <Packages />
        <Standards />
        <Process />
        <Work data={work} />
        <Why />
        <Faq />
        <Quote />
      </main>
      <Footer />
    </>
  );
}
