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
import { EditorialLightBackdrop } from "../components/PlaycomunPrimitives";
import {
  REEL_COLORS,
  REEL_FONTS,
  REEL_SAFE_ZONE,
  REEL_SPRING,
} from "../tokens";

/**
 * Escena 6 — BrandOutro (17.5–20 s | 75 frames @ 30 fps)
 * Cierre editorial propio de Playcomun: aire, jerarquía tipográfica directa,
 * emblema plano oficial libre sobre el lienzo, CTA claro y enlace compacto a playcomun.com.
 */
export const BrandOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoEnter = spring({
    frame,
    fps,
    config: REEL_SPRING.smooth,
  });

  const headlineEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: REEL_SPRING.crisp,
  });

  const domainEnter = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: REEL_SPRING.crisp,
  });

  return (
    <AbsoluteFill>
      <EditorialLightBackdrop variant="accent" />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingTop: 180,
          paddingBottom: 390,
          paddingLeft: REEL_SAFE_ZONE.left,
          paddingRight: REEL_SAFE_ZONE.right,
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 820,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Emblema plano 2D oficial de Playcomun */}
          <div
            style={{
              opacity: logoEnter,
              translate: `0px ${interpolate(logoEnter, [0, 1], [16, 0])}px`,
              marginBottom: 56,
            }}
          >
            <Img
              src={staticFile("logos/logo.png")}
              style={{
                height: 112,
                width: "auto",
                display: "block",
                objectFit: "contain",
              }}
            />
          </div>

          {/* CTA directo como titular limpio (sin caja ni subtítulos innecesarios) */}
          <div
            style={{
              fontFamily: REEL_FONTS.display,
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: REEL_COLORS.ink,
              marginBottom: 44,
              opacity: headlineEnter,
              translate: `0px ${interpolate(headlineEnter, [0, 1], [20, 0])}px`,
            }}
          >
            Mandanos un mensaje privado
            <br />
            con tu rubro
            <span style={{ color: REEL_COLORS.primary }}>.</span>
          </div>

          {/* Dominio en pill sobrio lavanda */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "14px 30px",
              borderRadius: 999,
              backgroundColor: REEL_COLORS.surface,
              border: `1.5px solid ${REEL_COLORS.borderActive}`,
              opacity: domainEnter,
              translate: `0px ${interpolate(domainEnter, [0, 1], [12, 0])}px`,
            }}
          >
            <span
              style={{
                fontFamily: REEL_FONTS.body,
                fontSize: 28,
                fontWeight: 600,
                letterSpacing: "0.01em",
                color: REEL_COLORS.primary,
              }}
            >
              playcomun.com
            </span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke={REEL_COLORS.primary}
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
