"use client";

import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { experience, home } from "@/content";
import css from "./home.module.css";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  // The faint words keep enough contrast to be read as large text.
  const color = useTransform(progress, range, ["#8a8a8a", "#141414"]);
  return <motion.span style={{ color }}>{children} </motion.span>;
}

/** One sentence that darkens word by word as it is scrolled through. */
export function Statement() {
  const root = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = home.statement.split(" ");
  return (
    <p ref={root} className={css.statement}>
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

/** The roles, newest first, beside a line that is drawn as you scroll. */
export function Career() {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 0.75", "end 0.6"],
  });
  return (
    <div ref={list} className={css.career}>
      <motion.i
        aria-hidden="true"
        className={css.line}
        style={{ scaleY: scrollYProgress }}
      />
      <ol>
        {experience.map((job) => (
          <motion.li
            key={`${job.company}-${job.period}`}
            initial={{ x: 36 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: "spring", stiffness: 90, damping: 16 }}
          >
            <span>{job.period}</span>
            <div>
              <h3>{job.company}</h3>
              <p>
                {job.role}. {job.detail}.
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
