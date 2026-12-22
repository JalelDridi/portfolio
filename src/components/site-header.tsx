import Link from "next/link";
import { home, profile } from "@/content";
import css from "./home/home.module.css";

/** My name and four links, in the flow of every page. */
export function SiteHeader() {
  return (
    <header className={`${css.wrap} ${css.header}`}>
      <Link href="/">{profile.name}</Link>
      <nav aria-label="Site">
        {home.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            // A file is not a page: prefetching it as one is a 404.
            prefetch={item.href.endsWith(".pdf") ? false : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
