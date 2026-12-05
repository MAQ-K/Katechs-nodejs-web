import React from "react";
import Rich from "../rich";
import { benefits } from "../data";
import SeoVsAds from "./SeoVsAds";

// S3: title on the side, the 6 benefits as a text list (no boxes).
export default function Benefits() {
  return (
    <section className="seo-sec seo-screen">
      <div className="seo-wrap seo-split top seo-cols-a">
        <div className="seo-head seo-sticky">
          <span className="eds-eyebrow">{benefits.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={benefits.title} /></h2>
          <p className="seo-lead">{benefits.lead}</p>
          <SeoVsAds />
        </div>
        <div className="seo-list2">
          {benefits.items.map((b) => (
            <div key={b.title}>
              <h3 className="eds-h3">{b.title}</h3>
              <p className="eds-p">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
