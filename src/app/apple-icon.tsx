import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Apple touch icon — generated as PNG via ImageResponse so iOS Safari
 * picks it up reliably (SVG apple-icons are not supported there).
 * Same visual language as the OG image: yellow HG block on ink, top
 * yellow strip for brand recognition at small sizes.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: BRAND.ink,
          borderRadius: 40,
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 124,
            height: 124,
            backgroundColor: BRAND.yellow,
            borderRadius: 12,
          }}
        >
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              color: BRAND.ink,
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            HG
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
