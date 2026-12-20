import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { AVIONES_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { AVIONES_CURVA_SCENES, AVIONES_CURVA_SUBTITLES } from "../script";
import { AirplaneIcon, StylizedWorldMapSvg } from "../svg/AvionesCurvaIllustrations";

export const Scene2FlatMapCurve: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const straightDraw = interpolate(frame, [40, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const curveDraw = interpolate(frame, [130, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const label1 = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  const label2 = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  const planeX = interpolate(curveDraw, [0, 1], [150, 930]);
  const planeY = 1220 - Math.sin(curveDraw * Math.PI) * 340;
  const planeRot = interpolate(curveDraw, [0, 0.5, 1], [-38, 0, 38]);

  return (
    <FullBleedStage
      subtitles={AVIONES_CURVA_SUBTITLES.scene2FlatMapCurve}
      durationInFrames={AVIONES_CURVA_SCENES.scene2FlatMapCurve.durationInFrames}
      transitionIn="zoom"
    >
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <rect x="0" y="0" width="1080" height="1920" fill="#091324" />
        {/* Mapa plano expandido a full-bleed */}
        <StylizedWorldMapSvg x={20} y={560} width={1040} height={920} />

        {/* Línea recta falsa en coral (#FF6B4A) */}
        <line
          x1="150"
          y1="1220"
          x2={150 + 780 * straightDraw}
          y2="1220"
          stroke={AVIONES_PALETTE.coralFalse}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray="24 16"
          style={{ filter: "drop-shadow(0 0 14px rgba(255, 107, 74, 0.8))" }}
        />

        {/* Curva exagerada hacia arriba */}
        <path
          d="M 150 1220 Q 540 540 930 1220"
          fill="none"
          stroke={AVIONES_PALETTE.cyanRoute}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray="1100"
          strokeDashoffset={1100 * (1 - curveDraw)}
          style={{ filter: "drop-shadow(0 0 18px rgba(56, 189, 248, 0.85))" }}
        />

        {/* Pines de ciudades */}
        <circle cx="150" cy="1220" r="18" fill={AVIONES_PALETTE.amberPlane} stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="930" cy="1220" r="18" fill={AVIONES_PALETTE.amberPlane} stroke="#FFFFFF" strokeWidth="4" />

        {curveDraw > 0.05 && (
          <AirplaneIcon x={planeX} y={planeY} rotationDeg={planeRot} scale={1.3} />
        )}
      </svg>

      {/* Etiqueta "Parece un desvío ❌" arriba de la curva */}
      {frame >= 180 && (
        <div
          style={{
            position: "absolute",
            top: 720,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(label2, [0, 1], [0.75, 1])})`,
            opacity: label2,
            padding: "14px 30px",
            borderRadius: 22,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `3px solid ${AVIONES_PALETTE.cyanRoute}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 36,
            fontWeight: 900,
            boxShadow: "0 0 28px rgba(56, 189, 248, 0.45)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Parece un desvío ❌
        </div>
      )}

      {/* Etiqueta "Parece más corta" abajo de la recta coral */}
      {frame >= 90 && (
        <div
          style={{
            position: "absolute",
            top: 1275,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(label1, [0, 1], [0.75, 1])})`,
            opacity: label1,
            padding: "14px 30px",
            borderRadius: 22,
            backgroundColor: "rgba(32, 14, 18, 0.94)",
            border: `3px solid ${AVIONES_PALETTE.coralFalse}`,
            color: AVIONES_PALETTE.coralFalse,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 36,
            fontWeight: 900,
            boxShadow: "0 0 28px rgba(255, 107, 74, 0.45)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Parece más corta
        </div>
      )}
    </FullBleedStage>
  );
};
