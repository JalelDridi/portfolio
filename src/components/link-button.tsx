import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const STYLES = {
  primary:
    "border-brand bg-brand text-background hover:border-foreground hover:bg-foreground",
  outline:
    "border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background",
};

/** A link drawn as a pill-shaped button. */
export function LinkButton({
  href,
  variant = "outline",
  children,
  className,
  ...rest
}: {
  href: string;
  variant?: keyof typeof STYLES;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex h-12 items-center gap-2 rounded-full border-2 px-6 text-[1.05rem] font-semibold transition-colors [&_svg]:size-4",
        STYLES[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  );
}
