import React from "react";
import Video from "./Video";
import { problems } from "../data";

// S2: intro opener, then the 3 problems as rows beside the video that explains them.
export default function Problems() {
  return (
    <section className="seo-problems seo-sec seo-screen band">
      <div className="seo-wrap">
        <p className="seo-intro">{problems.intro}</p>
        <div className="seo-split">
          <div>
            <span className="eds-eyebrow">{problems.eyebrow}</span>
            <ol className="seo-rows">
              {problems.items.map((p, i) => (
                <li key={p.title}>
                  <span className="seo-n">{i + 1}</span>
                  <h3 className="eds-h3">{p.title}</h3>
                  <p className="eds-p">{p.text}</p>
                </li>
              ))}
            </ol>
            <p className="seo-bridge">{problems.bridge}</p>
          </div>
          <Video video={problems.video} />
        </div>
      </div>
    </section>
  );
}
