import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ui } from "@/content";
import { CONTAINER } from "@/lib/styles";

/** Characters in the longest word of a title; the title is sized so it fits. */
export function longestWord(title: string) {
  return Math.max(...title.split(/[\s-]+/).map((word) => word.length));
}

/** A title's longest word, handed to the CSS that sizes it. */
export function titleStyle(title: string) {
  return { "--longest": longestWord(title) } as CSSProperties;
}

/** A stack as one line of names; each separator stays with the name before it. */
export function StackLine({ items }: { items: string[] }) {
  return (
    <>
      {items.map((item, index) => (
        <span key={item}>
          {item}
          {index < items.length - 1 && " · "}
        </span>
      ))}
    </>
  );
}

/** The links of an episode, one per line, each marked as leaving the site. */
export function FactLinks({
  links,
}: {
  links: { label: string; href: string }[];
}) {
  return (
    <ul className="flex flex-col gap-1.5">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className="underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white"
          >
            {link.label}
            <span aria-hidden="true"> ↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * The top of a project page: a panel in the product's colour with the title,
 * the summary and the facts on the left and the lead picture on the right.
 * One column below 900px. The panel rises into place once.
 */
export function EpisodeHead({
  color,
  title,
  summary,
  facts,
  children,
}: {
  color: string;
  title: string;
  summary: string;
  facts: { label: string; value: ReactNode }[];
  children: ReactNode;
}) {
  return (
    <header className={`${CONTAINER} pt-2`}>
      <Link
        href="/#work"
        className="text-[1.05rem] text-muted-foreground transition-colors hover:text-foreground"
      >
        <span aria-hidden="true">← </span>
        {ui.back}
      </Link>
      <div
        className="episode-head mt-5 grid items-center gap-x-14 gap-y-10 rounded-[28px] p-6 text-white sm:p-12 min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
        style={{ backgroundColor: color }}
      >
        <div className="min-w-0">
          <h1
            className="episode-title font-display font-bold"
            style={titleStyle(title)}
          >
            {title}
          </h1>
          <p className="mt-6 max-w-[36ch] text-[1.25rem] leading-[1.45] text-pretty">
            {summary}
          </p>
          <dl className="mt-9 text-[1rem]">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-3 border-t border-white/25 py-3"
              >
                <dt className="text-white/80">{fact.label}</dt>
                <dd className="min-w-0 font-semibold text-pretty">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 [&_figcaption]:text-white/85">{children}</div>
      </div>
    </header>
  );
}
