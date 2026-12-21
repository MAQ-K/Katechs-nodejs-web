import React from "react";
import { useSimple, SIMPLE_KIT_CSS } from "../simple";
import Navbar from "../../components/Layouts/Navbar";
import Footer from "../../components/Layouts/Footer";
import { EDS_CSS } from "../system";
import { HUB_CSS } from "../hub/styles";
import { PATTERN_CSS } from "../patterns";
import { CW_CSS } from "../custom-website/styles";
import { KIT_CSS } from "../svc-kit/styles";
import head from "./head";
import { hero, benefits, services, social, process, reports, packages, work, why, faq, quote } from "./data";
import Hero from "../custom-website/sections/Hero";
import Why from "../custom-website/sections/Why";
import Faq from "../custom-website/sections/Faq";
import Quote from "../custom-website/sections/Quote";
import { PageHead, RowsSection, Plans3, Steps, Slots } from "../svc-kit";
import { Step, StepBars, Funnel, SocialPhone, Report, Channels } from "../svc-kit/Draw";
import { useReveal, useReadProgress } from "../seo/useReveal";
import { ServiceSubNav, useHeroGlide, SERVICE_TOP_CSS } from "../service-top";

// Digital marketing page design (app/design-pages/digital-marketing), 2026-12-07. Content =
// content/Digital-Marketing-Services/katechs-digital-marketing.html (./data.js, generated). Wireframe
// new-design-system/wireframes/digital-marketing/02-proposal.html. Page idea: "a plan before an ad" — funnel,
// a phone where our reply drops in, a navy 5-step timeline, a drawn monthly report. View: /lab/pages/digital-marketing/.
const REVEAL =
  ".hub-head, .hub-rows > li, .kit-funnel, .kit-social, .kit-report, .cw-plan, .cw-tl, .kit-slot-list > li, " +
  ".hub-rating, .eds-faq-row, .cw-quote-tile";

const DRAWS = { one: <Channels on={1} />, multi: <Channels on={3} />, corp: <Channels on={4} doc /> };
const STEP_DRAWS = [<Step kind="brief" />, <StepBars />, <Step kind="wire" />, <Step kind="built" />, <Step kind="live" />];

export default function DigitalMarketingDesign() {
  const simple = useSimple(); // simpler design (../simple.js); ?s=0 = without
  useReveal("main.cw", REVEAL);
  useHeroGlide("main.cw");
  const read = useReadProgress();
  return (
    <>
      <PageHead head={head} />
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + HUB_CSS + SERVICE_TOP_CSS + PATTERN_CSS + CW_CSS + KIT_CSS + (simple ? SIMPLE_KIT_CSS : "") }} />
      <div className="hub-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className={"eds hub cw kit dm pat-bold" + (simple ? " svc-simple" : "")} dir="rtl">
        <Hero data={hero} />
        <ServiceSubNav sections="main.cw > section" eyebrow=".eds-eyebrow" />
        <RowsSection d={benefits} pattern="pat pat-dots"><Funnel /></RowsSection>
        <RowsSection d={services} band pattern="pat pat-grid" two />
        {!simple && <RowsSection d={social} pattern="pat pat-cross" visualFirst><SocialPhone /></RowsSection>}
        <Steps d={process} draws={STEP_DRAWS} pattern="pat pat-navy pat-dashed" />
        {!simple && <RowsSection d={reports} band pattern="pat pat-grid" visualFirst><Report /></RowsSection>}
        <Plans3 d={packages} draws={DRAWS} pattern="" />
        {!simple && <Slots d={work} />}
        <Why data={why} />
        <Faq data={simple ? { ...faq, items: [1, 3, 4, 5, 6].map((i) => faq.items[i]) } : faq} />
        {!simple && <Quote data={quote} service="digital-marketing" />}
      </main>
      <Footer />
    </>
  );
}
