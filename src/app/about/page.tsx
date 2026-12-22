import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Leadership } from "@/components/sections/leadership";
import { Skills } from "@/components/sections/skills";
import { profile } from "@/content";
import { CONTAINER, LABEL_MUTED, TITLE } from "@/lib/styles";

export const metadata: Metadata = {
  title: "About",
  description: profile.intro,
  alternates: { canonical: "/about" },
  // Without this a shared page would show the home page's card.
  openGraph: {
    title: `About · ${profile.name}`,
    description: profile.intro,
    url: "/about",
    type: "profile",
  },
};

/** Everything that is not project work: who I am, where I worked, what I do outside code. */
export default function AboutPage() {
  return (
    <main className={`${CONTAINER} pt-8 pb-24`}>
      <header className="pb-12 sm:pb-16">
        <p className={LABEL_MUTED}>
          {profile.role} · {profile.location}
        </p>
        <h1 className={`${TITLE} mt-3 text-[clamp(42px,7.4vw,112px)]`}>
          {profile.name}
        </h1>
        <p className="mt-6 max-w-[40rem] text-[1.2rem] leading-[1.55] text-pretty text-muted-foreground">
          {profile.headline}
        </p>
      </header>
      <div className="flex flex-col gap-20 sm:gap-28">
        <About />
        <Experience />
        <Skills />
        <Leadership />
      </div>
    </main>
  );
}
