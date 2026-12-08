import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../../theme/brand";
import { CONTINUITY_EASE } from "../../../animations/motion";
import { Episode03Frame } from "../components/Episode03Frame";
import { CoupleObservingPropertyGraphic } from "../illustrations/EditorialCharactersAndIcons";
import {
  IsometricKeys3D,
  IsometricModernHouse3D,
} from "../illustrations/Isometric3DObjects";
import { ISO_PALETTE } from "../illustrations/palette3d";

interface Scene07PreguntaProps {
  durationInFrames: number;
}

/**
 * ESCENA 7 — PREGUNTA AL ESPECTADOR (40–46s)
 * - Pareja de personajes ilustrados observando una casa moderna luminosa.
 * - Estilo cálido, profesional y cercano con movimiento sutil de cámara y parallax.
 * - Animación tipográfica escalonada por palabras: "¿ESTÁS BUSCANDO TU PRIMERA PROPIEDAD?".
 */
export const Scene07Pregunta: React.FC<Scene07PreguntaProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Movimiento suave de cámara + parallax entre pareja (primer plano) y casa (plano medio)
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CONTINUITY_EASE,
  });
  const bgParallaxX = interpolate(frame, [0, durationInFrames], [14, -14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fgParallaxX = interpolate(frame, [0, durationInFrames], [-10, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headlineTokens = [
    { text: "¿ESTÁS", red: false },
    { text: "BUSCANDO", red: false },
    { text: "TU", red: false },
    { text: "PRIMERA", red: true },
    { text: "PROPIEDAD?", red: true },
  ];

  const keyAngle = Math.sin(frame * 0.08) * 10;

  return (
    <Episode03Frame
      sceneNumber="06 · Tu próximo paso"
      category="Primera compra"
      tone="ivory"
      durationInFrames={durationInFrames}
      watermarkOpacity={0.055}
    >
      {/* Animación tipográfica escalonada palabra por palabra */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px 16px",
          alignItems: "baseline",
        }}
      >
        {headlineTokens.map((tok, idx) => {
          const p = spring({
            frame: Math.max(0, frame - idx * 5),
            fps,
            config: { damping: 18, stiffness: 165, mass: 0.8 },
          });
          return (
            <span
              key={tok.text}
              style={{
                fontFamily: FONT_BODY,
                fontSize: 64,
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                color: tok.red ? BRAND_COLORS.red : BRAND_COLORS.graphite,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
                display: "inline-block",
              }}
            >
              {tok.text}
            </span>
          );
        })}
      </div>

      {/* Composición ilustrada cálida con profundidad y parallax */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 18,
        }}
      >
        <div
          style={{
            width: "100%",
            height: 760,
            borderRadius: 34,
            backgroundColor: BRAND_COLORS.white,
            border: `2px solid ${BRAND_COLORS.hairline}`,
            boxShadow: ISO_PALETTE.shadowCard,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <svg
            width="908"
            height="760"
            viewBox="0 0 908 760"
            fill="none"
            style={{
              width: "100%",
              height: "100%",
              transform: `scale(${camScale})`,
              transformOrigin: "55% 48%",
            }}
          >
            <defs>
              <radialGradient id="ep03-warm-sun" cx="68%" cy="28%" r="58%">
                <stop offset="0%" stopColor="rgba(226, 35, 26, 0.13)" />
                <stop offset="55%" stopColor="rgba(250, 247, 242, 0.6)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
              </radialGradient>
            </defs>

            {/* Fondo cálido luminoso */}
            <rect width="908" height="760" fill={BRAND_COLORS.ivory} />
            <rect width="908" height="760" fill="url(#ep03-warm-sun)" />

            {/* Colinas arquitectónicas suaves al fondo */}
            <path
              d="M-20 510 Q280 410 560 470 T940 430 V780 H-20 Z"
              fill={ISO_PALETTE.leftFace}
            />
            <path
              d="M-20 580 Q320 500 620 555 T940 520 V780 H-20 Z"
              fill={BRAND_COLORS.white}
            />

            {/* PLANO MEDIO: Casa moderna 3D iluminada */}
            <g transform={`translate(${355 + bgParallaxX}, 78)`}>
              <IsometricModernHouse3D width={510} height={405} instantBuild />
            </g>

            {/* Detalle flotante de llaves del primer hogar */}
            <g transform={`translate(${718 + bgParallaxX * 0.6}, 64)`}>
              <circle
                cx="66"
                cy="66"
                r="62"
                fill={BRAND_COLORS.white}
                stroke={BRAND_COLORS.hairline}
                strokeWidth="2"
              />
              <g transform="translate(8, 12)">
                <IsometricKeys3D angleDeg={keyAngle} scale={0.78} />
              </g>
            </g>

            {/* PRIMER PLANO: Pareja ilustrada observando su futura propiedad */}
            <g transform={`translate(${64 + fgParallaxX}, 442) scale(1.26)`}>
              <CoupleObservingPropertyGraphic breathePhase={frame * 0.08} />
            </g>

            {/* Etiqueta cálida inferior derecha */}
            <g transform="translate(486, 650)">
              <rect
                x="0"
                y="0"
                width="372"
                height="62"
                rx="31"
                fill={BRAND_COLORS.graphite}
              />
              <circle cx="30" cy="31" r="7" fill={BRAND_COLORS.red} />
              <text
                x="202"
                y="39"
                textAnchor="middle"
                fill={BRAND_COLORS.ivory}
                fontFamily={FONT_BODY}
                fontSize="21"
                fontWeight="700"
              >
                Decidí con información clara
              </text>
            </g>
          </svg>
        </div>
      </div>
    </Episode03Frame>
  );
};
