import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Hoang Gia brand mark — yellow shield "HG" + wordmark.
 *
 * Use `variant="inverted"` on dark backgrounds so the wordmark stays
 * legible. The shield itself is always yellow+black (the brand colors),
 * regardless of the surrounding palette.
 */
export function Logo({
  className,
  variant = "default",
  shieldSize = 34,
}: {
  className?: string;
  variant?: "default" | "inverted";
  shieldSize?: number;
}) {
  const inverted = variant === "inverted";

  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3", className)}
      aria-label="Hoang Gia Furniture — home"
    >
      <HgShield size={shieldSize} />
      <span className="inline-flex items-baseline gap-2 font-serif leading-none tracking-tight">
        <span
          className={cn(
            "text-lg font-semibold md:text-xl",
            inverted ? "text-white" : "text-foreground",
          )}
        >
          Hoang Gia
        </span>
        <span
          className={cn(
            "hidden text-[10px] uppercase tracking-[0.3em] sm:inline",
            inverted ? "text-white/65" : "text-muted-foreground",
          )}
        >
          Furniture
        </span>
      </span>
    </Link>
  );
}

/**
 * Heraldic crown / castellated shield in the brand yellow with black
 * outline and inset "HG" wordmark — modeled on the existing HG mark.
 */
export function HgShield({ size = 34 }: { size?: number }) {
  const w = size;
  const h = (size * 56) / 60;
  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 60 56"
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300 group-hover:-rotate-3"
    >
      {/* Castellated crown shape — 4 crenellations on top */}
      <path
        d="M3.5 16 L11 16 L11 6 L19 6 L19 16 L26 16 L26 6 L34 6 L34 16 L41 16 L41 6 L49 6 L49 16 L56.5 16 L50 53 L10 53 Z"
        fill={BRAND.yellow}
        stroke={BRAND.ink}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <text
        x="30"
        y="42"
        textAnchor="middle"
        fontFamily="Georgia, 'Cormorant Garamond', serif"
        fontSize="22"
        fontWeight="800"
        fill={BRAND.ink}
        letterSpacing="-0.5"
      >
        HG
      </text>
    </svg>
  );
}
