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

export default function EmailsNewDesign() {
  useMarks(".epo .cn-root h2", KEY_WORDS);
  useHeroGlide(".epo");
  const air = useRouter().query.air !== "0"; // ?air=0 = compare without ./air.js
  return (
    <div className={air ? "epo epo-air" : "epo"}>
      <style dangerouslySetInnerHTML={{ __html: EPO_CSS + AIR_CSS + TOP_CSS + RESP_CSS }} />
      <ContentPage page={page} theme={theme} />
      <SectionBar />
      <EmailIntake />
    </div>
  );
}
