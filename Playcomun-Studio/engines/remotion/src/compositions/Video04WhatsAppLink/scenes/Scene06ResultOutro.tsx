import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrandOutro,
  DashedConnector,
  MOTION_EASE,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
} from "../../../shared";
import { WA_EXAMPLE } from "../data";

/**
 * Escena 06 — Resultado en tiempo real + Cierre (0:41.07 – 0:53.00 | frames 1232–1590 | duration 358)
 * Micro-cortes:
 * - f0   (41.1s): Avión de papel lineal vuela a lo largo de una curva punteada violeta
 * - f66  (43.3s): Entra la burbuja de chat lista para enviar ("Hola quiero info" + doble check violeta)
 * - f130 (45.4s): Remate con palabra clave grande `WHATSAPP` en #7C3AED ("Sin agendar nada.")
 * - f178 (47.0s): Cierre limpio reutilizable `BrandOutro` ("Guardá este video... en tu negocio.")
 */
export const Scene06ResultOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Paper plane flies along curve (f4..f54)
  const planeProgress = interpolate(frame, [4, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });
  const planeX = interpolate(planeProgress, [0, 1], [-220, 0]);
  const planeY = interpolate(planeProgress, [0, 0.5, 1], [60, -24, 0]);
  const planeRotate = interpolate(planeProgress, [0, 1], [-18, 0]);

  // Chat bubble pops in on "con el mensaje listo para enviar" (f64)
  const bubblePop = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: MOTION_SPRING.snappy,
  });

  // Big WHATSAPP keyword pops on "Sin agendar nada" (f126)
  const keywordPop = spring({
    frame: Math.max(0, frame - 126),
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.8 },
  });

  // Subtle shift up when BrandOutro enters at f176 ("Guardá este video...")
  const outroEnter = spring({
    frame: Math.max(0, frame - 176),
    fps,
    config: MOTION_SPRING.smooth,
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${TUTORIAL_COLORS.white} 0%, ${TUTORIAL_COLORS.lavender} 100%)`,
        paddingTop: REELS_SAFE_ZONES.top + 16,
        paddingBottom: REELS_SAFE_ZONES.bottom + 10,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
      }}
    >
      {/* Top: Big Kinetic Keyword WHATSAPP */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 10,
          opacity: keywordPop,
          transform: `scale(${interpolate(keywordPop, [0, 1], [0.84, 1])})`,
        }}
      >
        <div
          style={{
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
            color: TUTORIAL_COLORS.primary,
          }}
        >
          WHATSAPP
        </div>
        <div
          style={{
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 34,
            fontWeight: 700,
            fontStyle: "italic",
            color: TUTORIAL_COLORS.text,
          }}
        >
          Directo · Sin agendar nada
        </div>
      </div>

      {/* Middle: Paper Plane + Dashed Trail + Ready-to-Send Chat Bubble */}
      <div
        style={{
          width: "100%",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        {/* Linear Paper Plane */}
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: 30,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2.5px solid ${TUTORIAL_COLORS.primaryLight}`,
            boxShadow: "0 20px 48px rgba(124, 58, 237, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: interpolate(planeProgress, [0, 0.2], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translate(${planeX}px, ${planeY}px) rotate(${planeRotate}deg)`,
          }}
        >
          <svg width="56" height="56" viewBox="0 0 36 36" fill="none">
            <path
              d="M31 5L15 21M31 5L21.5 31L15 21L5 14.5L31 5Z"
              stroke={TUTORIAL_COLORS.primary}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Curved Dashed Trail */}
        <DashedConnector
          idSuffix="s6-plane-to-chat"
          width={220}
          height={64}
          d="M 110 4 C 110 34, 155 32, 110 60"
          color={TUTORIAL_COLORS.primary}
          strokeWidth={3.5}
          delayFrames={32}
          durationFrames={20}
          startDot={{ x: 110, y: 4 }}
          endDot={{ x: 110, y: 60 }}
        />

        {/* Ready-to-Send Chat Bubble */}
        <div
          style={{
            width: "100%",
            maxWidth: 740,
            padding: "26px 32px",
            borderRadius: "28px 28px 8px 28px",
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2.5px solid ${TUTORIAL_COLORS.primary}`,
            boxShadow: "0 24px 58px rgba(124, 58, 237, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            opacity: bubblePop,
            transform: `scale(${interpolate(bubblePop, [0, 1], [0.84, 1])}) translateY(${interpolate(
              bubblePop,
              [0, 1],
              [22, 0]
            )}px)`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 19,
                fontWeight: 600,
                color: TUTORIAL_COLORS.textMuted,
              }}
            >
              Mensaje listo para enviar
            </span>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 40,
                fontWeight: 800,
                color: TUTORIAL_COLORS.text,
                letterSpacing: "-0.02em",
              }}
            >
              {WA_EXAMPLE.decodedMsg}
            </span>
          </div>

          {/* Violet Double Check ✓✓ */}
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              backgroundColor: TUTORIAL_COLORS.lavender,
              border: `2px solid ${TUTORIAL_COLORS.primaryLight}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="34" height="34" viewBox="0 0 28 28" fill="none">
              <path
                d="M4 15L9.5 20.5L20 9.5"
                stroke={TUTORIAL_COLORS.primary}
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M11 17.5L13.5 20L24 9.5"
                stroke={TUTORIAL_COLORS.primary}
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Reusable Brand Outro */}
      <div
        style={{
          width: "100%",
          opacity: outroEnter,
          transform: `translateY(${interpolate(outroEnter, [0, 1], [28, 0])}px)`,
        }}
      >
        <BrandOutro
          delayFrames={176}
          services="Desarrollo · Diseño · Soluciones digitales"
          tagline="Tecnología que podés aplicar."
        />
      </div>
    </AbsoluteFill>
  );
};
