"use client";

import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { type Panel, panels } from "@/content";
import css from "./home.module.css";
import { Proof } from "./proof";

function Card({
  panel,
  index,
  progress,
}: {
  panel: Panel;
  index: number;
  progress: MotionValue<number>;
}) {
  const count = panels.length;
  // A panel shrinks a little for each one that lands on top of it.
  const scale = useTransform(
    progress,
    [index / count, 1],
    [1, 1 - (count - 1 - index) * 0.035],
  );
  const external = panel.href.startsWith("https://");
  const phones = panel.shots.every((shot) => shot.phone);
  return (
    <li className={css.slot} style={{ top: `calc(20px + ${index * 14}px)` }}>
      <motion.article
        className={css.card}
        style={{ scale, backgroundColor: panel.color }}
      >
        <div className={css.text}>
          <h3>{panel.title}</h3>
          <p>{panel.line}</p>
          <div className={css.proof}>
            <Proof proof={panel.proof} />
            {panel.caption && <p>{panel.caption}</p>}
          </div>
          <Link
            href={panel.href}
            className={css.open}
            aria-label={`${panel.action}: ${panel.title}`}
          >
            {panel.action}
            <span aria-hidden="true">{external ? "↗" : "→"}</span>
          </Link>
        </div>
        <div className={css.shots} data-phones={phones ? "" : undefined}>
          {panel.shots.map((shot, i) => (
            <motion.div
              key={shot.src}
              className={shot.phone ? css.phone : css.screen}
              data-second={i > 0 ? "" : undefined}
              initial={{ y: 90, rotate: shot.phone ? 5 : 2 }}
              whileInView={{ y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                type: "spring",
                stiffness: 70,
                damping: 15,
                delay: i * 0.12,
              }}
            >
              <Image
                src={shot.src}
                alt=""
                width={shot.width}
                height={shot.height}
                sizes={shot.phone ? "300px" : "(min-width: 860px) 900px, 120vw"}
              />
            </motion.div>
          ))}
        </div>
      </motion.article>
    </li>
  );
}

/** The projects, as full-width panels that pile up while the page scrolls. */
export function Work() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start start", "end end"],
  });
  return (
    <ol ref={list} className={css.stack}>
      {panels.map((panel, index) => (
        <Card
          key={panel.title}
          panel={panel}
          index={index}
          progress={scrollYProgress}
        />
      ))}
    </ol>
  );
}
