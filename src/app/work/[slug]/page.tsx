import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import {
  EpisodeHead,
  FactLinks,
  StackLine,
} from "@/components/episodes/episode-head";
import { NextEpisode } from "@/components/episodes/next-episode";
import { ClipFigure, ShotFigure } from "@/components/media";
import { DiagramPanel } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import {
  type DiagramSpec,
  projectColor,
  projects,
  type Shot,
  ui,
} from "@/content";
import { CONTAINER, SECTION_TITLE } from "@/lib/styles";

/*
 * Only the listed projects exist. Any other slug reaches `notFound()` below
 * and answers 404 (tested). `dynamicParams = false` gives the same 404 but
 * makes the server log a NoFallbackError for every unknown slug.
 */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/work/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    // Without this a shared case study would show the home page's card.
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
    },
  };
}

/** Long text: Onest, at a size that reads comfortably. */
const PROSE = "max-w-[40rem] text-[1.15rem] leading-[1.7] text-pretty";

/** An architecture sketch in a thin dark frame, captioned below. */
function DiagramFigure({ spec }: { spec: DiagramSpec }) {
  return (
    <figure className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-2xl bg-card text-foreground">
        <DiagramPanel spec={spec} size="page" />
      </div>
      <figcaption className="text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">
        {spec.caption}
      </figcaption>
    </figure>
  );
}

/** What was built, as a numbered list under hairlines. */
function BuiltList({ items }: { items: string[] }) {
  return (
    <ol className="max-w-[44rem] border-t border-border">
      {items.map((item, index) => (
        <li
          key={item}
          className="grid grid-cols-[2.5rem_1fr] border-b border-border py-4"
        >
          <span
            aria-hidden="true"
            className="font-display text-[1.15rem] font-bold text-brand"
          >
            {index + 1}
          </span>
          <span className="text-[1.08rem] leading-[1.65] text-pretty">
            {item}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** An id for a part's heading, from its title. */
function partId(title: string) {
  return `part-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

/** A section: its title on the left, the content on the right. */
function Section({
  id,
  label,
  wide = false,
  children,
}: {
  id: string;
  label: string;
  /** Uses the whole width under the title, for pictures. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={`grid gap-x-14 gap-y-6 py-10 *:min-w-0 sm:py-14 ${wide ? "" : "lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"}`}
    >
      <h2 id={id} className={SECTION_TITLE}>
        {label}
      </h2>
      <Reveal>{children}</Reveal>
    </section>
  );
}

export default async function CaseStudy(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { visual, clip, cover } = project;
  const color = projectColor(slug);
  // The lead picture is the most vivid thing available: a recording, then a
  // screenshot, then the architecture sketch.
  const lead = clip ? "clip" : cover ? "cover" : "visual";
  // Everything not used as the lead goes in the gallery.
  const stills: Shot[] = [
    ...(cover && lead !== "cover" ? [cover] : []),
    ...(visual.kind === "image" &&
    (lead !== "visual" || cover) &&
    visual.src !== cover?.src
      ? [
          {
            ...visual,
            caption: "Where it started: one address, a price, beds and baths.",
            frame: "browser" as const,
            url: "grade.offa.com",
          },
        ]
      : []),
    ...(project.gallery ?? []),
    // Wide pictures first, then the phones, so each row is one shape.
  ].sort((a, b) => Number(a.frame === "phone") - Number(b.frame === "phone"));
  // With an odd number of wide pictures the last takes the whole row.
  const wide = stills.filter((shot) => shot.frame !== "phone");
  const lastWide = wide.at(-1);
  // A case study in parts draws each part's diagram beside it instead.
  const showDiagramBelow =
    visual.kind === "diagram" && lead !== "visual" && !project.parts;

  return (
    <main style={{ "--brand": color } as CSSProperties}>
      <EpisodeHead
        color={color}
        title={project.title}
        summary={project.summary}
        facts={[
          {
            label: ui.facts.role,
            value: `${project.company} · ${project.year}`,
          },
          { label: ui.facts.stack, value: <StackLine items={project.stack} /> },
          ...(project.links.length > 0
            ? [
                {
                  label: ui.facts.links,
                  value: <FactLinks links={project.links} />,
                },
              ]
            : []),
        ]}
      >
        {lead === "clip" && clip && <ClipFigure clip={clip} />}
        {lead === "cover" && cover && <ShotFigure shot={cover} priority />}
        {lead === "visual" && visual.kind === "diagram" && (
          <DiagramFigure spec={visual.diagram} />
        )}
        {lead === "visual" && visual.kind === "image" && (
          <ShotFigure
            priority
            shot={{
              ...visual,
              caption: "",
              frame: "browser",
              url: "grade.offa.com",
            }}
          />
        )}
      </EpisodeHead>

      <div className={`${CONTAINER} mt-10 sm:mt-16`}>
        <div>
          <Section id="why" label="Why it existed">
            <p className="max-w-[40rem] text-[1.3rem] leading-[1.55] text-pretty sm:text-[1.45rem]">
              {project.why}
            </p>
          </Section>

          {project.parts?.map((part) => {
            const id = partId(part.title);
            return (
              <section
                key={part.title}
                aria-labelledby={id}
                className="grid gap-x-14 gap-y-7 border-t border-border py-12 *:min-w-0 sm:py-16 lg:grid-cols-2"
              >
                <div>
                  <h2 id={id} className={SECTION_TITLE}>
                    {part.title}
                  </h2>
                  {part.why && <p className={`mt-5 ${PROSE}`}>{part.why}</p>}
                  {part.diagram && (
                    <div className="mt-8">
                      <DiagramFigure spec={part.diagram} />
                    </div>
                  )}
                </div>
                <Reveal>
                  <BuiltList items={part.built} />
                  {part.outcome && (
                    <p className={`mt-6 ${PROSE}`}>{part.outcome}</p>
                  )}
                </Reveal>
              </section>
            );
          })}

          {project.built.length > 0 && (
            <Section id="built" label="What I built">
              <BuiltList items={project.built} />
            </Section>
          )}

          {project.outcome && (
            <Section id="outcome" label="Outcome">
              <p className={PROSE}>{project.outcome}</p>
            </Section>
          )}

          {project.note && (
            <p className="max-w-[40rem] border-t border-border py-10 text-base leading-relaxed text-pretty text-muted-foreground">
              {project.note}
            </p>
          )}

          {stills.length > 0 && (
            <Section id="screens" label="On screen" wide>
              <div className="grid items-start gap-8 min-[900px]:grid-cols-2">
                {stills.map((shot) => (
                  <ShotFigure
                    key={shot.src}
                    shot={shot}
                    full={shot === lastWide && wide.length % 2 === 1}
                  />
                ))}
              </div>
            </Section>
          )}

          {showDiagramBelow && (
            <Section id="architecture" label="How it fits together">
              <DiagramFigure spec={visual.diagram} />
            </Section>
          )}
        </div>

        <NextEpisode slug={slug} />
      </div>
    </main>
  );
}
