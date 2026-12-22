import Link from "next/link";
import { Career, Statement } from "@/components/home/career";
import { Hero } from "@/components/home/hero";
import css from "@/components/home/home.module.css";
import { Work } from "@/components/home/work";
import {
  experience,
  flagship,
  home,
  profile,
  projects,
  SITE_URL,
  skills,
} from "@/content";

// Tells search engines who this page is about, in their own vocabulary.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    alternateName: profile.shortName,
    jobTitle: profile.role,
    description: profile.intro,
    url: SITE_URL,
    email: `mailto:${profile.links.email}`,
    sameAs: [profile.links.github, profile.links.linkedin, flagship.repo],
    worksFor: {
      "@type": "Organization",
      name: experience[0].company,
      url: experience[0].href,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bizerte",
      addressCountry: "TN",
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: "ESPRIT" },
    knowsLanguage: ["en", "fr", "ar"],
    knowsAbout: skills.flatMap((group) => group.items),
  },
};

/** One screen for who I am, then the work, then where I have worked. */
export default function Home() {
  return (
    <div className={css.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main>
        <div className={css.wrap}>
          <Hero />
          <section id="work" aria-label="Work">
            <h2 className="sr-only">Work</h2>
            <Work />
            <p className={css.also}>
              <span>{home.also.label}</span>
              {home.also.slugs.map((slug) => (
                <Link key={slug} href={`/work/${slug}`}>
                  {projects.find((project) => project.slug === slug)?.title}
                </Link>
              ))}
            </p>
          </section>
          <Statement />
          <section aria-labelledby="career" className={css.careerSection}>
            <div>
              <h2 id="career">{home.career.title}</h2>
              <Link href="/about" className="underline underline-offset-4">
                {home.career.more}
              </Link>
            </div>
            <Career />
          </section>
        </div>
      </main>
    </div>
  );
}
