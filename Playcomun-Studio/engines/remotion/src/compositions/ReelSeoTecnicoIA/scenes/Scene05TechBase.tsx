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

const TECH_CHECKLIST = [
  {
    title: "Rutas limpias",
    detail: "URLs descriptivas y sin parámetros rotos",
    code: "/servicios/sistemas",
  },
  {
    title: "Índice actualizado",
    detail: "Mapa del sitio al día con páginas vigentes",
    code: "sitemap.xml",
  },
  {
    title: "Rendimiento móvil",
    detail: "Carga rápida y lectura estable en celular",
    code: "Mobile-first",
  },
  {
    title: "Cero bloqueos accidentales",
    detail: "Sin etiquetas noindex ni restricciones en rastreo",
    code: "robots.txt OK",
  },
] as const;

/**
 * Escena 05 — Base técnica (19–24 s | frames 570–720, duración 150)
 * Checklist visual compacto: rutas limpias, índice actualizado,
 * rendimiento móvil y cero bloqueos accidentales en rastreo.
 */
export const Scene05TechBase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerEnter = spring({
    frame,
    fps,
    config: SEO_SPRING.crisp,
  });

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
      <SeoCornerBrand stepLabel="04 / 04" />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          paddingTop: 210,
          paddingBottom: 380,
          paddingLeft: SEO_SAFE_ZONE.left,
          paddingRight: SEO_SAFE_ZONE.right,
          gap: 32,
        }}
      >
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [16, 0])}px`,
          }}
        >
          <SeoSectionHeader
            index="04"
            title="Base técnica"
            subtitle="Cuatro controles que evitan fricción al rastrear tu sitio."
          />
        </div>

        {/* Checklist visual compacto */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {TECH_CHECKLIST.map((item, idx) => {
            const start = 16 + idx * 42;
            const enter = spring({
              frame: Math.max(0, frame - start),
              fps,
              config: SEO_SPRING.smooth,
            });
            const checked = frame >= start + 14;

            return (
              <div
                key={item.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "22px 24px",
                  borderRadius: 22,
                  backgroundColor: checked ? SEO_COLORS.surface : SEO_COLORS.bg,
                  border: checked
                    ? `1.5px solid ${SEO_COLORS.borderActive}`
                    : `1.5px solid ${SEO_COLORS.border}`,
                  boxShadow: checked ? SEO_COLORS.shadowSubtle : "none",
                  opacity: enter,
                  translate: `0px ${interpolate(enter, [0, 1], [16, 0])}px`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  {/* Indicador de check SVG limpio */}
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      backgroundColor: checked
                        ? SEO_COLORS.primary
                        : SEO_COLORS.bg,
                      border: `1.5px solid ${
                        checked ? SEO_COLORS.primary : SEO_COLORS.border
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={checked ? SEO_COLORS.bg : SEO_COLORS.border}
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>

                  <div>
                    <div
                      style={{
                        fontFamily: SEO_FONTS.display,
                        fontSize: 27,
                        fontWeight: 800,
                        color: SEO_COLORS.ink,
                        lineHeight: 1.15,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontFamily: SEO_FONTS.body,
                        fontSize: 19,
                        fontWeight: 500,
                        color: SEO_COLORS.inkMuted,
                        marginTop: 4,
                      }}
                    >
                      {item.detail}
                    </div>
                  </div>
                </div>

                <span
                  style={{
                    padding: "6px 12px",
                    borderRadius: 10,
                    backgroundColor: SEO_COLORS.bg,
                    border: `1px solid ${SEO_COLORS.border}`,
                    fontFamily: SEO_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 600,
                    color: SEO_COLORS.primary,
                    flexShrink: 0,
                  }}
                >
                  {item.code}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
