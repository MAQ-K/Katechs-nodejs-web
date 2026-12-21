import React from "react";
import { useSimple, SIMPLE_KIT_CSS } from "../simple";
import Head from "next/head";
import Navbar from "../../components/Layouts/Navbar";
import Footer from "../../components/Layouts/Footer";
import { EDS_CSS } from "../system";
import { HUB_CSS } from "../hub/styles";
import { PATTERN_CSS } from "../patterns";
import { CW_CSS } from "../custom-website/styles";
import { OS_CSS } from "../online-store/styles";
import { SL_CSS } from "./styles";
import source from "../../data/content-new/web-design-salla-store"; // title, meta and JSON-LD only
import { hero, packages, process, work, why, faq, quote } from "./data";
import Hero from "../custom-website/sections/Hero";
import Reasons from "./sections/Reasons";
import Offer from "./sections/Offer";
import Plans from "../online-store/sections/Plans";
import Process from "../custom-website/sections/Process";
import Work from "../hub/sections/Work";
import Why from "../custom-website/sections/Why";
import Faq from "../custom-website/sections/Faq";
import Quote from "../custom-website/sections/Quote";
import { useReveal, useReadProgress } from "../seo/useReveal";
import { ServiceSubNav, useHeroGlide, SERVICE_TOP_CSS } from "../service-top";

// Salla store page design (app/design-pages/salla-store). Owner, 2026-12-07: "confirmed" the wireframe
// new-design-system/wireframes/salla-store/02-proposal.html. The page's idea: "we hand it over ready".
// Content = katechs-salla-store.html word for word (./data.js). Shared sections come from the custom and online store
// pages, fed with this page's data. View: /lab/pages/salla-store/. Rounds are logged in ./NOTES.md.
const REVEAL =
  ".hub-head, .hub-rows > li, .sl-phone, .sl-items > li, .sl-store, .cw-plan, .cw-tl, " +
  ".hub-ring, .hub-rating, .eds-faq-row, .cw-quote-tile";

export default function SallaStoreDesign() {
  const simple = useSimple(); // simpler design (../simple.js); ?s=0 = without
  useReveal("main.cw", REVEAL);
  useHeroGlide("main.cw");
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
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + HUB_CSS + SERVICE_TOP_CSS + PATTERN_CSS + CW_CSS + OS_CSS + SL_CSS + (simple ? SIMPLE_KIT_CSS : "") }} />
      <div className="hub-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className={"eds hub cw sl pat-bold" + (simple ? " svc-simple" : "")} dir="rtl">
        <Hero data={hero} />
        <ServiceSubNav sections="main.cw > section" eyebrow=".eds-eyebrow" />
        <Reasons />
        <Offer />
        <Plans data={packages} />
        <Process data={process} pattern="sl-process pat pat-navy pat-dashed" />
        <Work data={work} />
        <Why data={why} />
        <Faq data={simple ? { ...faq, items: [0, 1, 2, 3, 5].map((i) => faq.items[i]) } : faq} />
        {!simple && <Quote data={quote} service="salla-store" />}
      </main>
      <Footer />
    </>
  );
}
