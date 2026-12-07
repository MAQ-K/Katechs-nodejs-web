import React from "react";
import Navbar from "../../components/Layouts/Navbar";
import Footer from "../../components/Layouts/Footer";
import AppServices from "../../components/HpNew/AppServices";
import { EDS_CSS } from "../system";
import { HUB_CSS } from "../hub/styles";
import { PATTERN_CSS } from "../patterns";
import { CW_CSS } from "../custom-website/styles";
import { OS_CSS } from "../online-store/styles";
import { KIT_CSS } from "../svc-kit/styles";
import head from "./head";
import { hero, custom, platforms, services, process, cost, packages, work, why, faq, quote } from "./data";
import Hero from "../custom-website/sections/Hero";
import Why from "../custom-website/sections/Why";
import Faq from "../custom-website/sections/Faq";
import Quote from "../custom-website/sections/Quote";
import { PageHead, SecHead, RowsSection, Plans3, Steps, Slots, Paths } from "../svc-kit";
import { Step, Phone, Morph, Sum, Apps } from "../svc-kit/Draw";
import { useReveal, useReadProgress } from "../seo/useReveal";
import { ServiceSubNav, useHeroGlide, SERVICE_TOP_CSS } from "../service-top";

// App development page design (app/design-pages/app-development), 2026-12-07. Content =
// content/App-Services/katechs-app-development.html (./data.js, generated). Wireframe
// new-design-system/wireframes/app-development/02-proposal.html. Page idea: "see it before it is built".
// The dark section = the old app page's "المنصات" band (owner 2026-12-07: reuse it), rendered from
// components/HpNew/AppServices with this page's text. View: /lab/pages/app-development/.
const REVEAL =
  ".hub-head, .hub-rows > li, .os-path-list > li, .kit-morph, .kit-tiles4 > li, .kit-sum, .cw-plan, .cw-tl, " +
  ".kit-slot-list > li, .hub-rating, .eds-faq-row, .cw-quote-tile";

const DRAWS = { one: <Apps />, two: <Apps two />, corp: <Apps two dash /> };
const STEP_DRAWS = [<Step kind="brief" />, <Step kind="wire" />, <Step kind="code" />, <Step kind="live" />];
const PLATFORM_ICONS = ["bxl-android bx", "bxl-apple bx", "bx bx-devices"];

function Platforms({ d }) {
  const content = { eyebrow: d.eyebrow, heading: d.title, body: d.lead, points: [], cta: { label: hero.primary.label, href: "#quote" } };
  const features = d.items.map((it, i) => ({ icon: PLATFORM_ICONS[i], title: it.title, meta: it.text }));
  return (
    <section className="ad-platforms" data-subnav={d.eyebrow}>
      <AppServices content={content} features={features} />
    </section>
  );
}

function Cost({ d }) {
  return (
    <section className="hub-sec band hub-screen ad-cost pat pat-grid">
      <div className="hub-wrap">
        <SecHead d={d} center />
        <ol className="kit-tiles4">
          {d.items.map((it) => <li key={it.title}><h3 className="eds-h3">{it.title}</h3><p className="eds-p">{it.text}</p></li>)}
        </ol>
        <Sum />
      </div>
    </section>
  );
}

export default function AppDevelopmentDesign() {
  useReveal("main.cw", REVEAL);
  useHeroGlide("main.cw");
  const read = useReadProgress();
  return (
    <>
      <PageHead head={head} />
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + HUB_CSS + SERVICE_TOP_CSS + PATTERN_CSS + CW_CSS + OS_CSS + KIT_CSS + AD_CSS }} />
      <div className="hub-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className="eds hub cw kit ad pat-bold" dir="rtl">
        <Hero data={hero} />
        <ServiceSubNav sections="main.cw > section" eyebrow=".eds-eyebrow" />
        <Paths d={custom} drawFor={(o) => <Phone dashed={o.draw === "template"} />} />
        <Platforms d={platforms} />
        <RowsSection d={services} pattern="pat pat-cross" two visualFirst><Morph /></RowsSection>
        <Steps d={process} draws={STEP_DRAWS} pattern="pat pat-cross" />
        <Cost d={cost} />
        <Plans3 d={packages} draws={DRAWS} pattern="" />
        <Slots d={work} />
        <Why data={why} />
        <Faq data={faq} />
        <Quote data={quote} />
      </main>
      <Footer />
    </>
  );
}

// page-only: the reused dark band keeps its own look; the subnav reads its label from data-subnav.
const AD_CSS = `
.ad .ad-platforms { scroll-margin-top: var(--wsv-nav-h); }
.ad .kit-path-draw .kit-phone { width: 74px; }
`;
