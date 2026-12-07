import React from "react";
import Image from "next/image";
import Shell, { Hero, Closing } from "../company/kit";
import { SecHead, Rows, Steps } from "../svc-kit";
import { ServiceSubNav } from "../service-top";
import { meta, hero, intro, services, how, why, quotes, closing } from "./data";

// About us (design). View: /lab/pages/about-us/. Rounds: ./NOTES.md.
export default function AboutDesign() {
  return (
    <Shell {...meta} page="co-about">
      <Hero d={hero} />
      <ServiceSubNav sections="main.co > section" eyebrow=".eds-eyebrow" />

      <section className="hub-sec hub-screen pat pat-dots">
        <div className="hub-wrap hub-split">
          <div>
            <SecHead d={intro} />
            <dl className="co-facts">
              {intro.facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}
            </dl>
          </div>
          <div className="co-shots">
            {intro.shots.map((s, i) => (
              <Image key={s.src} src={s.src} alt={s.alt} width={1448} height={1086} sizes={i ? "(max-width: 991px) 50vw, 290px" : "(max-width: 991px) 100vw, 590px"} />
            ))}
          </div>
        </div>
      </section>

      <section className="hub-sec band hub-screen co-links">
        <div className="hub-wrap">
          <SecHead d={services} center />
          <ol className="hub-rows kit-rows two">
            {services.items.map((s, i) => (
              <li key={s.href}>
                <span className="hub-n">{i + 1}</span>
                <h3 className="eds-h3"><a href={s.href}>{s.title}</a></h3>
                <p className="eds-p">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Steps d={how} cls="" pattern="pat pat-navy pat-dashed" />

      <section className="hub-sec hub-screen pat pat-grid">
        <div className="hub-wrap">
          <SecHead d={why} center />
          <Rows items={why.items} two />
        </div>
      </section>

      <section className="hub-sec band">
        <div className="hub-wrap">
          <SecHead d={quotes} center />
          <ul className="co-three">
            {quotes.items.map((q) => (
              <li key={q} className="eds-tile co-quote">
                <p>«{q}»</p>
                <span aria-label="خمس نجوم">★★★★★</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing d={closing} />
    </Shell>
  );
}
