import type { ReactNode } from "react";

/** Slides its content up as it scrolls into view. The motion is CSS only (`.reveal`), so nothing is ever hidden. */
export function Reveal({ children }: { children: ReactNode }) {
  return <div className="reveal">{children}</div>;
}
