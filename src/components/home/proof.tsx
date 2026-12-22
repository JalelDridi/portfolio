"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { PanelProof } from "@/content";
import css from "./home.module.css";

/** The order the 25 payouts settle in: fixed, so server and browser agree. */
const order = (total: number) =>
  Array.from({ length: total }, (_, i) => (i * 7 + 3) % total);

/**
 * The large fact on a panel. The server HTML holds the final value; it plays
 * once, when the panel comes into view, unless motion is reduced.
 */
export function Proof({ proof }: { proof: PanelProof }) {
  const root = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);
  const seen = useInView(root, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = number.current;
    if (!node || !seen || reduced || proof.kind !== "count") return;
    const controls = animate(proof.from, proof.to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => {
        node.textContent = String(Math.round(value));
      },
    });
    return () => {
      controls.stop();
      node.textContent = String(proof.to);
    };
  }, [seen, reduced, proof]);

  if (proof.kind === "count")
    return (
      <div ref={root} className={css.number}>
        {proof.before}
        <span ref={number}>{proof.to}</span>
      </div>
    );

  if (proof.kind === "race") {
    const settle = order(proof.total);
    return (
      <div ref={root} data-play={seen ? "" : undefined}>
        <div className={css.dots} aria-hidden="true">
          {settle.map((rank, index) => (
            <i
              key={index}
              data-paid={rank < proof.paid ? "" : undefined}
              style={{ animationDelay: `${rank * 70}ms` }}
            />
          ))}
        </div>
        <div className={css.number}>
          {proof.paid} of {proof.total}
        </div>
      </div>
    );
  }

  return (
    <div ref={root} data-play={seen ? "" : undefined}>
      <ol className={css.steps}>
        {proof.steps.map((step, index) => (
          <li key={step.year} style={{ animationDelay: `${index * 160}ms` }}>
            <span>{step.year}</span> {step.role}
          </li>
        ))}
      </ol>
    </div>
  );
}
