import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile, SITE_URL } from "@/content";
import "./globals.css";

// Titles, then text.
const funnel = Funnel_Display({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-funnel",
});
const funnelSans = Funnel_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-funnel-sans",
});

// Evaluated when the page is built, so it is the date of the deploy.
const LAST_DEPLOY = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date());

const description =
  "Founding engineer working in full-stack TypeScript on payments and reliability. Case studies and Payout Ledger, an open-source payout monitor with a live demo.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} · Founding Engineer, Full-Stack TypeScript`,
    template: `%s · ${profile.name}`,
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: profile.name,
    description,
    url: "/",
    siteName: profile.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${funnel.variable} ${funnelSans.variable}`}>
      <body>
        <Providers>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
          >
            Skip to content
          </a>
          <SiteHeader />
          <div id="content">{children}</div>
          <SiteFooter lastDeploy={LAST_DEPLOY} />
        </Providers>
      </body>
    </html>
  );
}
