import React, { useState } from "react";
import Head from "next/head";
import Navbar from "../../components/Layouts/Navbar";
import Hero from "../../components/Emails/Hero";
import PricingFlow from "../../components/Emails/PricingFlow";
import Features from "../../components/Emails/Features";
import Faq from "../../components/Emails/Faq";
import { labGuard } from "../../utils/labData";

// T-047 — the old email page theme (/services/emails/) with ONLY the two decided changes:
// new ground (#F2F2F2) + new typography (display light, section titles bold).
// Renders the real Emails components, so "Original" is exactly the live page.
// Lab only — nothing here touches the real pages. Overrides are scoped under `.et-new`.

const EmailTheme = () => {
  const [v, setV] = useState("new");

  return (
    <>
      <Head>
        <title>LAB · Email theme</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>

      <Navbar theme="navy" />

      <div className={v === "new" ? "et-root et-new" : "et-root"}>
        <Hero />
        <PricingFlow />
        <Features />
        <Faq />
      </div>

      <div className="et-switch" dir="ltr">
        <button className={v === "old" ? "on" : ""} onClick={() => setV("old")}>Original</button>
        <button className={v === "new" ? "on" : ""} onClick={() => setV("new")}>New ground + type</button>
      </div>

      <style jsx global>{`
        /* ---- 1. Ground: white -> neutral grey, band a step darker ---- */
        .et-new {
          background-color: #f2f2f2;
        }
        .et-new .email-features {
          background-color: #e9e9e9;
        }

        /* ---- 2. Type: display light + larger, section/card titles bold ---- */
        /* one voice: every heading bold, hierarchy by size */
        .et-new .email-hero .email-hero-text h1 {
          font-weight: 700;
          font-size: 54px;
          line-height: 1.3;
          color: #212121;
        }
        .et-new .email-hero .email-hero-text {
          max-width: 600px;
        }
        .et-new .email-pricing .email-pricing-head h2,
        .et-new .email-features .email-features-head h2,
        .et-new .email-faq .email-faq-head h2 {
          font-weight: 700;
          font-size: 34px;
        }
        /* the larger H2 needs a wider head or short titles break onto a lonely 2nd line */
        .et-new .email-features .email-features-head,
        .et-new .email-faq .email-faq-head {
          max-width: 760px;
        }
        .et-new .email-type-card h3,
        .et-new .email-plan-card h3,
        .et-new .email-feature-card h3 {
          font-weight: 700;
          font-size: 19px;
        }
        @media (max-width: 991px) {
          .et-new .email-hero .email-hero-text h1 {
            font-size: 40px;
          }
          .et-new .email-pricing .email-pricing-head h2,
          .et-new .email-features .email-features-head h2,
          .et-new .email-faq .email-faq-head h2 {
            font-size: 27px;
          }
        }

        /* ---- lab toggle ---- */
        .et-switch {
          position: fixed;
          left: 20px;
          bottom: 20px;
          z-index: 9999;
          display: flex;
          gap: 4px;
          padding: 4px;
          border-radius: 100px;
          background: #0a1f44;
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.4);
        }
        .et-switch button {
          border: 0;
          border-radius: 100px;
          padding: 8px 16px;
          font: 700 13px/1 system-ui, sans-serif;
          color: rgba(255, 255, 255, 0.7);
          background: transparent;
          cursor: pointer;
        }
        .et-switch button.on {
          background: #fff;
          color: #0a1f44;
        }
      `}</style>
    </>
  );
};

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}

export default EmailTheme;
