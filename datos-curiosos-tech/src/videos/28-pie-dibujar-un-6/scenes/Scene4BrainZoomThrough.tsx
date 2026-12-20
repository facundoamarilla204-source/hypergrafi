import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, PIE_SEIS_PALETTE } from "../components/FullBleedStage";
import { PIE_SEIS_SCENES, PIE_SEIS_SUBTITLES } from "../script";

export const Scene4BrainZoomThrough: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.85 },
  });

  const leftHemiGlow = spring({
    frame: Math.max(0, frame - 270),
    fps,
    config: { damping: 14, stiffness: 190, mass: 0.7 },
  });

  const pulseOffset = -(frame * 7.5);
  const camScale = interpolate(zoomIn, [0, 1], [0.82, 1.05]);

  return (
    <FullBleedStage
      subtitles={PIE_SEIS_SUBTITLES.scene4BrainZoomThrough}
      durationInFrames={PIE_SEIS_SCENES.scene4BrainZoomThrough.durationInFrames}
      transitionIn="zoom"
    >
      {/* Fondo neuronal full-bleed */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 44%, #162B3A 0%, #0D1729 55%, #070C17 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
        }}
      >
        {/* Silueta de cabeza y torso en transparencia */}
        <circle
          cx="540"
          cy="780"
          r="285"
          fill="rgba(56, 189, 248, 0.06)"
          stroke="rgba(56, 189, 248, 0.25)"
          strokeWidth="4"
        />
        <path
          d="M 270 1180 C 310 1070, 770 1070, 810 1180 L 850 1850 L 230 1850 Z"
          fill="rgba(56, 189, 248, 0.05)"
          stroke="rgba(56, 189, 248, 0.18)"
          strokeWidth="3"
        />

        {/* Cerebro dividido en dos hemisferios */}
        <g transform="translate(540, 770)">
          {/* Hemisferio derecho (tenue) */}
          <path
            d="M 10 -175 C 125 -175, 198 -90, 192 20 C 188 118, 118 175, 10 165 Z"
            fill="rgba(148, 163, 184, 0.16)"
            stroke="#64748B"
            strokeWidth="5"
          />

          {/* Hemisferio izquierdo iluminado en verde menta (#34D399) */}
          <path
            d="M -10 -175 C -125 -175, -198 -90, -192 20 C -188 118, -118 175, -10 165 Z"
            fill={`rgba(52, 211, 153, ${0.28 + leftHemiGlow * 0.34})`}
            stroke={PIE_SEIS_PALETTE.mintBrain}
            strokeWidth={7 + leftHemiGlow * 4}
            style={{
              filter: "drop-shadow(0 0 28px rgba(52, 211, 153, 0.8))",
            }}
          />
          {/* Pliegues cerebrales internos */}
          <path
            d="M -140 -40 Q -85 -75 -45 -25 M -150 45 Q -95 10 -45 60 M -110 -110 Q -65 -130 -35 -95"
            fill="none"
            stroke="#A7F3D0"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        {/* Dos líneas de energía bajando del hemisferio izquierdo hacia mano derecha y pie derecho */}
        <g style={{ filter: "drop-shadow(0 0 14px rgba(52, 211, 153, 0.85))" }}>
          {/* Línea hacia Mano Derecha */}
          <path
            d="M 445 920 C 445 1080, 680 1120, 775 1310"
            fill="none"
            stroke={PIE_SEIS_PALETTE.mintBrain}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="28 22"
            strokeDashoffset={pulseOffset}
          />
          {/* Línea hacia Pie Derecho */}
          <path
            d="M 430 925 C 430 1160, 625 1300, 675 1620"
            fill="none"
            stroke={PIE_SEIS_PALETTE.cyanClockwise}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="28 22"
            strokeDashoffset={pulseOffset - 18}
          />
        </g>

        {/* Nodos destino: Mano derecha y Pie derecho */}
        <g transform="translate(775, 1345)">
          <circle cx="0" cy="0" r="46" fill="rgba(15, 23, 42, 0.9)" stroke={PIE_SEIS_PALETTE.mintBrain} strokeWidth="5" />
          <text x="0" y="14" textAnchor="middle" fontSize="42">✋</text>
        </g>
        <g transform="translate(675, 1650)">
          <circle cx="0" cy="0" r="46" fill="rgba(15, 23, 42, 0.9)" stroke={PIE_SEIS_PALETTE.cyanClockwise} strokeWidth="5" />
          <text x="0" y="14" textAnchor="middle" fontSize="42">🦶</text>
        </g>
      </svg>

      {/* Etiqueta Hemisferio Izquierdo */}
      <div
        style={{
          position: "absolute",
          top: 535,
          left: 72,
          padding: "14px 28px",
          borderRadius: 22,
          backgroundColor: "rgba(11, 18, 32, 0.92)",
          border: `3px solid ${PIE_SEIS_PALETTE.mintBrain}`,
          color: PIE_SEIS_PALETTE.mintBrain,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 34,
          fontWeight: 900,
          boxShadow: "0 0 30px rgba(52, 211, 153, 0.5)",
          opacity: 0.4 + leftHemiGlow * 0.6,
          zIndex: 20,
        }}
      >
        Hemisferio izquierdo 🧠
      </div>

      {/* Etiquetas Mano derecha y Pie derecho */}
      <div
        style={{
          position: "absolute",
          top: 1385,
          right: 76,
          padding: "10px 22px",
          borderRadius: 16,
          backgroundColor: "rgba(11, 18, 32, 0.9)",
          border: `2.5px solid ${PIE_SEIS_PALETTE.mintBrain}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 28,
          fontWeight: 800,
          zIndex: 20,
        }}
      >
        Mano derecha
      </div>
      <div
        style={{
          position: "absolute",
          top: 1695,
          right: 175,
          padding: "10px 22px",
          borderRadius: 16,
          backgroundColor: "rgba(11, 18, 32, 0.9)",
          border: `2.5px solid ${PIE_SEIS_PALETTE.cyanClockwise}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 28,
          fontWeight: 800,
          zIndex: 20,
        }}
      >
        Pie derecho
      </div>
    </FullBleedStage>
  );
};
