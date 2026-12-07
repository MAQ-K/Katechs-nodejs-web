import React from "react";
import Shell, { Hero } from "../company/kit";
import { SecHead } from "../svc-kit";
import Faq from "../custom-website/sections/Faq";
import Form from "./Form";
import { meta, hero, ways, faq } from "./data";

// Contact (design). View: /lab/pages/contact/. Rounds: ./NOTES.md.
const external = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export default function ContactDesign() {
  return (
    <Shell {...meta} page="co-contactpage">
      <Hero d={hero} />

      <section id="form" className="hub-sec hub-screen pat pat-dots">
        <div className="hub-wrap co-contact">
          <div>
            <SecHead d={ways} />
            <ul className="co-ways">
              {ways.items.map((w) => (
                <li key={w.k}>
                  <small>{w.k}</small>
                  {w.href
                    ? <a className="big" href={w.href} {...external(w.href)}><bdi dir={w.ltr ? "ltr" : "rtl"}>{w.v}</bdi></a>
                    : <strong>{w.v}</strong>}
                  {(w.note || w.link) && (
                    <p className="eds-p">{w.note} {w.link && <a href={w.link.href} {...external(w.link.href)}>{w.link.label}</a>}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <Form />
        </div>
      </section>

      <Faq data={faq} />
    </Shell>
  );
}
