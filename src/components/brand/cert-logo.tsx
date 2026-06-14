import { cn } from "@/lib/utils";

/**
 * Certification badges — stylized brand color badges for FSC, BSCI,
 * ISO 9001, and TÜV. Each cert keeps its widely-recognized brand color
 * so B2B buyers can scan compliance at a glance.
 *
 * These are stylized placeholders — when the client provides official
 * cert artwork from FSC/BSCI/ISO/TÜV bodies, drop the files in
 * /public/certs/ and swap the SVG bodies below.
 *
 * Sizes:
 *   - Default: 100×80 detailed (code + sublabel) — for cards + grids
 *   - Compact (compact=true): 64×48 (code only) — for inline rows
 */

type CertCode = "FSC" | "BSCI" | "ISO 9001" | "TÜV";

const CERT_CONFIG: Record<
  CertCode,
  { color: string; sublabel: string; codeFontSize: number }
> = {
  FSC: { color: "#0D6E37", sublabel: "Chain of Custody", codeFontSize: 26 },
  BSCI: {
    color: "#003C8F",
    sublabel: "Social Compliance",
    codeFontSize: 24,
  },
  "ISO 9001": {
    color: "#1F4E79",
    sublabel: "Quality Mgmt",
    codeFontSize: 16,
  },
  TÜV: { color: "#C8102E", sublabel: "Tested", codeFontSize: 26 },
};

export function CertLogo({
  code,
  size = 100,
  compact = false,
  className,
}: {
  code: string;
  /** Width in px. Height scales 4:5 (detailed) or 3:4 (compact). */
  size?: number;
  /** Hide sublabel + reduce padding for inline use. */
  compact?: boolean;
  className?: string;
}) {
  const config = CERT_CONFIG[code as CertCode];
  if (!config) return null;

  const aspect = compact ? 3 / 4 : 4 / 5;
  const width = size;
  const height = size * aspect;

  return (
    <svg
      viewBox={compact ? "0 0 100 75" : "0 0 100 80"}
      width={width}
      height={height}
      role="img"
      aria-label={`${code} certification`}
      className={cn("inline-block shrink-0", className)}
    >
      <rect
        width="100"
        height={compact ? "75" : "80"}
        rx="6"
        fill={config.color}
      />
      <text
        x="50"
        y={compact ? "48" : "44"}
        textAnchor="middle"
        fontSize={config.codeFontSize}
        fontWeight="800"
        fill="white"
        fontFamily="Georgia, 'Cormorant Garamond', serif"
        letterSpacing="-0.5"
      >
        {code}
      </text>
      {!compact && (
        <text
          x="50"
          y="64"
          textAnchor="middle"
          fontSize="7"
          fontWeight="700"
          letterSpacing="0.18em"
          fill="white"
          fontFamily="Arial, sans-serif"
        >
          {config.sublabel.toUpperCase()}
        </text>
      )}
    </svg>
  );
}
