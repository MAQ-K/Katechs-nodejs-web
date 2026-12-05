import React from "react";

// Benefits illustration of the content's own point ("على عكس الإعلانات، تستمر الزيارات بعد أن تتوقف عن الدفع"):
// ads traffic stops when spending stops, SEO keeps growing. A shape, not data: no axes, no numbers.
// Legend words are terms already on the page. Lines draw when scrolled into view (styles.js, .seo-rv).
export default function SeoVsAds() {
  return (
    <figure className="seo-chart" aria-hidden="true">
      <svg viewBox="0 0 400 190" preserveAspectRatio="none">
        <line x1="0" y1="182" x2="400" y2="182" className="base" />
        <line x1="252" y1="20" x2="252" y2="182" className="stop" />
        <path className="l ads" pathLength="1" d="M0 96 C40 90 80 100 120 94 S200 92 244 96 L262 178 L400 178" />
        <path className="l seo" pathLength="1" d="M0 172 C90 166 150 140 220 112 S330 52 400 26" />
      </svg>
      <figcaption>
        <span><i className="k seo" />السيو</span>
        <span><i className="k ads" />الإعلانات</span>
      </figcaption>
    </figure>
  );
}
