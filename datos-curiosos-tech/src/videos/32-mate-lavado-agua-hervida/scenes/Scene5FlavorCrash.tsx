import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, MATE_PALETTE } from "../components/FullBleedStage";
import { MATE_LAVADO_SCENES, MATE_LAVADO_SUBTITLES } from "../script";

export const Scene5FlavorCrash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // En frame 180 ("pero enseguida la yerba se agota y queda completamente lavada") la barra cae de 100% a 8%
  const flavorLevel = interpolate(frame, [40, 120, 185, 290], [20, 100, 100, 8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isWashed = frame >= 215;

  const badgePop = spring({
    frame: Math.max(0, frame - (isWashed ? 220 : 65)),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={MATE_LAVADO_SUBTITLES.scene5FlavorCrash}
      durationInFrames={MATE_LAVADO_SCENES.scene5FlavorCrash.durationInFrames}
      transitionIn="slideLeft"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isWashed
            ? "linear-gradient(180deg, #0D1626 0%, #142234 62%, #0A101B 100%)"
            : "linear-gradient(180deg, #241219 0%, #2B171D 62%, #130D14 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 54,
          padding: "320px 84px 240px 84px",
        }}
      >
        {/* Indicador Mate 1 vs Mate 3 */}
        <div
          style={{
            padding: "18px 40px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 18, 32, 0.92)",
            border: `4px solid ${isWashed ? "#94A3B8" : MATE_PALETTE.coralBoiling}`,
            color: isWashed ? "#CBD5E1" : MATE_PALETTE.coralBoiling,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 44,
            fontWeight: 900,
            boxShadow: isWashed
              ? "0 0 28px rgba(148, 163, 184, 0.35)"
              : "0 0 40px rgba(255, 107, 74, 0.55)",
            transform: `scale(${interpolate(badgePop, [0, 1], [0.78, 1])})`,
          }}
        >
          {isWashed ? "Mate 3: Agua tibia 💧" : "Mate 1: Muy fuerte 🔥"}
        </div>

        {/* Barra de intensidad de sabor */}
        <div
          style={{
            width: "100%",
            height: 92,
            borderRadius: 46,
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            border: "4px solid rgba(255, 255, 255, 0.16)",
            padding: 10,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${flavorLevel}%`,
              height: "100%",
              borderRadius: 36,
              background: isWashed
                ? "linear-gradient(90deg, #64748B 0%, #94A3B8 100%)"
                : "linear-gradient(90deg, #F59E0B 0%, #FF6B4A 100%)",
              boxShadow: isWashed
                ? "none"
                : "0 0 32px rgba(255, 107, 74, 0.75)",
            }}
          />
        </div>

        <div
          style={{
            fontFamily: "monospace",
            fontSize: 54,
            fontWeight: 900,
            color: isWashed ? "#94A3B8" : MATE_PALETTE.amberLight,
          }}
        >
          Sabor: {Math.round(flavorLevel)}%
        </div>
      </div>
    </FullBleedStage>
  );
};
