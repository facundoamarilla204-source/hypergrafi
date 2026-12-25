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
  SEO_EASE,
  SEO_FONTS,
  SEO_SAFE_ZONE,
  SEO_SPRING,
} from "../tokens";

/**
 * Escena 02 — Jerarquía (4–9 s | frames 120–270, duración 150)
 * Diagrama limpio sobre #F5F3FF mostrando H1 único -> H2 / H3 ->
 * enlaces internos hacia servicios y casos reales.
 */
export const Scene02Hierarchy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerEnter = spring({
    frame,
    fps,
    config: SEO_SPRING.crisp,
  });

  const h1Enter = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: SEO_SPRING.smooth,
  });

  const h2Enter = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: SEO_SPRING.smooth,
  });

  const linksEnter = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: SEO_SPRING.smooth,
  });

  const connectorProgress = interpolate(frame, [20, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SEO_EASE.editorial,
  });

  const noteEnter = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: SEO_SPRING.gentle,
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
      <SeoCornerBrand stepLabel="01 / 04" />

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
            index="01"
            title="Jerarquía clara"
            subtitle="Cada nivel cumple una función sin competir entre sí."
          />
        </div>

        {/* Diagrama principal sobre #F5F3FF */}
        <div
          style={{
            padding: "34px 32px",
            borderRadius: 30,
            backgroundColor: SEO_COLORS.surface,
            border: `1.5px solid ${SEO_COLORS.border}`,
            boxShadow: SEO_COLORS.shadowSubtle,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Nivel 1: H1 único */}
          <div
            style={{
              width: "100%",
              padding: "22px 24px",
              borderRadius: 20,
              backgroundColor: SEO_COLORS.bg,
              border: `2px solid ${SEO_COLORS.primary}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: h1Enter,
              translate: `0px ${interpolate(h1Enter, [0, 1], [14, 0])}px`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 10,
                  backgroundColor: SEO_COLORS.primary,
                  fontFamily: SEO_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: SEO_COLORS.bg,
                }}
              >
                H1
              </span>
              <span
                style={{
                  fontFamily: SEO_FONTS.display,
                  fontSize: 27,
                  fontWeight: 800,
                  color: SEO_COLORS.ink,
                }}
              >
                Título principal único
              </span>
            </div>
            <span
              style={{
                fontFamily: SEO_FONTS.body,
                fontSize: 18,
                fontWeight: 600,
                color: SEO_COLORS.primary,
              }}
            >
              Tema central
            </span>
          </div>

          {/* Conector vertical H1 -> H2/H3 */}
          <div
            style={{
              width: 2,
              height: Math.round(34 * connectorProgress),
              backgroundColor: SEO_COLORS.secondary,
            }}
          />

          {/* Nivel 2: H2 / H3 */}
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 18,
              opacity: h2Enter,
              translate: `0px ${interpolate(h2Enter, [0, 1], [14, 0])}px`,
            }}
          >
            {[
              { tag: "H2", label: "Servicios", detail: "Bloques concretos" },
              { tag: "H2 / H3", label: "Casos reales", detail: "Evidencia verificable" },
            ].map((node) => (
              <div
                key={node.label}
                style={{
                  padding: "20px 20px",
                  borderRadius: 18,
                  backgroundColor: SEO_COLORS.bg,
                  border: `1.5px solid ${SEO_COLORS.borderActive}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    alignSelf: "flex-start",
                    padding: "4px 10px",
                    borderRadius: 8,
                    backgroundColor: SEO_COLORS.surface,
                    fontFamily: SEO_FONTS.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: SEO_COLORS.primary,
                  }}
                >
                  {node.tag}
                </span>
                <div
                  style={{
                    fontFamily: SEO_FONTS.display,
                    fontSize: 24,
                    fontWeight: 700,
                    color: SEO_COLORS.ink,
                  }}
                >
                  {node.label}
                </div>
                <div
                  style={{
                    fontFamily: SEO_FONTS.body,
                    fontSize: 18,
                    fontWeight: 500,
                    color: SEO_COLORS.inkMuted,
                  }}
                >
                  {node.detail}
                </div>
              </div>
            ))}
          </div>

          {/* Conector hacia enlaces internos */}
          <div
            style={{
              width: "68%",
              height: 2,
              backgroundColor: SEO_COLORS.borderActive,
              marginTop: 22,
              marginBottom: 22,
              opacity: connectorProgress,
            }}
          />

          {/* Nivel 3: Enlaces internos */}
          <div
            style={{
              width: "100%",
              padding: "18px 22px",
              borderRadius: 18,
              backgroundColor: SEO_COLORS.bg,
              border: `1.5px solid ${SEO_COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: linksEnter,
              translate: `0px ${interpolate(linksEnter, [0, 1], [12, 0])}px`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: SEO_FONTS.display,
                  fontSize: 22,
                  fontWeight: 700,
                  color: SEO_COLORS.ink,
                }}
              >
                Enlaces internos con sentido
              </div>
              <div
                style={{
                  fontFamily: SEO_FONTS.mono,
                  fontSize: 16,
                  color: SEO_COLORS.primary,
                  marginTop: 4,
                }}
              >
                /servicios  -&gt;  /casos-reales
              </div>
            </div>

            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke={SEO_COLORS.primary}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          </div>
        </div>

        {/* Conclusión concisa */}
        <div
          style={{
            fontFamily: SEO_FONTS.body,
            fontSize: 24,
            fontWeight: 600,
            color: SEO_COLORS.ink,
            textAlign: "center",
            opacity: noteEnter,
            translate: `0px ${interpolate(noteEnter, [0, 1], [10, 0])}px`,
          }}
        >
          Cuando todo compite, nada destaca.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
