"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import type { PointerEvent } from "react";
import { home } from "@/content";
import css from "./home.module.css";

const SPRING = { stiffness: 120, damping: 18 };

/**
 * The first screen: one sentence whose words come into focus one after the
 * other, and the portrait, which follows the pointer slightly in front of
 * its panel. The entrance is CSS, so it does not wait for JavaScript.
 */
export function Hero() {
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);
  const panelX = useTransform(x, (v) => v * -0.6);
  const panelY = useTransform(y, (v) => v * -0.6);

  const follow = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    x.set((event.clientX / window.innerWidth - 0.5) * 26);
    y.set((event.clientY / window.innerHeight - 0.5) * 14);
  };

  return (
    <section
      className={css.hero}
      onPointerMove={follow}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <div>
        <h1 className={css.headline}>
          {home.headline.split(" ").map((word, index) => (
            <span key={index}>
              <span
                className={css.word}
                style={{ animationDelay: `${index * 55}ms` }}
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>
        <p className={css.intro}>{home.intro}</p>
      </div>
      <div className={css.portrait}>
        <motion.div
          className={css.portraitPanel}
          style={{ x: panelX, y: panelY }}
        >
          <div />
        </motion.div>
        <motion.div className={css.portraitPhoto} style={{ x }}>
          <Image
            src={home.portrait.src}
            alt={home.portrait.alt}
            width={home.portrait.width}
            height={home.portrait.height}
            sizes="(min-width: 860px) 480px, 80vw"
            loading="eager"
            fetchPriority="high"
          />
        </motion.div>
      </div>
    </section>
  );
}
