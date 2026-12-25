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

/**
 * Escena 03 — Texto real (9–14 s | frames 270–420, duración 150)
 * Comparación visual lado a lado: texto real en HTML indexable vs.
 * contenido atrapado en imágenes o frases vacías.
 */
export const Scene03RealText: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerEnter = spring({
    frame,
    fps,
    config: SEO_SPRING.crisp,
  });

  const leftCard = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: SEO_SPRING.smooth,
  });

  const rightCard = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: SEO_SPRING.smooth,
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
      <SeoCornerBrand stepLabel="02 / 04" />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          paddingTop: 210,
          paddingBottom: 380,
          paddingLeft: SEO_SAFE_ZONE.left,
          paddingRight: SEO_SAFE_ZONE.right,
          gap: 34,
        }}
      >
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [16, 0])}px`,
          }}
        >
          <SeoSectionHeader
            index="02"
            title="Texto real en HTML"
            subtitle="Los buscadores y las IA leen contenido concreto, no promesas genéricas."
          />
        </div>

        {/* Comparación lado a lado */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 22,
            alignItems: "stretch",
          }}
        >
          {/* Columna izquierda: HTML indexable */}
          <div
            style={{
              padding: "28px 24px",
              borderRadius: 26,
              backgroundColor: SEO_COLORS.surface,
              border: `2px solid ${SEO_COLORS.primary}`,
              boxShadow: SEO_COLORS.shadowSoft,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 22,
              opacity: leftCard,
              translate: `0px ${interpolate(leftCard, [0, 1], [18, 0])}px`,
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: SEO_COLORS.primary,
                  fontFamily: SEO_FONTS.body,
                  fontSize: 16,
                  fontWeight: 600,
                  color: SEO_COLORS.bg,
                  marginBottom: 20,
                }}
              >
                HTML indexable
              </div>

              <div
                style={{
                  padding: "18px 16px",
                  borderRadius: 16,
                  backgroundColor: SEO_COLORS.bg,
                  border: `1.5px solid ${SEO_COLORS.borderActive}`,
                  fontFamily: SEO_FONTS.mono,
                  fontSize: 17,
                  lineHeight: 1.55,
                  color: SEO_COLORS.ink,
                }}
              >
                <div style={{ color: SEO_COLORS.primary }}>&lt;h1&gt;</div>
                <div style={{ paddingLeft: 10, fontWeight: 700 }}>
                  Sistemas de gestión para gimnasios y clubes
                </div>
                <div style={{ color: SEO_COLORS.primary }}>&lt;/h1&gt;</div>
                <div style={{ color: SEO_COLORS.primary, marginTop: 8 }}>
                  &lt;p&gt;
                </div>
                <div style={{ paddingLeft: 10, color: SEO_COLORS.inkMuted }}>
                  Control de socios, cuotas y asistencias en un solo panel.
                </div>
                <div style={{ color: SEO_COLORS.primary }}>&lt;/p&gt;</div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: SEO_FONTS.body,
                fontSize: 19,
                fontWeight: 600,
                color: SEO_COLORS.primary,
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke={SEO_COLORS.primary}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Legible y citable</span>
            </div>
          </div>

          {/* Columna derecha: Texto atrapado en imagen / frases vacías */}
          <div
            style={{
              padding: "28px 24px",
              borderRadius: 26,
              backgroundColor: SEO_COLORS.bg,
              border: `1.5px solid ${SEO_COLORS.border}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 22,
              opacity: rightCard,
              translate: `0px ${interpolate(rightCard, [0, 1], [18, 0])}px`,
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: SEO_COLORS.dangerBg,
                  border: `1px solid ${SEO_COLORS.dangerBorder}`,
                  fontFamily: SEO_FONTS.body,
                  fontSize: 16,
                  fontWeight: 600,
                  color: SEO_COLORS.dangerMuted,
                  marginBottom: 20,
                }}
              >
                Imagen o frase vacía
              </div>

              {/* Simulación de banner JPG sin texto indexable */}
              <div
                style={{
                  padding: "20px 16px",
                  borderRadius: 16,
                  backgroundColor: "#F4F4F5",
                  border: `1.5px dashed ${SEO_COLORS.border}`,
                  marginBottom: 14,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: SEO_FONTS.mono,
                    fontSize: 15,
                    color: SEO_COLORS.inkSoft,
                    marginBottom: 8,
                  }}
                >
                  banner-servicios.jpg
                </div>
                <div
                  style={{
                    fontFamily: SEO_FONTS.display,
                    fontSize: 20,
                    fontWeight: 700,
                    color: "#A1A1AA",
                  }}
                >
                  (Texto dentro de imagen)
                </div>
              </div>

              {/* Frase vacía */}
              <div
                style={{
                  padding: "16px 16px",
                  borderRadius: 14,
                  backgroundColor: SEO_COLORS.surfaceSubtle,
                  border: `1px solid ${SEO_COLORS.border}`,
                  fontFamily: SEO_FONTS.body,
                  fontSize: 18,
                  fontWeight: 500,
                  lineHeight: 1.4,
                  color: SEO_COLORS.inkSoft,
                  fontStyle: "italic",
                }}
              >
                "Soluciones integrales e innovadoras para potenciar tu futuro."
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: SEO_FONTS.body,
                fontSize: 19,
                fontWeight: 600,
                color: SEO_COLORS.dangerMuted,
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke={SEO_COLORS.dangerMuted}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              <span>Sin material para citar</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
