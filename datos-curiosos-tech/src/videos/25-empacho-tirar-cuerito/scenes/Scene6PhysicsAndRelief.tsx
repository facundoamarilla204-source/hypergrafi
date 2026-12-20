import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CrossSectionStage, EMPACHO_PALETTE } from "../components/CrossSectionStage";
import { EMPACHO_SCENES, EMPACHO_SUBTITLES } from "../script";
import {
  BedroomCrossSectionBackdrop,
  ProneCharacter,
} from "../svg/EmpachoIllustrations";

export const Scene6PhysicsAndRelief: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const label1Enter = spring({
    frame: Math.max(0, frame - 44),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.75 },
  });

  const label2Enter = spring({
    frame: Math.max(0, frame - 268),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.75 },
  });

  const auraPulse = 0.72 + Math.sin(frame * 0.1) * 0.2;

  return (
    <CrossSectionStage
      subtitles={EMPACHO_SUBTITLES.scene6PhysicsAndRelief}
      durationInFrames={EMPACHO_SCENES.scene6PhysicsAndRelief.durationInFrames}
      stageBorderColor="rgba(52, 211, 153, 0.35)"
    >
      <BedroomCrossSectionBackdrop lampIntensity={1.08} />

      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Aura suave verde menta (#34D399) rodeando al personaje relajado */}
        <ellipse
          cx="525"
          cy="645"
          rx="320"
          ry="145"
          fill={EMPACHO_PALETTE.mintRelief}
          opacity={0.2 * auraPulse}
          style={{ filter: "blur(26px)" }}
        />

        <g transform="translate(80, 555)">
          <ProneCharacter mood="relaxed" bellyGlow={auraPulse} animFrame={frame} />
        </g>
      </svg>

      {/* Dos etiquetas limpias al costado/arriba */}
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            padding: "18px 28px",
            borderRadius: 22,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: `3px solid ${EMPACHO_PALETTE.cyanFascia}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 800,
            boxShadow: "0 0 28px rgba(56, 189, 248, 0.35)",
            opacity: label1Enter,
            transform: `translateX(${interpolate(label1Enter, [0, 1], [-24, 0])}px)`,
          }}
        >
          El ruido = física del tejido 🔬
        </div>

        <div
          style={{
            padding: "18px 28px",
            borderRadius: 22,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: `3px solid ${EMPACHO_PALETTE.mintRelief}`,
            color: EMPACHO_PALETTE.mintRelief,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 800,
            boxShadow: "0 0 28px rgba(52, 211, 153, 0.4)",
            opacity: label2Enter,
            transform: `translateX(${interpolate(label2Enter, [0, 1], [-24, 0])}px)`,
          }}
        >
          El alivio = masaje + placebo ✅
        </div>
      </div>
    </CrossSectionStage>
  );
};
