import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CrossSectionStage, EMPACHO_PALETTE } from "../components/CrossSectionStage";
import { EMPACHO_SCENES, EMPACHO_SUBTITLES } from "../script";
import {
  BedroomCrossSectionBackdrop,
  ProneCharacter,
} from "../svg/EmpachoIllustrations";

export const Scene4SpineZoom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Zoom progresivo hacia la espalda baja / columna
  const zoom = interpolate(frame, [0, 310], [1, 1.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lensEnter = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.8 },
  });

  const pulse = 1 + Math.sin(frame * 0.14) * 0.04;

  return (
    <CrossSectionStage
      subtitles={EMPACHO_SUBTITLES.scene4SpineZoom}
      durationInFrames={EMPACHO_SCENES.scene4SpineZoom.durationInFrames}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "60% 56%",
        }}
      >
        <BedroomCrossSectionBackdrop lampIntensity={0.75} />
        <svg
          viewBox="0 0 992 1100"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          <g transform="translate(80, 555)">
            <ProneCharacter mood="surprised" bellyGlow={0.15} />
          </g>
        </svg>
      </div>

      {/* Lupa circular iluminada en cian (#38BDF8) sobre la espalda baja */}
      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="spineLensFill" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
            <stop offset="75%" stopColor="#0F172A" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.18" />
          </radialGradient>
        </defs>

        <g
          transform={`translate(565, 575) scale(${interpolate(lensEnter, [0, 1], [0.55, pulse])})`}
          opacity={lensEnter}
        >
          {/* Halo exterior cian */}
          <circle
            cx="0"
            cy="0"
            r="175"
            fill="url(#spineLensFill)"
            stroke={EMPACHO_PALETTE.cyanFascia}
            strokeWidth="8"
            style={{ filter: "drop-shadow(0 0 24px rgba(56, 189, 248, 0.75))" }}
          />
          <circle
            cx="0"
            cy="0"
            r="152"
            fill="none"
            stroke="rgba(255, 255, 255, 0.35)"
            strokeWidth="2.5"
            strokeDasharray="10 10"
          />

          {/* Vista previa de vértebras y línea de fascia dentro de la lupa */}
          <g opacity="0.9">
            {[-65, -22, 21, 64].map((vx) => (
              <rect
                key={vx}
                x={vx - 14}
                y="24"
                width="28"
                height="20"
                rx="6"
                fill="rgba(226, 232, 240, 0.75)"
              />
            ))}
            <path
              d="M -115 -14 Q 0 -30 115 -14"
              fill="none"
              stroke={EMPACHO_PALETTE.cyanFascia}
              strokeWidth="7"
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 10px #38BDF8)" }}
            />
          </g>

          {/* Mango de la lupa */}
          <line
            x1="124"
            y1="124"
            x2="225"
            y2="225"
            stroke="#38BDF8"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <line
            x1="124"
            y1="124"
            x2="225"
            y2="225"
            stroke="#E0F2FE"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>
      </svg>

      {/* Etiqueta superior del zoom */}
      <div
        style={{
          position: "absolute",
          top: 150,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(lensEnter, [0, 1], [0.85, 1])})`,
          opacity: lensEnter,
          padding: "14px 28px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: `2.5px solid ${EMPACHO_PALETTE.cyanFascia}`,
          color: EMPACHO_PALETTE.cyanFascia,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 32,
          fontWeight: 800,
          boxShadow: "0 0 24px rgba(56, 189, 248, 0.35)",
          whiteSpace: "nowrap",
        }}
      >
        Zoom a la espalda baja 🔍
      </div>
    </CrossSectionStage>
  );
};
