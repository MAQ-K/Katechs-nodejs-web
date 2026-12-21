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
import { HPO_CSS } from "../homepage-original/overrides";
import usePhones3d from "../homepage-original/phones3d";
import head from "./head";
import { useRouter } from "next/router";
import { SIMPLE_CSS, SIMPLE_FIX_CSS, usePauseOffscreen } from "./simple";


import { hero, custom, platforms, services, process, cost, packages, work, why, faq, quote } from "./data";
import Hero from "../custom-website/sections/Hero";
import Why from "../custom-website/sections/Why";
import Faq from "../custom-website/sections/Faq";
import Quote from "../custom-website/sections/Quote";
import { PageHead, SecHead, RowsSection, Plans3, Steps, Slots, Paths } from "../svc-kit";
import { Step, RealPhone, Morph, Sum, Apps } from "../svc-kit/Draw";
import { useReveal, useReadProgress } from "../seo/useReveal";
import { ServiceSubNav, useHeroGlide, SERVICE_TOP_CSS } from "../service-top";

// App development page design (app/design-pages/app-development), 2026-12-07. Content =
// content/App-Services/katechs-app-development.html (./data.js, generated). Wireframe
// new-design-system/wireframes/app-development/02-proposal.html. Page idea: "see it before it is built".
// The dark section "المنصات" = the HOMEPAGE's app section (owner 2026-12-07): components/HpNew/AppServices plus the
// homepage's overrides + 3D phones, with this page's text and its own phone screens. View: /lab/pages/app-development/.
const REVEAL =
  ".hub-head, .hub-rows > li, .os-path-list > li, .kit-morph, .kit-tiles4 > li, .kit-sum, .cw-plan, .cw-tl, " +
  ".kit-slot-list > li, .hub-rating, .eds-faq-row, .cw-quote-tile";

const DRAWS = { one: <Apps />, two: <Apps two />, corp: <Apps two dash /> };
// simpler page: package buttons → WhatsApp (no form; payment comes later); the 5 FAQs that stop a purchase
const SIMPLE_PACKAGES = { ...packages, plans: packages.plans.map((p) => ({ ...p, cta: { ...p.cta, href: quote.secondary.href } })) };
const SIMPLE_FAQ = { ...faq, items: faq.items.filter((_, i) => [2, 4, 5, 6, 7].includes(i)) };
const STEP_DRAWS =[<Step kind="brief" />, <Step kind="wire" />, <Step kind="code" />, <Step kind="live" />];
const PLATFORM_ICONS = ["bxl-android bx", "bxl-apple bx", "bx bx-devices"];

// the six orbit slots (keys are AppOrbit's labels) with this page's drawn screens
const SCREENS = Object.fromEntries(Object.entries({
  "متجر إلكتروني": "store", "محفظة ودفع": "food", "حجز مواعيد": "booking",
  "توصيل وتتبّع": "tracking", "لوحة تحكم": "courses", "تواصل ودعم": "chat",
}).map(([label, file]) => [label, "/images/design/app-screens/" + file + ".svg"]));

