import React from "react";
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

export default function EmailsNewDesign() {
  useMarks(".epo .cn-root h2", KEY_WORDS);
  useHeroGlide(".epo");
  const air = useRouter().query.air !== "0"; // ?air=0 = compare without ./air.js
  return (
    <div className={air ? "epo epo-air" : "epo"}>
      <style dangerouslySetInnerHTML={{ __html: EPO_CSS + AIR_CSS + TOP_CSS + RESP_CSS }} />
      <ContentPage page={page} theme={theme} />
      <SectionBar />
    </div>
  );
}
