import React from "react";
import { useSimple, SIMPLE_KIT_CSS } from "../simple";
import Head from "next/head";
import Navbar from "../../components/Layouts/Navbar";
import Footer from "../../components/Layouts/Footer";
import { EDS_CSS } from "../system";
import { HUB_CSS } from "../hub/styles";
import { PATTERN_CSS } from "../patterns";
import { CW_CSS } from "../custom-website/styles";
import { WP_CSS } from "./styles";
import source from "../../data/content-new/web-design-wordpress"; // title, meta and JSON-LD only
import { hero, packages, process, work, why, faq, quote } from "./data";
import Hero from "../custom-website/sections/Hero";
import Reasons from "./sections/Reasons";
import Types from "./sections/Types";
import Packages from "../custom-website/sections/Packages";
import Standards from "./sections/Standards";
import Process from "../custom-website/sections/Process";
import Work from "../hub/sections/Work";
import Why from "../custom-website/sections/Why";
import Faq from "../custom-website/sections/Faq";
import Quote from "../custom-website/sections/Quote";
import { useReveal, useReadProgress } from "../seo/useReveal";
import { ServiceSubNav, useHeroGlide, SERVICE_TOP_CSS } from "../service-top";

// WordPress page design (app/design-pages/wordpress). Owner, 2026-12-06: picked the wireframe
// new-design-system/wireframes/wordpress/02-proposal.html ("this"). The page's idea: "you manage it yourself".
// Content = katechs-wordpress.html word for word (./data.js). Shared sections come from the custom page, fed with
// this page's data. View: /lab/pages/wordpress/. Rounds are logged in ./NOTES.md.
const REVEAL =
  ".hub-head, .hub-rows > li, .wp-admin, .wp-cols > li, .cw-plan, .wp-plugins, .cw-list2 > li, .cw-tl, " +
  ".hub-ring, .hub-rating, .eds-faq-row, .cw-quote-tile";

export default function WordpressDesign() {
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
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + HUB_CSS + SERVICE_TOP_CSS + PATTERN_CSS + CW_CSS + WP_CSS + (simple ? SIMPLE_KIT_CSS : "") }} />
      <div className="hub-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className={"eds hub cw wp pat-bold" + (simple ? " svc-simple" : "")} dir="rtl">
        <Hero data={hero} />
        <ServiceSubNav sections="main.cw > section" eyebrow=".eds-eyebrow" />
        <Reasons />
        <Types />
        <Packages data={packages} band={false} />
        {!simple && <Standards />}
        <Process data={process} />
        <Work data={work} />
        <Why data={why} />
        <Faq data={simple ? { ...faq, items: [0, 1, 3, 6, 7].map((i) => faq.items[i]) } : faq} />
        {!simple && <Quote data={quote} service="wordpress" />}
      </main>
      <Footer />
    </>
  );
}
