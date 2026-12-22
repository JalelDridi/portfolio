import Image from "next/image";
import { about } from "@/content";
import { LABEL_MUTED } from "@/lib/styles";
import { Section } from "../section";

/** The story, and the facts at the right; the portrait under the title. */
export function About() {
  const { portrait } = about;
  return (
    <Section
      id="about"
      label="My story"
      title={about.title}
      aside={
        <figure className="mt-10 max-w-[26rem]">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            sizes="(min-width: 640px) 442px, calc(100vw - 2rem)"
            loading="eager"
            className="w-full rounded-[28px] bg-yellow pt-8"
          />
        </figure>
      }
    >
      {about.paragraphs.map((paragraph, index) => (
        <p
          key={paragraph}
          className={
            index === 0
              ? "mb-6 max-w-[44rem] text-[1.3rem] leading-[1.5] text-pretty"
              : "mb-5 max-w-[44rem] text-[1.1rem] leading-[1.65] text-pretty"
          }
        >
          {paragraph}
        </p>
      ))}

      <dl className="mt-10 grid border-t border-border sm:grid-cols-2 sm:gap-x-12">
        {about.facts.map((fact) => (
          <div key={fact.label} className="border-b border-border py-4">
            <dt className={LABEL_MUTED}>{fact.label}</dt>
            <dd className="mt-1.5 text-[1.05rem] text-pretty">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
