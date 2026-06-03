import type { ReactNode } from "react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * BrandPill — yellow rectangle chip with ink text + serif weight.
 *
 * Designed to replace the small `eyebrow` label on dark hero overlays.
 * Acts as a heraldic "stamp" introducing the page, in the same color
 * family as the HG logo.
 *
 * Two tones:
 *   - solid (default) — for use on dark hero overlays or light bg
 *   - outline — yellow border + transparent fill, for use on already-bright
 *     surfaces where solid would dominate too much
 */
export function BrandPill({
  children,
  className,
  tone = "solid",
}: {
  children: ReactNode;
  className?: string;
  tone?: "solid" | "outline";
}) {
  if (tone === "outline") {
    return (
      <span
        className={cn(
          "inline-flex items-center rounded-sm border px-3 py-1 font-serif text-sm font-semibold",
          className,
        )}
        style={{
          borderColor: BRAND.yellow,
          color: BRAND.yellow,
        }}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-3 py-1 font-serif text-sm font-semibold",
        className,
      )}
      style={{ backgroundColor: BRAND.yellow, color: BRAND.ink }}
    >
      {children}
    </span>
  );
}
