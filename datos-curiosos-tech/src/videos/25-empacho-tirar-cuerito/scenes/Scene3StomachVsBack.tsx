import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CrossSectionStage, EMPACHO_PALETTE } from "../components/CrossSectionStage";
import { EMPACHO_SCENES, EMPACHO_SUBTITLES } from "../script";

export const Scene3StomachVsBack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const xrayEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 160, mass: 0.85 },
  });

  const stomachTagEnter = spring({
    frame: Math.max(0, frame - 160),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.7 },
  });

  const backTagEnter = spring({
    frame: Math.max(0, frame - 380),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.7 },
  });

  // Movimiento lento de partículas de comida y burbujas en el estómago
  const slowDrift = (frame * 0.55) % 40;
  const bubbleY = (frame * 0.8) % 36;

  return (
    <CrossSectionStage
      subtitles={EMPACHO_SUBTITLES.scene3StomachVsBack}
      durationInFrames={EMPACHO_SCENES.scene3StomachVsBack.durationInFrames}
      stageBackground="linear-gradient(180deg, #131C31 0%, #19243C 65%, #111827 100%)"
      stageBorderColor="rgba(56, 189, 248, 0.28)"
    >
      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="stomachGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor={EMPACHO_PALETTE.amberGlow} stopOpacity="0.45" />
            <stop offset="60%" stopColor={EMPACHO_PALETTE.coralHeaviness} stopOpacity="0.25" />
            <stop offset="100%" stopColor={EMPACHO_PALETTE.coralHeaviness} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Grilla médica sutil */}
        <g opacity="0.14">
          {[200, 400, 600, 800].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="1100" stroke="#38BDF8" strokeWidth="1.5" />
          ))}
          {[220, 440, 660, 880].map((y) => (
            <line key={y} x1="0" y1={y} x2="992" y2={y} stroke="#38BDF8" strokeWidth="1.5" />
          ))}
        </g>

        {/* Silueta en transparencia lateral del personaje boca abajo */}
        <g
          transform={`translate(90, 400) scale(${interpolate(xrayEnter, [0, 1], [0.95, 1])})`}
          opacity={xrayEnter}
        >
          {/* Colchón tenue de referencia */}
          <rect
            x="30"
            y="285"
            width="750"
            height="72"
            rx="28"
            fill="rgba(148, 163, 184, 0.14)"
            stroke="rgba(148, 163, 184, 0.25)"
            strokeWidth="2"
          />

          {/* Cuerpo en transparencia (radiografía) */}
          <circle
            cx="155"
            cy="185"
            r="62"
            fill="rgba(56, 189, 248, 0.1)"
            stroke="rgba(56, 189, 248, 0.45)"
            strokeWidth="4"
          />
          <path
            d="M 218 165
               C 290 120, 490 118, 610 156
               C 670 176, 730 198, 730 236
               C 730 272, 650 282, 520 282
               C 360 282, 245 268, 218 228 Z"
            fill="rgba(56, 189, 248, 0.1)"
            stroke="rgba(56, 189, 248, 0.55)"
            strokeWidth="4"
          />

          {/* Vértebras de la columna arriba (espalda limpia) */}
          <g transform="translate(295, 152)">
            {[0, 42, 84, 126, 168, 210, 252].map((vx) => (
              <rect
                key={vx}
                x={vx}
                y="0"
                width="28"
                height="20"
                rx="7"
                fill="rgba(226, 232, 240, 0.35)"
                stroke="rgba(56, 189, 248, 0.5)"
                strokeWidth="2"
              />
            ))}
          </g>

          {/* Estómago abajo/frente con glow amarillo/coral */}
          <g transform="translate(415, 222)">
            <ellipse cx="0" cy="0" rx="115" ry="68" fill="url(#stomachGlow)" />
            <path
              d="M -68 -18 C -72 -42, -18 -52, 24 -36 C 68 -20, 82 22, 48 40 C 12 56, -58 46, -68 -18 Z"
              fill="rgba(255, 107, 74, 0.35)"
              stroke={EMPACHO_PALETTE.coralHeaviness}
              strokeWidth="4"
              style={{
                filter: "drop-shadow(0 0 14px rgba(255, 107, 74, 0.6))",
              }}
            />
            {/* Comida moviéndose lento */}
            <circle cx={-26 + slowDrift * 0.25} cy="10" r="10" fill={EMPACHO_PALETTE.amberGlow} opacity="0.85" />
            <circle cx={8 - slowDrift * 0.15} cy="16" r="12" fill="#FB923C" opacity="0.8" />
            <circle cx={34 - slowDrift * 0.2} cy="4" r="8" fill={EMPACHO_PALETTE.amberLight} opacity="0.85" />
            {/* Burbujas suaves de gases */}
            <circle cx="-12" cy={-8 - bubbleY * 0.5} r="6" fill="none" stroke={EMPACHO_PALETTE.amberLight} strokeWidth="2.5" opacity="0.85" />
            <circle cx="18" cy={-4 - bubbleY * 0.4} r="5" fill="none" stroke={EMPACHO_PALETTE.amberLight} strokeWidth="2.5" opacity="0.75" />
            <circle cx="-34" cy={-2 - bubbleY * 0.35} r="4.5" fill="none" stroke={EMPACHO_PALETTE.amberLight} strokeWidth="2" opacity="0.7" />
          </g>

          {/* Flecha cian señalando la espalda arriba */}
          <g opacity={backTagEnter}>
            <path
              d="M 455 45 L 455 128"
              stroke={EMPACHO_PALETTE.cyanFascia}
              strokeWidth="6"
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 10px rgba(56, 189, 248, 0.7))" }}
            />
            <polygon
              points="455,140 442,118 468,118"
              fill={EMPACHO_PALETTE.cyanFascia}
            />
          </g>
        </g>
      </svg>

      {/* Etiqueta arriba: "Acá no hay comida pegada ❌" */}
      <div
        style={{
          position: "absolute",
          top: 265,
          left: "50%",
          transform: `translate(-50%, ${interpolate(backTagEnter, [0, 1], [16, 0])}px)`,
          opacity: backTagEnter,
          padding: "16px 30px",
          borderRadius: 22,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `3px solid ${EMPACHO_PALETTE.cyanFascia}`,
          color: EMPACHO_PALETTE.cyanFascia,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 34,
          fontWeight: 800,
          boxShadow: "0 0 28px rgba(56, 189, 248, 0.38)",
          whiteSpace: "nowrap",
        }}
      >
        Acá no hay comida pegada ❌
      </div>

      {/* Etiqueta abajo: "Digestión lenta" */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: "50%",
          transform: `translate(-50%, ${interpolate(stomachTagEnter, [0, 1], [16, 0])}px)`,
          opacity: stomachTagEnter,
          padding: "16px 30px",
          borderRadius: 22,
          backgroundColor: "rgba(38, 22, 24, 0.92)",
          border: `3px solid ${EMPACHO_PALETTE.coralHeaviness}`,
          color: EMPACHO_PALETTE.amberGlow,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 34,
          fontWeight: 800,
          boxShadow: "0 0 28px rgba(255, 107, 74, 0.4)",
          whiteSpace: "nowrap",
        }}
      >
        Digestión lenta · pesadez y gases
      </div>
    </CrossSectionStage>
  );
};
