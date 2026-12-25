import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, PUNTADA_PALETTE } from "../components/FullBleedStage";
import { PUNTADA_SCENES, PUNTADA_SUBTITLES } from "../script";
import { PlazaAtardecerBackdrop, RunnerSvg } from "../svg/PuntadaIllustrations";

export const Scene1HookPuntada: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = PUNTADA_SCENES.scene1HookPuntada.durationInFrames;

  // Corre de 0 a 165f, luego frena de golpe agarrándose el costado
  const isStopped = frame >= 165;
  const scrollX = isStopped ? 165 * 8 : frame * 8;

  const camZoom = interpolate(frame, [155, 220], [1.0, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: { damping: 13, stiffness: 225, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={PUNTADA_SUBTITLES.scene1HookPuntada}
      durationInFrames={duration}
      transitionIn="zoom"
      shakeIntensity={frame >= 165 && frame <= 200 ? 4 : 0}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camZoom})`,
          transformOrigin: "50% 62%",
        }}
      >
        <PlazaAtardecerBackdrop animFrame={frame} scrollX={scrollX} />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          <RunnerSvg
            x={540}
            y={1195}
            scale={1.45}
            animFrame={frame}
            state={isStopped ? "pain" : "running"}
          />
        </svg>
      </div>

      {/* Badge "¡Puntada en el costado! 😣" */}
      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.76, 1])})`,
          opacity: badgePop,
          padding: "20px 42px",
          borderRadius: 28,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `3.5px solid ${PUNTADA_PALETTE.coralPain}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 40,
          fontWeight: 900,
          boxShadow: "0 0 38px rgba(255, 107, 74, 0.45)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        ¡Puntada en el costado! 😣
      </div>
    </FullBleedStage>
  );
};
