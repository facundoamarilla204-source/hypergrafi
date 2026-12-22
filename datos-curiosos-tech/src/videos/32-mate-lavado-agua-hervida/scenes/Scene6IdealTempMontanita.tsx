import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, MATE_PALETTE } from "../components/FullBleedStage";
import { MATE_LAVADO_SCENES, MATE_LAVADO_SUBTITLES } from "../script";

export const Scene6IdealTempMontanita: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tempBadge = spring({
    frame: Math.max(0, frame - 65),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  const montanitaBadge = spring({
    frame: Math.max(0, frame - 220),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  const finalBadge = spring({
    frame: Math.max(0, frame - 390),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  const pourOffset = -(frame * 8);

  return (
    <FullBleedStage
      subtitles={MATE_LAVADO_SUBTITLES.scene6IdealTempMontanita}
      durationInFrames={MATE_LAVADO_SCENES.scene6IdealTempMontanita.durationInFrames}
      transitionIn="slideUp"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 54%, #10322E 0%, #0B1624 60%, #070C17 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Corte transversal del mate mostrando la montañita seca a la derecha y agua tibia a la izquierda */}
        <g transform="translate(540, 1180)">
          {/* Exterior del mate en corte */}
          <path
            d="M -230 -210 C -310 20, -270 295, 0 305 C 270 295, 310 20, 230 -210 Z"
            fill="#5C3A24"
            stroke="#8B5A3C"
            strokeWidth="12"
          />
          {/* Cavidad interior */}
          <path
            d="M -196 -192 C -264 10, -230 258, 0 268 C 230 258, 264 10, 196 -192 Z"
            fill="#0F172A"
          />

          {/* Lado izquierdo: agua a 75–80°C (cian/verde menta) */}
          <path
            d="M -215 -10 C -225 140, -155 258, 0 264 L 0 -10 Z"
            fill="rgba(56, 189, 248, 0.35)"
          />

          {/* Lado derecho: MONTAÑITA seca de reserva de yerba */}
          <path
            d="M -30 262 C 10 80, 65 -145, 192 -165 C 238 15, 210 252, 0 264 Z"
            fill="#15803D"
            stroke={MATE_PALETTE.mintIdeal}
            strokeWidth="6"
          />

          {/* Bombilla ubicada en el lado húmedo izquierdo */}
          <line
            x1="-120"
            y1="-310"
            x2="-95"
            y2="215"
            stroke="#CBD5E1"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <ellipse cx="-95" cy="218" rx="34" ry="18" fill="#94A3B8" />

          {/* Chorro suave de agua a 75–80°C cayendo sobre la bombilla (lado izquierdo) */}
          <line
            x1="-155"
            y1="-420"
            x2="-115"
            y2="-25"
            stroke={MATE_PALETTE.cyanWater}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="24 16"
            strokeDashoffset={pourOffset}
            style={{ filter: "drop-shadow(0 0 18px rgba(56, 189, 248, 0.9))" }}
          />

          {/* Esferas de sabor liberándose de forma lenta y pareja */}
          {[0, 1, 2, 3, 4].map((i) => {
            const prog = ((frame * 0.012 + i * 0.2) % 1);
            const sx = interpolate(prog, [0, 1], [35, -105]);
            const sy = 150 - prog * 180;
            return (
              <circle
                key={i}
                cx={sx}
                cy={sy}
                r="13"
                fill={MATE_PALETTE.amberAroma}
                opacity={Math.sin(prog * Math.PI)}
                style={{ filter: "drop-shadow(0 0 12px #FBBF24)" }}
              />
            );
          })}
        </g>
      </svg>

      {/* Pill "75–80 °C ✅" */}
      {frame >= 60 && (
        <div
          style={{
            position: "absolute",
            top: 630,
            left: 86,
            transform: `scale(${interpolate(tempBadge, [0, 1], [0.75, 1])})`,
            opacity: tempBadge,
            padding: "14px 32px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `3.5px solid ${MATE_PALETTE.cyanWater}`,
            color: MATE_PALETTE.cyanWater,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 38,
            fontWeight: 900,
            boxShadow: "0 0 30px rgba(56, 189, 248, 0.48)",
            zIndex: 22,
          }}
        >
          75–80 °C ✅
        </div>
      )}

      {/* Pill "Montañita seca 🌿" */}
      {frame >= 215 && (
        <div
          style={{
            position: "absolute",
            top: 760,
            right: 76,
            transform: `scale(${interpolate(montanitaBadge, [0, 1], [0.75, 1])})`,
            opacity: montanitaBadge,
            padding: "14px 30px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 28, 22, 0.94)",
            border: `3.5px solid ${MATE_PALETTE.mintIdeal}`,
            color: MATE_PALETTE.mintIdeal,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 900,
            boxShadow: "0 0 30px rgba(52, 211, 153, 0.45)",
            zIndex: 22,
          }}
        >
          Montañita seca 🌿
        </div>
      )}

      {/* Badge inferior "Rinde todo el termo ✅" */}
      {frame >= 385 && (
        <div
          style={{
            position: "absolute",
            bottom: 270,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(finalBadge, [0, 1], [0.75, 1])})`,
            opacity: finalBadge,
            padding: "18px 40px",
            borderRadius: 26,
            backgroundColor: "rgba(11, 18, 32, 0.95)",
            border: `4px solid ${MATE_PALETTE.mintIdeal}`,
            color: MATE_PALETTE.mintIdeal,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 38px rgba(52, 211, 153, 0.55)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Rinde todo el termo ✅
        </div>
      )}
    </FullBleedStage>
  );
};
