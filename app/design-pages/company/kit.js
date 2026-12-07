import React from "react";
import Navbar from "../../components/Layouts/Navbar";
import Footer from "../../components/Layouts/Footer";
import { EDS_CSS } from "../system";
import { HUB_CSS } from "../hub/styles";
import { PATTERN_CSS } from "../patterns";
import { CW_CSS } from "../custom-website/styles";
import { KIT_CSS } from "../svc-kit/styles";
import { PageHead } from "../svc-kit";
import Rich from "../seo/rich";
import { useReveal, useReadProgress } from "../seo/useReveal";
import { ServiceTopBand, useHeroGlide, SERVICE_TOP_CSS } from "../service-top";
import { CO_CSS } from "./styles";

// The shared shell of the four company pages (about us, contact, terms & privacy, jobs), 2026-12-07.
export const WHATSAPP = "https://wa.me/201555085828";

const REVEAL = ".hub-head, .hub-rows > li, .co-facts > div, .co-ways > li, .co-quote, .co-form-tile, .eds-faq-row, .cw-quote-tile, .co-frame";

export default function Shell({ title, description, page, children }) {
  useReveal("main.co", REVEAL);
  useHeroGlide("main.co");
  const read = useReadProgress();
  const head = { title, meta: [{ name: "description", content: description }, { property: "og:title", content: title }], jsonLd: [] };
  return (
    <>
      <PageHead head={head} />
      <style dangerouslySetInnerHTML={{ __html: EDS_CSS + HUB_CSS + SERVICE_TOP_CSS + PATTERN_CSS + CW_CSS + KIT_CSS + CO_CSS }} />
      <div className="hub-progress" style={{ transform: `scaleX(${read})` }} aria-hidden="true" />
      <Navbar theme="navy" />
      <main className={"eds hub cw kit co pat-bold " + page} dir="rtl">{children}</main>
      <Footer />
    </>
  );
}

export function Hero({ d }) {
  return (
    <ServiceTopBand crumb={[{ label: "الرئيسية", href: "/" }, { label: d.crumb }]}>
      <h1><Rich text={d.title} /></h1>
      <p className="svc-band-sub">{d.sub}</p>
      {d.cta && (
        <div className="svc-band-ctas">
          {d.cta.map((c, i) => (
            <a key={c.label} className={"eds-btn" + (i ? " svc-band-ghost" : "")} href={c.href}
              {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{c.label}</a>
          ))}
        </div>
      )}
    </ServiceTopBand>
  );
}

// closing white tile: one line, the main action, WhatsApp
export function Closing({ d }) {
  return (
    <section className="hub-sec hub-cta-sec">
      <div className="hub-wrap">
        <div className="eds-tile cw-quote-tile co-closing">
          <h2 className="eds-h2"><Rich text={d.title} /></h2>
          <p className="hub-lead">{d.text}</p>
          <div className="co-actions">
            <a className="eds-btn" href={d.primary.href}>{d.primary.label}</a>
            <a className="eds-btn eds-btn-ghost" href={WHATSAPP} target="_blank" rel="noopener noreferrer">تحدث معنا على واتساب</a>
          </div>
        </div>
      </div>
    </section>
  );
}
