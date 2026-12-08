import React from "react";
import Head from "next/head";
import Navbar from "../../components/Layouts/Navbar";
import Footer from "../../components/Layouts/Footer";
import { EDS_CSS } from "../system";
import { HUB_CSS } from "../hub/styles";
import { PATTERN_CSS } from "../patterns";
import { CW_CSS } from "../custom-website/styles";
import { OS_CSS } from "./styles";
import source from "../../data/content-new/web-design-online-store"; // title, meta and JSON-LD only
import { hero, process, work, why, faq, quote } from "./data";
import Hero from "../custom-website/sections/Hero";
import Paths from "./sections/Paths";
import Journey from "./sections/Journey";
import Plans from "./sections/Plans";
import Standards from "./sections/Standards";
import Process from "../custom-website/sections/Process";
import Work from "../hub/sections/Work";
import Why from "../custom-website/sections/Why";
import Faq from "../custom-website/sections/Faq";
import Quote from "../custom-website/sections/Quote";
import { useReveal, useReadProgress } from "../seo/useReveal";
import { ServiceSubNav, useHeroGlide, SERVICE_TOP_CSS } from "../service-top";

// Custom online store page design (app/design-pages/online-store). Owner, 2026-12-06: wireframe
// new-design-system/wireframes/online-store/02-proposal.html with S2 changed (no table) — "edit this and continue".
// The page's idea: "the order's journey". Content = katechs-online-store.html word for word (./data.js). Shared
// sections come from the custom page, fed with this page's data. View: /lab/pages/online-store/. Rounds: ./NOTES.md.
const REVEAL =
  ".hub-head, .os-path-list > li, .os-journey, .cw-plan, .os-checkout, .os-tiles > li, .cw-tl, " +
  ".hub-ring, .hub-rating, .eds-faq-row, .cw-quote-tile";

export default function OnlineStoreDesign() {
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
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + HUB_CSS + SERVICE_TOP_CSS + PATTERN_CSS + CW_CSS + OS_CSS }} />
      <div className="hub-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className="eds hub cw os pat-bold" dir="rtl">
        <Hero data={hero} />
        <ServiceSubNav sections="main.cw > section" eyebrow=".eds-eyebrow" />
        <Paths />
        <Journey />
        <Plans />
        <Standards />
        <Process data={process} pattern="" />
        <Work data={work} />
        <Why data={why} />
        <Faq data={faq} />
        <Quote data={quote} service="online-store" />
      </main>
      <Footer />
    </>
  );
}
