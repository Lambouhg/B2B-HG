import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/brand";

export const alt =
  "Hoang Gia Furniture — Premium Outdoor Furniture Manufacturer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Default OG image for the site. Built with HTML/CSS via ImageResponse.
 *
 * Satori (the renderer) requires every multi-child div to declare
 * `display: flex|contents|none`. <br> counts as a child, so we split
 * multi-line text into stacked column flex children instead.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: BRAND.ink,
          color: "#ffffff",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Top yellow brand strip */}
        <div
          style={{
            display: "flex",
            height: 14,
            width: "100%",
            backgroundColor: BRAND.yellow,
          }}
        />

        {/* Body */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            padding: "0 80px",
            gap: 64,
          }}
        >
          {/* HG block */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 220,
              height: 220,
              backgroundColor: BRAND.yellow,
              borderRadius: 16,
              flexShrink: 0,
              fontSize: 132,
              fontWeight: 800,
              color: BRAND.ink,
              letterSpacing: "-0.04em",
            }}
          >
            HG
          </div>

          {/* Text block */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              flex: 1,
            }}
          >
            {/* Eyebrow row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: BRAND.yellow,
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 36,
                  height: 4,
                  backgroundColor: BRAND.yellow,
                }}
              />
              <div style={{ display: "flex" }}>Hoang Gia Furniture</div>
            </div>

            {/* Title — split lines into stacked flex children */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 68,
                fontWeight: 600,
                lineHeight: 1.05,
                color: "#ffffff",
                letterSpacing: "-0.015em",
              }}
            >
              <div style={{ display: "flex" }}>Crafted outdoor living,</div>
              <div style={{ display: "flex" }}>
                manufactured in Vietnam.
              </div>
            </div>

            {/* Tagline */}
            <div
              style={{
                display: "flex",
                marginTop: 4,
                fontSize: 22,
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.4,
              }}
            >
              OEM & ODM partner for premium global brands · 17+ years · FSC,
              BSCI, ISO & TÜV certified
            </div>
          </div>
        </div>

        {/* Footer band */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "24px 80px",
            fontSize: 18,
            color: "rgba(255,255,255,0.55)",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ display: "flex" }}>hoanggiafurniture.com</div>
          <div style={{ display: "flex" }}>Gia Lai · Vietnam</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
