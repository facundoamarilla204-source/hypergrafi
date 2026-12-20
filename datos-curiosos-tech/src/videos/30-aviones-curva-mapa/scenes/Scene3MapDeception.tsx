import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { AVIONES_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { AVIONES_CURVA_SCENES, AVIONES_CURVA_SUBTITLES } from "../script";
import { AirplaneIcon, StylizedWorldMapSvg } from "../svg/AvionesCurvaIllustrations";

export const Scene3MapDeception: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-shake inicial al cortar y plegar el mapa plano hacia atrás
  const shake =
    frame < 28
      ? interpolate(frame, [0, 14, 28], [14, 8, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const foldProgress = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 16, stiffness: 140, mass: 0.85 },
  });

  const planeX = interpolate(frame, [20, 290], [160, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={AVIONES_CURVA_SUBTITLES.scene3MapDeception}
      durationInFrames={AVIONES_CURVA_SCENES.scene3MapDeception.durationInFrames}
      transitionIn="cut"
      shakeIntensity={shake}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 52%, #102B3A 0%, #0B1220 65%, #070C17 100%)",
        }}
      />

      {/* Mapa plano plegándose / alejándose en perspectiva */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(foldProgress, [0, 1], [0.9, 0.28]),
          transform: `perspective(1200px) rotateX(${interpolate(foldProgress, [0, 1], [0, 48])}deg) scale(${interpolate(foldProgress, [0, 1], [1, 0.82])})`,
          transformOrigin: "50% 62%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <StylizedWorldMapSvg x={20} y={560} width={1040} height={920} />
        </svg>
      </div>

      {/* Avión volando totalmente derecho con estela verde menta brillante (#34D399) */}
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <line
          x1="120"
          y1="1040"
          x2={planeX}
          y2="1040"
          stroke={AVIONES_PALETTE.mintTrue}
          strokeWidth="16"
          strokeLinecap="round"
          style={{ filter: "drop-shadow(0 0 24px rgba(52, 211, 153, 0.95))" }}
        />
        <line
          x1="120"
          y1="1040"
          x2={planeX}
          y2="1040"
          stroke="#ECFDF5"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <AirplaneIcon x={planeX} y={1040} rotationDeg={0} scale={1.65} />
      </svg>

      {/* Badge "En realidad va derecho ✅" */}
      {frame >= 100 && (
        <div
          style={{
            position: "absolute",
            bottom: 350,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`,
            opacity: badgePop,
            padding: "20px 42px",
            borderRadius: 28,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `4px solid ${AVIONES_PALETTE.mintTrue}`,
            color: AVIONES_PALETTE.mintTrue,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 44,
            fontWeight: 900,
            boxShadow: "0 0 42px rgba(52, 211, 153, 0.55)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          En realidad va derecho ✅
        </div>
      )}
    </FullBleedStage>
  );
};
