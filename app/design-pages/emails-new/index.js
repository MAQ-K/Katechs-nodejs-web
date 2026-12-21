import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { EDS_CSS } from "../system";
import IntakeForm from "../intake/IntakeForm";
import { useRouter } from "next/router";
import ContentPage from "../../components/ContentNew/ContentPage";
import page from "../../data/content-new/emails";
import theme from "../../components/ContentNew/themes/emails";
import { EPO_CSS } from "./overrides";
import { AIR_CSS } from "./air";
import { LITE_CSS } from "./lite";
import { KF_CSS } from "./kf";
import { MIX_CSS } from "./mix";
import { TRIM_CSS } from "./trim";
import { BOX_CSS } from "./box";
import { R8_CSS, useCtaButtons } from "./r8";
import { NameHero, R9_CSS } from "./name-hero";
import { RESP_CSS } from "./responsive";
import useMarks from "../marks";
import SectionBar from "../section-bar";
import { TOP_CSS, useHeroGlide } from "./top";

// DESIGN COPY of /services/emails-new/ (app/design-pages/emails-new). Owner, 2026-11-30: next page after the
// homepage. The page itself is the ORIGINAL (ContentPage + the team's markup + the emails theme), untouched;
// the design system goes on top in ./overrides.js (scoped under .epo) + mustard marks (../marks.js).
// View: /lab/pages/emails-new/. Rounds are logged in ./NOTES.md.
const KEY_WORDS = [
  "البريد الإلكتروني", // مميزات خدمة البريد الإلكتروني
  "احتياجات شركتك", // خطط تناسب احتياجات شركتك
  "اختيار خطتي", // ساعدني في اختيار خطتي
  "بخطوات بسيطة", // بريد إلكتروني باسم شركتك… بخطوات بسيطة
  "ببريد كاتكس", // شركات تراسل عملاءها ببريد كاتكس
  "الشائعة", // الأسئلة الشائعة
  "بريد شركتك اليوم", // ابدأ بريد شركتك اليوم
];

// The team's form in #quote (data-cn-unwired) is replaced by the email intake form (design-pages/intake/,
// owner 2026-12-08). Its own fields are kept in the intake questions. Hidden, not deleted, so the HTML stays the team's.
function EmailIntake() {
  const [host, setHost] = useState(null);
  useEffect(() => {
    const old = document.querySelector(".epo #quote form.cn-qform");
    if (!old) return;
    const el = document.createElement("div");
    el.className = "eds cn-card epo-intake";
    old.after(el);
    old.style.display = "none";
    setHost(el);
    return () => { el.remove(); old.style.display = ""; };
  }, []);
  // The page resets form elements inside .cn-root (ContentPage RESET, emitted after our <style>), so the design
  // system CSS is emitted again here, after it, where equal specificity wins. It only styles .eds-* classes.
  const css = EDS_CSS + ".epo-intake{padding:32px;min-width:0}@media(max-width:767px){.epo-intake{padding:24px 18px}}";
  return host
    ? createPortal(
        <>
          <style dangerouslySetInnerHTML={{ __html: css }} />
          <IntakeForm service="emails" submit="اطلب الخدمة" note="نتواصل معك خلال 24 إلى 48 ساعة من استلام طلبك." />
        </>,
        host
      )
    : null;
}

// preset: fixed flags for a named version (e.g. design-pages/emails-modern); the URL query still overrides.
export default function EmailsNewDesign({ preset = {} }) {
  useMarks(".epo .cn-root h2", KEY_WORDS);
  useHeroGlide(".epo");
  const q = { ...preset, ...useRouter().query };
  const air = q.air !== "0"; // ?air=0 = compare without ./air.js
  // 2026-12-21 R6: default = the old design + the theme's background and borders (./mix.js).
  // Earlier trials, off by default: ?lite=1 (R4 white / #FAF9F6, ./lite.js), ?kf=1 (R5 full theme, ./kf.js).
  const kf = q.kf === "1";
  const lite = !kf && q.lite === "1";
  const mix = !kf && !lite && q.mix !== "0";
  const trim = q.trim !== "0"; // R7 less content (./trim.js); ?trim=0 shows every section
  const box = q.box !== "0"; // R7b visuals as navy boxes (./box.js)
  const r8 = !kf && q.r8 !== "0"; // R8 breadcrumb band, floating sub-nav, CTA instead of the form (./r8.js)
  useCtaButtons(r8);
  const r9 = r8 && q.r9 !== "0"; // R9 creative first section: type your company name (./name-hero.js)
  return (
    <div className={"epo" + (air ? " epo-air" : "") + (lite ? " epo-lite" : "") + (kf ? " epo-kf" : "") + (mix ? " epo-mix" : "") + (trim ? " epo-trim" : "") + (box ? " epo-box" : "") + (r8 ? " epo-r8" : "") + (r9 ? " epo-r9" : "")}>
      <style dangerouslySetInnerHTML={{ __html: EPO_CSS + AIR_CSS + TOP_CSS + RESP_CSS + LITE_CSS + KF_CSS + MIX_CSS + TRIM_CSS + BOX_CSS + R8_CSS + R9_CSS }} />
      <ContentPage page={page} theme={theme} />
      <SectionBar />
      <EmailIntake />
      <NameHero on={r9} />
    </div>
  );
}
