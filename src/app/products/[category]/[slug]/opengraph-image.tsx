import { ImageResponse } from "next/og";
import { getProductBySlug } from "@/lib/content/products-data";
import { categories } from "@/lib/content/categories";
import { BRAND } from "@/lib/brand";

export const alt = "Hoang Gia Furniture product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Params = { category: string; slug: string };

/**
 * Per-product OG image. Renders a brand panel with the product name,
 * category, materials, MOQ, and lead time so social cards carry real
 * commercial context (not just the generic site card).
 */
export default async function ProductOG({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return new ImageResponse(<DefaultPanel />, { ...size });
  }

  const cat = categories.find((c) => c.slug === product.category);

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
        {/* Top yellow strip */}
        <div
          style={{
            display: "flex",
            height: 12,
            width: "100%",
            backgroundColor: BRAND.yellow,
          }}
        />

        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            padding: "0 72px",
            gap: 56,
          }}
        >
          {/* HG mark */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 160,
              height: 160,
              backgroundColor: BRAND.yellow,
              borderRadius: 12,
              flexShrink: 0,
              fontSize: 96,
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
              gap: 18,
              flex: 1,
            }}
          >
            {/* Category eyebrow */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 16,
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: BRAND.yellow,
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 28,
                  height: 3,
                  backgroundColor: BRAND.yellow,
                }}
              />
              <div style={{ display: "flex" }}>
                {cat ? `Outdoor · ${cat.name}` : "Outdoor Furniture"}
              </div>
            </div>

            {/* Product name */}
            <div
              style={{
                display: "flex",
                fontSize: 64,
                fontWeight: 600,
                lineHeight: 1.05,
                color: "#ffffff",
                letterSpacing: "-0.015em",
              }}
            >
              {product.name}
            </div>

            {/* Materials */}
            <div
              style={{
                display: "flex",
                fontSize: 22,
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.3,
              }}
            >
              {product.materials.join(" · ")}
            </div>

            {/* Spec row */}
            <div
              style={{
                display: "flex",
                gap: 32,
                marginTop: 8,
              }}
            >
              <SpecChip label="MOQ" value={`${product.moq} units`} />
              <SpecChip
                label="Lead time"
                value={`${product.leadTimeWeeks} weeks`}
              />
              <SpecChip label="Style" value={product.style} />
            </div>
          </div>
        </div>

        {/* Footer band */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 72px",
            fontSize: 16,
            color: "rgba(255,255,255,0.5)",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ display: "flex" }}>hoanggiafurniture.com</div>
          <div style={{ display: "flex" }}>OEM · ODM · Vietnam</div>
        </div>
      </div>
    ),
    { ...size },
  );
}

function SpecChip({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div
        style={{
          display: "flex",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.45)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 18,
          fontWeight: 600,
          color: "#ffffff",
        }}
      >
        {value}
      </div>
    </div>
  );
}

function DefaultPanel() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: BRAND.ink,
        color: "#ffffff",
        fontSize: 48,
        fontFamily: "Georgia, serif",
      }}
    >
      Hoang Gia Furniture
    </div>
  );
}
