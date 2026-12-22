import Link from "next/link";
import { titleStyle } from "@/components/episodes/episode-head";
import { episodeAfter } from "@/components/episodes/order";
import { projectColor, ui } from "@/content";

/** The next project, as a panel in its own colour, at the foot of every project page. */
export function NextEpisode({ slug }: { slug: string }) {
  const next = episodeAfter(slug);
  return (
    <Link
      href={next.href}
      className="group mt-8 mb-16 block rounded-[28px] p-6 text-white transition-transform duration-500 hover:scale-[1.012] sm:p-12"
      style={{
        backgroundColor: projectColor(next.href.split("/").pop() ?? ""),
      }}
    >
      <span className="text-[1.1rem]">
        {ui.next}{" "}
        <span
          aria-hidden="true"
          className="inline-block transition-transform group-hover:translate-x-2"
        >
          →
        </span>
      </span>
      <span
        className="episode-title mt-3 block font-display font-bold"
        style={titleStyle(next.title)}
      >
        {next.title}
      </span>
    </Link>
  );
}
