import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/lib/content/projects";
import { BRAND } from "@/lib/brand";

export const alt = "Hoang Gia Furniture project";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Params = { slug: string };

/**
 * Per-project OG image. Surfaces the project title, region/type/year
 * meta, and top 2 scope numbers — what a procurement scanner would
 * want to see in a LinkedIn preview.
 */
export default async function ProjectOG({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return new ImageResponse(<DefaultPanel />, { ...size });
  }

  const topScopes = project.scope.slice(0, 2);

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
            {/* Meta eyebrow */}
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
                {`${project.region} · ${project.type} · ${project.year}`}
              </div>
            </div>

            {/* Project title */}
            <div
              style={{
                display: "flex",
                fontSize: 56,
                fontWeight: 600,
                lineHeight: 1.05,
                color: "#ffffff",
                letterSpacing: "-0.015em",
              }}
            >
              {project.title}
            </div>

            {/* Summary clipped */}
            <div
              style={{
                display: "flex",
                fontSize: 20,
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.4,
                maxWidth: 720,
              }}
            >
              {project.summary}
            </div>

            {/* Scope chips */}
            {topScopes.length > 0 && (
              <div
                style={{
                  display: "flex",
                  gap: 40,
                  marginTop: 12,
                }}
              >
                {topScopes.map((s) => (
                  <div
                    key={s.label}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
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
                      {s.label}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        fontSize: 22,
                        fontWeight: 600,
                        color: "#ffffff",
                      }}
                    >
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>
            )}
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
          <div style={{ display: "flex" }}>Outdoor Furniture Projects</div>
        </div>
      </div>
    ),
    { ...size },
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
