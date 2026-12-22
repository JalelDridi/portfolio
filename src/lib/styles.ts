/** Class names shared by the pages outside the home page. */

/** The page column, with the home page's width and side margins. */
export const CONTAINER =
  "mx-auto w-full max-w-[1440px] px-[clamp(16px,4vw,56px)]";

/** A small label in the page's colour. */
export const LABEL = "text-[1rem] font-semibold text-brand";

/** The same label, muted. */
export const LABEL_MUTED = "text-[1rem] text-muted-foreground";

/** A page or section title; the page adds the size. */
export const TITLE =
  "font-display leading-[1.02] font-bold tracking-normal text-foreground text-balance";

/** A section title on /about and the project pages. */
export const SECTION_TITLE = `${TITLE} text-[clamp(1.9rem,3.4vw,3.2rem)]`;
