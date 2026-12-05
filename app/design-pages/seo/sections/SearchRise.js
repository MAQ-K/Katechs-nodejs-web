import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Hero illustration: a search results page drawn as plain lines (no words, no fake data).
// "Your" result (cyan) climbs from 4th place to 1st, holds, then starts again.
// Quill may still replace this with a real visual.
const ORDERS = [
  ["a", "b", "c", "you"],
  ["a", "b", "you", "c"],
  ["a", "you", "b", "c"],
  ["you", "a", "b", "c"],
  ["you", "a", "b", "c"],
  ["you", "a", "b", "c"],
];

export default function SearchRise() {
  const still = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (still) return undefined;
    const t = setInterval(() => setStep((s) => (s + 1) % ORDERS.length), 1300);
    return () => clearInterval(t);
  }, [still]);
  const order = still ? ORDERS[3] : ORDERS[step];

  return (
    <div className="seo-serp" aria-hidden="true">
      <div className="seo-serp-bar">
        <span className="seo-serp-q" />
        <span className="seo-serp-caret" />
        <span className="seo-serp-go" />
      </div>
      <ul className="seo-serp-list">
        {order.map((id) => (
          <motion.li
            key={id}
            layout
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className={id === "you" ? "seo-serp-row you" : "seo-serp-row"}
          >
            <span className="l url" />
            <span className="l title" />
            <span className="l desc" />
            <span className="l desc short" />
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