function Platforms({ d, cta }) {
  const content = { eyebrow: d.eyebrow, heading: d.title, body: d.lead, points: [], cta: cta || { label: hero.primary.label, href: "#quote" }, secondary: hero.secondary };
  const features = d.items.map((it, i) => ({ icon: PLATFORM_ICONS[i], title: it.title, meta: it.text }));
  return (
    <section className="ad-platforms hpo" data-subnav={d.eyebrow}>
      <div id="app-dev">
        <AppServices content={content} features={features} screens={SCREENS} phonesFirst />
      </div>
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
  usePhones3d();
  const read = useReadProgress();
  const simple = useRouter().query.s !== "0"; // email-page design + less content (simple.js); ?s=0 = the original
  usePauseOffscreen(simple);
  return (
    <>
      <PageHead head={head} />
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + HUB_CSS + SERVICE_TOP_CSS + PATTERN_CSS + CW_CSS + OS_CSS + KIT_CSS + HPO_CSS + AD_CSS + (simple ? SIMPLE_CSS + SIMPLE_FIX_CSS : "") }} />
      <div className="hub-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className={"eds hub cw kit ad pat-bold" + (simple ? " ad-s" : "")} dir="rtl">
        <Hero data={hero} />
        <ServiceSubNav sections="main.cw > section" eyebrow=".eds-eyebrow" />
        {simple ? (
          // simpler page (owner 2026-12-21): first section + platforms kept (owner), then steps, then packages (buttons → WhatsApp until payment),
          // steps, why, 5 FAQs. Platforms kept (owner 2026-12-21). Cut: services (= steps), cost (packages lead
          // says it), our work (placeholders), the form.
          <>
            <Paths d={custom} drawFor={(o) => <RealPhone screen={o.draw === "template" ? null : "/images/design/app-screens/store.svg"} />} />
            <Platforms d={platforms} cta={{ label: packages.eyebrow, href: "#packages" }} />
            <Steps d={process} draws={STEP_DRAWS} pattern="" />
            <Plans3 d={SIMPLE_PACKAGES} draws={DRAWS} pattern="" />
            <Why data={why} />
            <Faq data={SIMPLE_FAQ} />
          </>
        ) : (<>
        <Paths d={custom} drawFor={(o) => <RealPhone screen={o.draw === "template" ? null : "/images/design/app-screens/store.svg"} />} />
        <Platforms d={platforms} />
        <RowsSection d={services} pattern="pat pat-cross" two visualFirst><Morph /></RowsSection>
        <Steps d={process} draws={STEP_DRAWS} pattern="pat pat-cross" />
        <Cost d={cost} />
        <Plans3 d={packages} draws={DRAWS} pattern="" />
        <Slots d={work} />
        <Why data={why} />
        <Faq data={faq} />
        <Quote data={quote} service="app-development" />
        </>)}
      </main>
      <Footer />
    </>
  );
}

// page-only, on top of the homepage's app-section styles; the subnav reads its label from data-subnav.
const AD_CSS = `
.ad .ad-platforms { scroll-margin-top: var(--wsv-nav-h); }
.ad .ad-platforms #app-dev { background: var(--eds-ground); }
@media (max-width: 991px) {
  .ad .os-path-list { margin-top: 28px; }
  .ad .os-path-list > li, .ad .os-path-list > li.ours { grid-template-columns: 88px minmax(0, 1fr); gap: 18px 16px; align-items: center; padding: 20px 16px; }
  .ad .os-path-list .os-path-draw { width: 88px; }
  .ad .os-path-list .os-facts { grid-column: 1 / -1; grid-template-columns: 1fr 1fr; gap: 14px 16px; padding-top: 16px; border-top: 1px solid rgba(15,23,42,.08); }
  .ad .os-path-list .eds-h3 { font-size: 19px; }
  .ad .kit-real { width: 88px; padding: 4px; border-radius: 18px; }
  .ad .kit-real .scr { border-width: 2px; border-radius: 15px; }
  .ad .kit-real .isl { top: 9px; width: 24px; height: 7px; margin-left: -12px; }
  .ad .kit-real::before { top: 34px; height: 16px; box-shadow: 0 22px 0 #7d828a; }
  .ad .kit-real::after { top: 46px; height: 26px; }
  .ad .kit-real .tpl { gap: 5px; padding: 20px 6px 7px; }
  .ad .kit-real .tpl i { height: 5px; }
  .ad .kit-real .tpl i.b { height: 40px; }
  .ad .kit-real .tpl span i { height: 26px; }
  .ad .kit-real .tpl i.c { height: 13px; }
}
.ad .ad-platforms .hp-app, .ad .ad-platforms .hp-app :is(h2, h3, p, span, a) { font-family: "Almarai", system-ui, sans-serif; }
`;
