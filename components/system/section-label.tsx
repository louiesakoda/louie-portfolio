import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * The small uppercase eyebrow that opens a section — "FEATURED CASE STUDY",
 * "AI PRODUCT DESIGN · SYSTEMS · DESIGN ENGINEERING" (spec §7, §11).
 *
 * Mono is reserved for short labels like this; never for prose (spec §7).
 */
function SectionLabel({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"p">) {
  return (
    <p
      data-slot="section-label"
      className={cn(
        // Small Inter capitals, the same as a case study eyebrow and the
        // homepage section titles (type polish, 2026-12-01).
        "font-display text-label font-medium uppercase text-foreground-quiet",
        className,
      )}
      {...props}
    />
  );
}

export { SectionLabel };
