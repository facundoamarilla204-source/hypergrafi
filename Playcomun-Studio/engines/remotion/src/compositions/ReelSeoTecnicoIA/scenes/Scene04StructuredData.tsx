import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  SeoCornerBrand,
  SeoEditorialBackdrop,
  SeoSectionHeader,
} from "../components/SeoPrimitives";
import {
  SEO_COLORS,
  SEO_FONTS,
  SEO_SAFE_ZONE,
  SEO_SPRING,
} from "../tokens";

const SCHEMA_PILLS = [
  { type: "Organization", desc: "Qué negocio sos" },
  { type: "Service", desc: "Qué ofrecés" },
  { type: "FAQPage", desc: "Qué responde cada sección" },
] as const;

/**
 * Escena 04 — Datos estructurados (14–19 s | frames 420–570, duración 150)
 * Tarjeta técnica minimalista con esquema JSON-LD (Organization, Service, FAQPage)
 * en #111111 / #F5F3FF explicando qué negocio sos, qué ofrecés y qué responde cada sección.
 */
export const Scene04StructuredData: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerEnter = spring({
    frame,
    fps,
    config: SEO_SPRING.crisp,
  });

  const cardEnter = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: SEO_SPRING.smooth,
  });

  const activeSchemaIndex =
    frame < durationInFrames * 0.36
      ? 0
      : frame < durationInFrames * 0.68
        ? 1
        : 2;

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <SeoEditorialBackdrop showGrid />
      <SeoCornerBrand stepLabel="03 / 04" />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          paddingTop: 210,
          paddingBottom: 380,
          paddingLeft: SEO_SAFE_ZONE.left,
          paddingRight: SEO_SAFE_ZONE.right,
          gap: 30,
        }}
      >
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [16, 0])}px`,
          }}
        >
          <SeoSectionHeader
            index="03"
            title="Datos estructurados"
            subtitle="Contexto explícito en JSON-LD por debajo del diseño."
          />
        </div>

        {/* Tarjeta técnica minimalista JSON-LD */}
        <div
          style={{
            borderRadius: 28,
            backgroundColor: SEO_COLORS.ink,
            border: `2px solid ${SEO_COLORS.borderActive}`,
            boxShadow: SEO_COLORS.shadowSoft,
            overflow: "hidden",
            opacity: cardEnter,
            translate: `0px ${interpolate(cardEnter, [0, 1], [18, 0])}px`,
          }}
        >
          {/* Barra superior técnica */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 24px",
              borderBottom: "1px solid rgba(233, 229, 245, 0.14)",
            }}
          >
            <span
              style={{
                fontFamily: SEO_FONTS.mono,
                fontSize: 18,
                fontWeight: 600,
                color: SEO_COLORS.secondary,
              }}
            >
              application/ld+json
            </span>
            <span
              style={{
                fontFamily: SEO_FONTS.mono,
                fontSize: 16,
                color: "rgba(255, 255, 255, 0.6)",
              }}
            >
              schema.org
            </span>
          </div>

          {/* Bloque de código limpio */}
          <div
            style={{
              padding: "24px 28px 28px",
              fontFamily: SEO_FONTS.mono,
              fontSize: 21,
              lineHeight: 1.62,
              color: "#F5F3FF",
            }}
          >
            <div>{"{"}</div>
            <div style={{ paddingLeft: 20 }}>
              <span style={{ color: SEO_COLORS.secondary }}>"@context"</span>:{" "}
              <span>"https://schema.org"</span>,
            </div>
            <div style={{ paddingLeft: 20 }}>
              <span style={{ color: SEO_COLORS.secondary }}>"@graph"</span>: [
            </div>
            <div
              style={{
                paddingLeft: 40,
                color:
                  activeSchemaIndex === 0 ? "#FFFFFF" : "rgba(245,243,255,0.58)",
              }}
            >
              {"{ "}
              <span style={{ color: SEO_COLORS.secondary }}>"@type"</span>:{" "}
              <span
                style={{
                  color:
                    activeSchemaIndex === 0
                      ? SEO_COLORS.secondary
                      : "#C4B5FD",
                  fontWeight: 700,
                }}
              >
                "Organization"
              </span>
              , "name": "Playcomun" {"},"}
            </div>
            <div
              style={{
                paddingLeft: 40,
                color:
                  activeSchemaIndex === 1 ? "#FFFFFF" : "rgba(245,243,255,0.58)",
              }}
            >
              {"{ "}
              <span style={{ color: SEO_COLORS.secondary }}>"@type"</span>:{" "}
              <span
                style={{
                  color:
                    activeSchemaIndex === 1
                      ? SEO_COLORS.secondary
                      : "#C4B5FD",
                  fontWeight: 700,
                }}
              >
                "Service"
              </span>
              , "serviceType": "Web y sistemas" {"},"}
            </div>
            <div
              style={{
                paddingLeft: 40,
                color:
                  activeSchemaIndex === 2 ? "#FFFFFF" : "rgba(245,243,255,0.58)",
              }}
            >
              {"{ "}
              <span style={{ color: SEO_COLORS.secondary }}>"@type"</span>:{" "}
              <span
                style={{
                  color:
                    activeSchemaIndex === 2
                      ? SEO_COLORS.secondary
                      : "#C4B5FD",
                  fontWeight: 700,
                }}
              >
                "FAQPage"
              </span>
              , "mainEntity": [...] {"}"}
            </div>
            <div style={{ paddingLeft: 20 }}>]</div>
            <div>{"}"}</div>
          </div>
        </div>

        {/* 3 tarjetas explicativas sobre #F5F3FF */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 14,
          }}
        >
          {SCHEMA_PILLS.map((item, idx) => {
            const isActive = idx === activeSchemaIndex;
            const enter = spring({
              frame: Math.max(0, frame - (22 + idx * 8)),
              fps,
              config: SEO_SPRING.crisp,
            });
            return (
              <div
                key={item.type}
                style={{
                  padding: "18px 16px",
                  borderRadius: 20,
                  backgroundColor: isActive ? SEO_COLORS.surface : SEO_COLORS.bg,
                  border: isActive
                    ? `1.5px solid ${SEO_COLORS.primary}`
                    : `1.5px solid ${SEO_COLORS.border}`,
                  opacity: enter,
                  translate: `0px ${interpolate(enter, [0, 1], [12, 0])}px`,
                }}
              >
                <div
                  style={{
                    fontFamily: SEO_FONTS.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    color: SEO_COLORS.primary,
                    marginBottom: 8,
                  }}
                >
                  {item.type}
                </div>
                <div
                  style={{
                    fontFamily: SEO_FONTS.body,
                    fontSize: 18,
                    fontWeight: 600,
                    lineHeight: 1.3,
                    color: SEO_COLORS.ink,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
