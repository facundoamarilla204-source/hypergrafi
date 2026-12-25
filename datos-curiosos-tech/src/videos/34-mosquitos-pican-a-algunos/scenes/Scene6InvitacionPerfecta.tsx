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
import {
  MosquitoSvg,
  PatioNocturnoBackdrop,
  PersonSeatedSvg,
} from "../svg/MosquitoIllustrations";

export const Scene6InvitacionPerfecta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = MOSQUITOS_SCENES.scene6InvitacionPerfecta.durationInFrames;

  // Zoom-out dinámico mostrando al personaje con el cartel de neón encima
  const camScale = interpolate(frame, [0, 55], [1.24, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const signPop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 13, stiffness: 210, mass: 0.7 },
  });

  const neonFlicker = 0.9 + Math.sin(frame * 0.25) * 0.1;

  return (
    <FullBleedStage
      subtitles={MOSQUITOS_SUBTITLES.scene6InvitacionPerfecta}
      durationInFrames={duration}
      transitionIn="zoomOut"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "50% 60%",
        }}
      >
        <PatioNocturnoBackdrop animFrame={frame} />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Personaje en el centro como blanco favorito */}
          <PersonSeatedSvg
            x={540}
            y={1230}
            scale={1.24}
            shirtColor="#7C2D12"
            isVictim
            animFrame={frame}
          />

          {/* Mosquitos orbitando el cartel de neón */}
          <MosquitoSvg
            x={210 + Math.sin(frame * 0.08) * 30}
            y={910 + Math.cos(frame * 0.1) * 24}
            scale={1.15}
            rotation={-12}
            animFrame={frame}
            glowColor={MOSQUITO_PALETTE.cyanRadar}
          />
          <MosquitoSvg
            x={860 + Math.cos(frame * 0.07) * 28}
            y={940 + Math.sin(frame * 0.09) * 22}
            scale={1.2}
            rotation={14}
            animFrame={frame + 12}
            glowColor={MOSQUITO_PALETTE.coralHeat}
            flipX
          />
        </svg>
      </div>

      {/* Cartel luminoso de neón: CO₂ + Calor + Tipo O = Blanco favorito */}
      <div
        style={{
          position: "absolute",
          top: 635,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(signPop, [0, 1], [0.72, 1])})`,
          opacity: signPop * neonFlicker,
          padding: "28px 42px",
          borderRadius: 32,
          backgroundColor: "rgba(11, 18, 32, 0.92)",
          border: `3.5px solid ${MOSQUITO_PALETTE.coralHeat}`,
          boxShadow:
            "0 0 48px rgba(255, 107, 74, 0.52), inset 0 0 24px rgba(56, 189, 248, 0.18)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          width: 880,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            flexWrap: "wrap",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 38,
            fontWeight: 900,
          }}
        >
          <span style={{ color: MOSQUITO_PALETTE.cyanRadar }}>CO₂</span>
          <span style={{ color: "#94A3B8" }}>+</span>
          <span style={{ color: MOSQUITO_PALETTE.amberLactic }}>Calor</span>
          <span style={{ color: "#94A3B8" }}>+</span>
          <span style={{ color: MOSQUITO_PALETTE.mintBacteria }}>Tipo O</span>
        </div>
        <div
          style={{
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 44,
            fontWeight: 900,
            color: "#FFFFFF",
            textShadow: "0 0 20px rgba(255, 107, 74, 0.7)",
          }}
        >
          = Blanco favorito 🎯
        </div>
      </div>
    </FullBleedStage>
  );
};
