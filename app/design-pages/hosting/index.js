import React from "react";
import { useSimple, SIMPLE_KIT_CSS } from "../simple";
import Navbar from "../../components/Layouts/Navbar";
import Footer from "../../components/Layouts/Footer";
import { EDS_CSS } from "../system";
import { HUB_CSS } from "../hub/styles";
import { PATTERN_CSS } from "../patterns";
import { CW_CSS } from "../custom-website/styles";
import { KIT_CSS } from "../svc-kit/styles";
import { HS_CSS } from "./styles";
import head from "./head";
import { hero, domain, whyHosting, features, packages, transfer, choose, why, faq, quote } from "./data";
import Hero from "../custom-website/sections/Hero";
import Why from "../custom-website/sections/Why";
import Faq from "../custom-website/sections/Faq";
import Quote from "../custom-website/sections/Quote";
import { PageHead, RowsSection, Plans3, Steps } from "../svc-kit";
import { SlowBrowser, Server, Accounts, Move, Checklist } from "../svc-kit/Draw";
import { Size } from "../custom-website/sections/Draw";
import Domain from "./sections/Domain";
import Features from "./sections/Features";
import { useReveal, useReadProgress } from "../seo/useReveal";
import { ServiceSubNav, useHeroGlide, SERVICE_TOP_CSS } from "../service-top";

// Hosting page design (app/design-pages/hosting), 2026-12-07. Content = content/Hosting-Services/katechs-hosting.html
// (./data.js, generated). Wireframe new-design-system/wireframes/hosting/02-proposal.html. Page idea: "your site
// never goes down". Navy section = the free transfer (Move). View: /lab/pages/hosting/. Rounds: ./NOTES.md.
const REVEAL =
  ".hub-head, .hub-rows > li, .hs-search, .hs-fgrid > li, .kit-browser, .kit-check, .kit-move, .cw-plan, .cw-tl, " +
  ".hub-rating, .eds-faq-row, .cw-quote-tile";

const DRAWS = { site: <Size size="one" />, accounts: <Accounts />, server: <Server /> };

export default function HostingDesign() {
  const simple = useSimple(); // simpler design (../simple.js); ?s=0 = without
  useReveal("main.cw", REVEAL);
  useHeroGlide("main.cw");
  const read = useReadProgress();
  return (
    <>
      <PageHead head={head} />
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + HUB_CSS + SERVICE_TOP_CSS + PATTERN_CSS + CW_CSS + KIT_CSS + HS_CSS + (simple ? SIMPLE_KIT_CSS : "") }} />
      <div className="hub-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className={"eds hub cw kit hs pat-bold" + (simple ? " svc-simple" : "")} dir="rtl">
        <Hero data={hero} />
        <ServiceSubNav sections="main.cw > section" eyebrow=".eds-eyebrow" />
        <Domain d={domain} />
        <RowsSection d={whyHosting} band pattern="pat pat-dots" two={false}><SlowBrowser /></RowsSection>
        <Features d={features} />
        <Plans3 d={packages} draws={DRAWS} band pattern="" />
        <Steps d={transfer} cls="hs-transfer" pattern="pat pat-navy pat-dashed" before={<Move />} />
        <RowsSection d={choose} pattern="pat pat-grid" visualFirst><Checklist n={choose.items.length} /></RowsSection>
        <Why data={why} />
        <Faq data={faq} />
        {!simple && <Quote data={quote} service="hosting" />}
      </main>
      <Footer />
    </>
  );
}
