import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, MOSQUITO_PALETTE } from "../components/FullBleedStage";
import { MOSQUITOS_SCENES, MOSQUITOS_SUBTITLES } from "../script";
import { MosquitoSvg, RadarGridBackdrop } from "../svg/MosquitoIllustrations";

export const Scene2SangreDulceRadar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = MOSQUITOS_SCENES.scene2SangreDulceRadar.durationInFrames;

  // Fase 1 (0 -> 175f): Mito de "Sangre dulce ❌"
  // Fase 2 (175f -> fin): Zoom-in hacia cabeza del mosquito con 3 anillos de radar
  const crossProgress = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.55 },
  });

  const sugarOpacity = interpolate(frame, [155, 195], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const radarZoom = spring({
    frame: Math.max(0, frame - 175),
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.9 },
  });

  const radarPillPop = spring({
    frame: Math.max(0, frame - 355),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });

  const ringPhases = [0, 0.33, 0.66];

  return (
    <FullBleedStage
      subtitles={MOSQUITOS_SUBTITLES.scene2SangreDulceRadar}
      durationInFrames={duration}
      transitionIn="slideLeft"
    >
      <RadarGridBackdrop
        animFrame={frame}
        cy={1060}
        accentColor={MOSQUITO_PALETTE.cyanRadar}
      />

      {/* Fase 1: Cubito de azúcar + gota dulce tachada */}
      {sugarOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: sugarOpacity,
            transform: `scale(${interpolate(sugarOpacity, [0, 1], [0.85, 1])})`,
          }}
        >
          <svg
            viewBox="0 0 1080 1920"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0 }}
          >
            {/* Gota de sangre dulce */}
            <path
              d="M 410 830 C 410 830 310 980 310 1065 C 310 1125 355 1170 410 1170 C 465 1170 510 1125 510 1065 C 510 980 410 830 410 830 Z"
              fill={MOSQUITO_PALETTE.coralHeat}
              stroke="#FECACA"
              strokeWidth="6"
              style={{
                filter: "drop-shadow(0 0 28px rgba(255, 107, 74, 0.55))",
              }}
            />

            {/* Cubito de azúcar */}
            <g transform="translate(650, 1040) rotate(-8)">
              <rect
                x="-85"
                y="-85"
                width="170"
                height="170"
                rx="24"
                fill="#F8FAFC"
                stroke="#CBD5E1"
                strokeWidth="6"
                style={{
                  filter: "drop-shadow(0 18px 36px rgba(0,0,0,0.5))",
                }}
              />
              <circle cx="-35" cy="-30" r="7" fill="#CBD5E1" />
              <circle cx="28" cy="-18" r="6" fill="#CBD5E1" />
              <circle cx="-12" cy="32" r="8" fill="#CBD5E1" />
              <circle cx="42" cy="40" r="5" fill="#CBD5E1" />
            </g>

            {/* Cruz roja ❌ */}
            <line
              x1="250"
              y1="820"
              x2={interpolate(crossProgress, [0, 1], [250, 830])}
              y2={interpolate(crossProgress, [0, 1], [820, 1220])}
              stroke="#EF4444"
              strokeWidth="26"
              strokeLinecap="round"
              style={{
                filter: "drop-shadow(0 0 22px rgba(239, 68, 68, 0.85))",
              }}
            />
            <line
              x1="830"
              y1="820"
              x2={interpolate(crossProgress, [0, 1], [830, 250])}
              y2={interpolate(crossProgress, [0, 1], [820, 1220])}
              stroke="#EF4444"
              strokeWidth="26"
              strokeLinecap="round"
              style={{
                filter: "drop-shadow(0 0 22px rgba(239, 68, 68, 0.85))",
              }}
            />
          </svg>

          <div
            style={{
              position: "absolute",
              bottom: 330,
              left: "50%",
              transform: "translateX(-50%)",
              padding: "18px 40px",
              borderRadius: 24,
              backgroundColor: "rgba(15, 23, 42, 0.92)",
              border: "3px solid #EF4444",
              color: "#FFFFFF",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 42,
              fontWeight: 900,
              whiteSpace: "nowrap",
              boxShadow: "0 0 32px rgba(239, 68, 68, 0.45)",
            }}
          >
            Sangre dulce ❌
          </div>
        </div>
      ) : null}

      {/* Fase 2: Zoom-in hacia cabeza del mosquito con 3 anillos de radar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: radarZoom,
          transform: `scale(${interpolate(radarZoom, [0, 1], [0.55, 1.35])})`,
          transformOrigin: "50% 56%",
        }}
      >
        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* 3 anillos de radar pulsando desde la cabeza/antenas */}
          {ringPhases.map((offset, idx) => {
            const t = (frame * 0.018 + offset) % 1;
            const r = interpolate(t, [0, 1], [40, 420]);
            const op = interpolate(t, [0, 0.25, 1], [0, 0.85, 0]);
            return (
              <circle
                key={idx}
                cx={580}
                cy={1035}
                r={r}
                fill="none"
                stroke={MOSQUITO_PALETTE.cyanRadar}
                strokeWidth="5"
                opacity={op}
                style={{
                  filter: "drop-shadow(0 0 16px rgba(56, 189, 248, 0.8))",
                }}
              />
            );
          })}

          <MosquitoSvg
            x={500}
            y={1060}
            scale={3.1}
            rotation={-6}
            animFrame={frame}
            glowColor={MOSQUITO_PALETTE.cyanRadar}
          />
        </svg>
      </div>

      {/* Badge "3 radares invisibles" */}
      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(radarPillPop, [0, 1], [0.78, 1])})`,
          opacity: radarPillPop,
          padding: "20px 44px",
          borderRadius: 28,
          backgroundColor: "rgba(11, 18, 32, 0.92)",
          border: `3.5px solid ${MOSQUITO_PALETTE.cyanRadar}`,
          color: MOSQUITO_PALETTE.cyanLight,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 42,
          fontWeight: 900,
          boxShadow: "0 0 38px rgba(56, 189, 248, 0.45)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        📡 3 radares invisibles
      </div>
    </FullBleedStage>
  );
};
