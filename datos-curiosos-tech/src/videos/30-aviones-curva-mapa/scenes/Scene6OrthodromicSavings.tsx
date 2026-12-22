import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { AVIONES_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { AVIONES_CURVA_SCENES, AVIONES_CURVA_SUBTITLES } from "../script";
import { AirplaneIcon, StylizedWorldMapSvg } from "../svg/AvionesCurvaIllustrations";

export const Scene6OrthodromicSavings: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({
    frame: Math.max(0, frame - 75),
    fps,
    config: { damping: 14, stiffness: 205, mass: 0.65 },
  });

  const savingsPop = spring({
    frame: Math.max(0, frame - 365),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  const planeT = interpolate(frame, [40, 520], [0.05, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const planeX = interpolate(planeT, [0, 1], [150, 930]);
  const planeY = 1230 - Math.sin(planeT * Math.PI) * 320;
  const planeRot = interpolate(planeT, [0, 0.5, 1], [-36, 0, 36]);

  return (
    <FullBleedStage
      subtitles={AVIONES_CURVA_SUBTITLES.scene6OrthodromicSavings}
      durationInFrames={AVIONES_CURVA_SCENES.scene6OrthodromicSavings.durationInFrames}
      transitionIn="slideLeft"
    >
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <rect x="0" y="0" width="1080" height="1920" fill="#081121" />
        <StylizedWorldMapSvg x={20} y={590} width={1040} height={860} />

        {/* Línea recta falsa en mapa plano (coral, tachada visualmente con opacidad baja) */}
        <line
          x1="150"
          y1="1230"
          x2="930"
          y2="1230"
          stroke={AVIONES_PALETTE.coralFalse}
          strokeWidth="9"
          strokeDasharray="18 18"
          opacity="0.55"
        />

        {/* Ruta ortodrómica real en verde menta brillante (#34D399) */}
        <path
          d="M 150 1230 Q 540 590 930 1230"
          fill="none"
          stroke={AVIONES_PALETTE.mintTrue}
          strokeWidth="14"
          strokeLinecap="round"
          style={{ filter: "drop-shadow(0 0 24px rgba(52, 211, 153, 0.95))" }}
        />

        <circle cx="150" cy="1230" r="16" fill={AVIONES_PALETTE.amberPlane} stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="930" cy="1230" r="16" fill={AVIONES_PALETTE.amberPlane} stroke="#FFFFFF" strokeWidth="4" />

        <AirplaneIcon x={planeX} y={planeY} rotationDeg={planeRot} scale={1.4} />
      </svg>

      {/* Pill "Ruta ortodrómica ✈️" */}
      {frame >= 70 && (
        <div
          style={{
            position: "absolute",
            top: 635,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(titleEnter, [0, 1], [0.75, 1])})`,
            opacity: titleEnter,
            padding: "14px 34px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `3px solid ${AVIONES_PALETTE.cyanRoute}`,
            color: AVIONES_PALETTE.cyanRoute,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 38,
            fontWeight: 900,
            boxShadow: "0 0 30px rgba(56, 189, 248, 0.45)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Ruta ortodrómica ✈️
        </div>
      )}

      {/* Badge verde menta: "Ahorra km y combustible ⛽✅" */}
      {frame >= 360 && (
        <div
          style={{
            position: "absolute",
            bottom: 300,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(savingsPop, [0, 1], [0.72, 1])})`,
            opacity: savingsPop,
            padding: "20px 42px",
            borderRadius: 28,
            backgroundColor: "rgba(11, 18, 32, 0.95)",
            border: `4px solid ${AVIONES_PALETTE.mintTrue}`,
            color: AVIONES_PALETTE.mintTrue,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 42,
            fontWeight: 900,
            boxShadow: "0 0 42px rgba(52, 211, 153, 0.6)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Ahorra km y combustible ⛽✅
        </div>
      )}
    </FullBleedStage>
  );
};
