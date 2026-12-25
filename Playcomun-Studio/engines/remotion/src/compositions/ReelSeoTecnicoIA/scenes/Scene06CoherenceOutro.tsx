import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SeoEditorialBackdrop } from "../components/SeoPrimitives";
import {
  SEO_COLORS,
  SEO_FONTS,
  SEO_SAFE_ZONE,
  SEO_SPRING,
} from "../tokens";

const COHERENCE_NODES = ["Inicio", "Páginas internas", "Casos reales"] as const;

/**
 * Escena 06 — Coherencia, prueba y cierre (24–30 s | frames 720–900, duración 180)
 * Vincula inicio con páginas internas y casos reales (sin humo), emblema plano 2D
 * de la nutria en cierre y llamado a la acción por mensaje privado (playcomun.com).
 */
export const Scene06CoherenceOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chainEnter = spring({
    frame,
    fps,
    config: SEO_SPRING.smooth,
  });

  const brandEnter = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: SEO_SPRING.smooth,
  });

  const ctaEnter = spring({
    frame: Math.max(0, frame - 38),
    fps,
    config: SEO_SPRING.crisp,
  });

  const domainEnter = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: SEO_SPRING.crisp,
  });

  return (
    <AbsoluteFill>
      <SeoEditorialBackdrop showGrid={false} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingTop: 180,
          paddingBottom: 380,
          paddingLeft: SEO_SAFE_ZONE.left,
          paddingRight: SEO_SAFE_ZONE.right,
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 860,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Bloque editorial de coherencia y prueba */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              marginBottom: 68,
              opacity: chainEnter,
              translate: `0px ${interpolate(chainEnter, [0, 1], [16, 0])}px`,
            }}
          >
            {COHERENCE_NODES.map((label, idx) => (
              <React.Fragment key={label}>
                <div
                  style={{
                    padding: "14px 22px",
                    borderRadius: 16,
                    backgroundColor:
                      idx === 2 ? SEO_COLORS.surface : SEO_COLORS.bg,
                    border:
                      idx === 2
                        ? `1.5px solid ${SEO_COLORS.primary}`
                        : `1.5px solid ${SEO_COLORS.border}`,
                    fontFamily: SEO_FONTS.body,
                    fontSize: 22,
                    fontWeight: 600,
                    color: idx === 2 ? SEO_COLORS.primary : SEO_COLORS.ink,
                  }}
                >
                  {label}
                </div>
                {idx < COHERENCE_NODES.length - 1 ? (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={SEO_COLORS.secondary}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                ) : null}
              </React.Fragment>
            ))}
          </div>

          {/* Emblema plano 2D oficial de Playcomun */}
          <div
            style={{
              opacity: brandEnter,
              translate: `0px ${interpolate(brandEnter, [0, 1], [14, 0])}px`,
              marginBottom: 46,
            }}
          >
            <Img
              src={staticFile("logos/logo.png")}
              style={{
                height: 108,
                width: "auto",
                display: "block",
                objectFit: "contain",
              }}
            />
          </div>

          {/* CTA claro y directo */}
          <div
            style={{
              opacity: ctaEnter,
              translate: `0px ${interpolate(ctaEnter, [0, 1], [16, 0])}px`,
              marginBottom: 40,
            }}
          >
            <div
              style={{
                fontFamily: SEO_FONTS.display,
                fontSize: 54,
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: SEO_COLORS.ink,
                marginBottom: 16,
              }}
            >
              Revisá tu jerarquía
              <span style={{ color: SEO_COLORS.primary }}>.</span>
            </div>

            <div
              style={{
                fontFamily: SEO_FONTS.body,
                fontSize: 28,
                fontWeight: 500,
                lineHeight: 1.38,
                color: SEO_COLORS.inkMuted,
                maxWidth: 700,
              }}
            >
              Si querés que miremos tu web, mandanos el enlace por mensaje privado.
            </div>
          </div>

          {/* Enlace sobrio playcomun.com */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "14px 30px",
              borderRadius: 999,
              backgroundColor: SEO_COLORS.surface,
              border: `1.5px solid ${SEO_COLORS.borderActive}`,
              opacity: domainEnter,
              translate: `0px ${interpolate(domainEnter, [0, 1], [10, 0])}px`,
            }}
          >
            <span
              style={{
                fontFamily: SEO_FONTS.body,
                fontSize: 26,
                fontWeight: 600,
                letterSpacing: "0.01em",
                color: SEO_COLORS.primary,
              }}
            >
              playcomun.com
            </span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke={SEO_COLORS.primary}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
