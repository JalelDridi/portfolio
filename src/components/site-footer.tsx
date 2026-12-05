"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { shell, site } from "@/content";

/**
 * One mono line: version, changelog, source, deploy date. On the home page,
 * the same line carries the ways to reach me instead.
 */
export function SiteFooter({ lastDeploy }: { lastDeploy: string }) {
  if (usePathname() === "/")
    return (
      <footer className="border-t border-border">
        <p className="px-4 py-6 font-mono text-[0.8rem] text-muted-foreground sm:px-11">
          {shell.footer.contact.map((link, index) => (
            <span key={link.href}>
              {index > 0 && " · "}
              <a
                className="underline underline-offset-4 hover:text-foreground"
                href={link.href}
              >
                {link.label}
              </a>
            </span>
          ))}
        </p>
      </footer>
    );
  return (
    <footer className="mt-16 border-t border-border">
      <p className="px-4 py-6 font-mono text-[0.8rem] text-muted-foreground sm:px-11">
        v{site.version} ·{" "}
        <Link
          className="underline underline-offset-4 hover:text-foreground"
          href="/changelog"
        >
          {shell.footer.changelog}
        </Link>{" "}
        ·{" "}
        <a
          className="underline underline-offset-4 hover:text-foreground"
          href={site.repo}
        >
          {shell.footer.source}
        </a>{" "}
        · {shell.footer.lastDeploy} {lastDeploy}
      </p>
    </footer>
  );
}
