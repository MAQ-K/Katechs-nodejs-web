import React from "react";
import { useSimple, SIMPLE_KIT_CSS } from "../simple";
import Head from "next/head";
import { useRouter } from "next/router";
import Navbar from "../../components/Layouts/Navbar";
import Footer from "../../components/Layouts/Footer";
import { EDS_CSS } from "../system";
import { HUB_CSS } from "./styles";
import { PATTERN_CSS } from "../patterns";
import source from "../../data/content-new/web-design-hub"; // title, meta and JSON-LD only, from the team's page
import { services } from "./data";
import Hero from "./sections/Hero";
import Work from "./sections/Work";
import ServicesIntro from "./sections/ServicesIntro";
import SvcCustom from "./sections/SvcCustom";
import SvcWordpress from "./sections/SvcWordpress";
import SvcStore from "./sections/SvcStore";
import SvcSalla from "./sections/SvcSalla";
import Why from "./sections/Why";
import Audit from "./sections/Audit";
import Faq from "./sections/Faq";
import Cta from "./sections/Cta";
import { useReveal, useReadProgress } from "../seo/useReveal";
import { ServiceSubNav, useHeroGlide, SERVICE_TOP_CSS } from "../service-top";

// Web services hub design (app/design-pages/hub). Owner, 2026-12-06: liked the wireframe
// (new-design-system/wireframes/hub/02-proposal.html, services round 2), "do it as a full design", and
// "add the services to the navbar" = one sub-nav pill per service (each service section's eyebrow).
// Content = hub v2, word for word (./data.js). Same section order + headings as the source.
// View: /lab/pages/hub/. Rounds are logged in ./NOTES.md.
const REVEAL =
  ".hub-head, .hub-index li, .hub-ring, .hub-build li, .hub-device, .hub-panel, .hub-callouts li, .hub-shop, .hub-journey, " +
  ".hub-phone, .hub-checklist li, .hub-rows > li, .hub-rating, .hub-logos, .hub-office, .hub-checks li, .hub-sheet, .eds-faq-row, .hub-cta";

const [Custom, Wp, Store, Salla] = [SvcCustom, SvcWordpress, SvcStore, SvcSalla];

export default function HubDesign() {
  const simple = useSimple(); // simpler design (../simple.js); ?s=0 = without
  useReveal("main.hub", REVEAL);
  useHeroGlide("main.hub"); // every in-page link (hero, index 01–04, "احجز استشارة مجانية") glides
  const read = useReadProgress();
  const pat = useRouter().query.pat === "0" ? " pat-off" : ""; // ?pat=0 = compare without the patterns (../patterns.js)
  const [s1, s2, s3, s4] = services.items;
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
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + HUB_CSS + SERVICE_TOP_CSS + PATTERN_CSS + (simple ? SIMPLE_KIT_CSS : "") }} />
      <div className="hub-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className={"eds hub" + pat + (simple ? " svc-simple" : "")} dir="rtl">
        <Hero />
        <ServiceSubNav sections="main.hub > section" eyebrow=".eds-eyebrow" />
        <Work />
        <ServicesIntro />
        <Custom s={s1} />
        <Wp s={s2} />
        <Store s={s3} />
        <Salla s={s4} />
        <Why />
        <Audit />
        <Faq />
        {!simple && <Cta />}
      </main>
      <Footer />
    </>
  );
}
