import { useId } from "react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

const SHIELD_PATH =
  "M3.5 16 L11 16 L11 6 L19 6 L19 16 L26 16 L26 6 L34 6 L34 16 L41 16 L41 6 L49 6 L49 16 L56.5 16 L50 53 L10 53 Z";

type Variant = "fullscreen" | "section" | "compact";

/**
 * BrandLoader — the HG shield slowly fills with brand yellow.
 *
 * Variants:
 *   - fullscreen: covers the viewport on a dark ink background.
 *     Use as the top-level <Suspense> fallback in `app/loading.tsx`.
 *   - section: centers in its parent with generous padding.
 *     Use for inline lazy-loaded sections.
 *   - compact: small inline glyph (no label).
 *     Use beside text, e.g. "Updating prices …".
 */
export function BrandLoader({
  variant = "fullscreen",
  label = "Loading",
  className,
}: {
  variant?: Variant;
  label?: string;
  className?: string;
}) {
  if (variant === "fullscreen") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "fixed inset-0 z-50 flex flex-col items-center justify-center gap-7 text-white",
          className,
        )}
        style={{ backgroundColor: BRAND.ink }}
      >
        <FillingShield size={96} />
        <Label text={label} tone="onDark" />
      </div>
    );
  }

  if (variant === "section") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "flex w-full flex-col items-center justify-center gap-5 py-24",
          className,
        )}
      >
        <FillingShield size={64} />
        <Label text={label} tone="onLight" />
      </div>
    );
  }

  // compact
  return (
    <span
      role="status"
      aria-label={label}
      className={cn("inline-flex items-center", className)}
    >
      <FillingShield size={20} />
      <span className="sr-only">{label}…</span>
    </span>
  );
}

function Label({ text, tone }: { text: string; tone: "onDark" | "onLight" }) {
  return (
    <p
      className={cn(
        "flex items-center gap-1.5 text-[11px] uppercase tracking-[0.32em] font-medium",
        tone === "onDark" ? "text-white/70" : "text-muted-foreground",
      )}
    >
      <span>{text}</span>
      <span className="ml-1 inline-flex items-end gap-0.5">
        <span
          className="brand-dot inline-block size-1 rounded-full"
          style={{ backgroundColor: BRAND.yellow }}
        />
        <span
          className="brand-dot inline-block size-1 rounded-full"
          style={{ backgroundColor: BRAND.yellow }}
        />
        <span
          className="brand-dot inline-block size-1 rounded-full"
          style={{ backgroundColor: BRAND.yellow }}
        />
      </span>
    </p>
  );
}

function FillingShield({ size }: { size: number }) {
  const reactId = useId().replace(/:/g, "");
  const clipId = `hg-clip-${reactId}`;
  const h = (size * 56) / 60;

  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 60 56"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={SHIELD_PATH} />
        </clipPath>
      </defs>

      {/* Faint base wash inside the shield so the empty state isn't fully hollow */}
      <path
        d={SHIELD_PATH}
        fill={BRAND.yellow}
        fillOpacity={0.12}
      />

      {/* Animated fill, clipped to the shield silhouette */}
      <g clipPath={`url(#${clipId})`}>
        <rect
          x="0"
          y="0"
          width="60"
          height="56"
          fill={BRAND.yellow}
          className="brand-fill-rise"
        />
      </g>

      {/* Outline on top so the silhouette stays crisp */}
      <path
        d={SHIELD_PATH}
        fill="none"
        stroke={BRAND.yellow}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* HG wordmark always visible in ink, sitting above the rising fill */}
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
