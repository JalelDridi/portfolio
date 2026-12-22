import Link from "next/link";
import { home, profile, shell, site } from "@/content";
import { CopyButton } from "./copy-button";
import css from "./home/home.module.css";
import { LocalTime } from "./local-time";

/** The invitation to write, at the end of every page; `#contact` leads here. */
export function SiteFooter({ lastDeploy }: { lastDeploy: string }) {
  const { email } = profile.links;
  return (
    <footer id="contact" className={css.footer}>
      <div className={css.wrap}>
        <h2>{home.contact.title}</h2>
        <p className={css.email}>
          <a href={`mailto:${email}`}>{email}</a>
          <CopyButton text={email} />
        </p>
        <p className="mt-5">
          {home.contact.note}. {profile.location}
          <LocalTime />
        </p>
        <p className={css.links}>
          {shell.footer.contact.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <Link href="/changelog">{shell.footer.changelog}</Link>
          <a href={site.repo}>{shell.footer.source}</a>
          <span>
            v{site.version}, {shell.footer.lastDeploy} {lastDeploy}
          </span>
        </p>
      </div>
    </footer>
  );
}
