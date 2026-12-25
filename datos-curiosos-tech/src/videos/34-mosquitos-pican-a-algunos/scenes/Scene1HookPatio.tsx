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

export const Scene1HookPatio: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = MOSQUITOS_SCENES.scene1HookPatio.durationInFrames;

  // Cámara lenta acercándose hacia el imán de mosquitos
  const camScale = interpolate(frame, [0, duration], [1.0, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camX = interpolate(frame, [0, duration], [0, -28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.68 },
  });

  // Enjambre rodeando únicamente a la víctima (x=760, y=1040)
  const swarm = [
    { rx: 140, ry: 75, speed: 0.08, phase: 0, scale: 0.85 },
    { rx: 175, ry: 110, speed: -0.065, phase: 1.4, scale: 0.72 },
    { rx: 120, ry: 130, speed: 0.095, phase: 2.8, scale: 0.9 },
    { rx: 195, ry: 85, speed: -0.075, phase: 4.1, scale: 0.68 },
    { rx: 155, ry: 155, speed: 0.06, phase: 5.2, scale: 0.78 },
  ];

  return (
    <FullBleedStage
      subtitles={MOSQUITOS_SUBTITLES.scene1HookPatio}
      durationInFrames={duration}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale}) translateX(${camX}px)`,
          transformOrigin: "70% 60%",
        }}
      >
        <PatioNocturnoBackdrop animFrame={frame} />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Mesa del patio */}
          <rect
            x="290"
            y="1240"
            width="500"
            height="24"
            rx="12"
            fill="#334155"
          />
          <rect x="520" y="1264" width="40" height="165" fill="#1E293B" />

          {/* Tres amigos sentados (izquierda y centro tranquilos, derecha es el imán) */}
          <PersonSeatedSvg
            x={235}
            y={1145}
            scale={1.06}
            shirtColor="#1E3A5F"
            animFrame={frame}
          />
          <PersonSeatedSvg
            x={505}
            y={1125}
            scale={0.98}
            shirtColor="#283548"
            animFrame={frame + 22}
          />
          <PersonSeatedSvg
            x={795}
            y={1145}
            scale={1.12}
            shirtColor="#7C2D12"
            isVictim
            animFrame={frame}
          />

          {/* Enjambre de mosquitos minimalistas rodeando únicamente a la víctima */}
          {swarm.map((m, idx) => {
            const angle = frame * m.speed + m.phase;
            const mx = 795 + Math.cos(angle) * m.rx;
            const my = 995 + Math.sin(angle * 1.3) * m.ry;
            const flip = Math.sin(angle) > 0;
            return (
              <MosquitoSvg
                key={idx}
                x={mx}
                y={my}
                scale={m.scale}
                rotation={Math.sin(angle) * 14}
                animFrame={frame + idx * 7}
                glowColor={MOSQUITO_PALETTE.coralHeat}
                flipX={flip}
              />
            );
          })}
        </svg>
      </div>

      {/* Callout inferior "¿Por qué siempre a mí? 🦟" */}
      <div
        style={{
          position: "absolute",
          bottom: 240,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.75, 1])})`,
          opacity: badgePop,
          padding: "20px 42px",
          borderRadius: 28,
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: `3px solid ${MOSQUITO_PALETTE.coralHeat}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 40,
          fontWeight: 900,
          boxShadow: "0 0 36px rgba(255, 107, 74, 0.4)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        ¿Por qué siempre a mí? 🦟
      </div>
    </FullBleedStage>
  );
};
