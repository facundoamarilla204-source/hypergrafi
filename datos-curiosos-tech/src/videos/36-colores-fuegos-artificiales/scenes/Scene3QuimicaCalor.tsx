import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, FUEGOS_PALETTE } from "../components/FullBleedStage";
import { FUEGOS_SCENES, FUEGOS_SUBTITLES } from "../script";
import {
  AtomExcitationSvg,
  NightCitySkyBackdrop,
} from "../svg/FireworksIllustrations";

export const Scene3QuimicaCalor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = FUEGOS_SCENES.scene3QuimicaCalor.durationInFrames;

  // Onda de calor coral a >1.000 °C
  const heatProgress = interpolate(frame, [45, 220], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Destello luminoso puro al liberar energía en forma de luz (314f)
  const photonFlash = interpolate(frame, [305, 345, 450], [0, 1, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Macro push-in suave hacia el átomo
  const camScale = interpolate(frame, [0, 320, duration], [0.95, 1.12, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Micro-vibración térmica en el pico de calor
  const shake =
    frame >= 140 && frame <= 320
      ? interpolate(frame, [140, 240, 320], [1.5, 4.2, 1.2], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Badge 1: "1.000 °C 🔥" (120f -> 305f)
  const heatBadgeEnter = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.6 },
  });
  const heatBadgeExit = interpolate(frame, [290, 310], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badge 2: "Energía ➔ Luz" (312f -> fin)
  const lightBadgePop = spring({
    frame: Math.max(0, frame - 312),
    fps,
    config: { damping: 13, stiffness: 225, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={FUEGOS_SUBTITLES.scene3QuimicaCalor}
      durationInFrames={duration}
      transitionIn="zoom"
      shakeIntensity={shake}
    >
      <NightCitySkyBackdrop
        animFrame={frame}
        skyTintColor={
          photonFlash > 0.25
            ? FUEGOS_PALETTE.copperBlue
            : FUEGOS_PALETTE.heatCoral
        }
        skyTintOpacity={0.18 + heatProgress * 0.14 + photonFlash * 0.18}
        blurAmount={6}
        showRooftops={false}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "50% 53%",
        }}
      >
        <AtomExcitationSvg
          animFrame={frame}
          heatProgress={heatProgress}
          photonFlash={photonFlash}
        />
      </div>

      {/* Badge 1: "1.000 °C 🔥" */}
      {heatBadgeExit > 0.01 ? (
        <div
          style={{
            position: "absolute",
            bottom: 240,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(heatBadgeEnter, [0, 1], [0.74, 1])})`,
            opacity: heatBadgeEnter * heatBadgeExit,
            padding: "20px 44px",
            borderRadius: 28,
            backgroundColor: "rgba(7, 11, 20, 0.92)",
            border: `3.5px solid ${FUEGOS_PALETTE.heatCoral}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 44,
            fontWeight: 900,
            boxShadow: "0 0 42px rgba(255, 107, 74, 0.55)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          1.000 °C 🔥
        </div>
      ) : null}

      {/* Badge 2: "Energía ➔ Luz" */}
      <div
        style={{
          position: "absolute",
          bottom: 240,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(lightBadgePop, [0, 1], [0.74, 1])})`,
          opacity: lightBadgePop,
          padding: "20px 44px",
          borderRadius: 28,
          backgroundColor: "rgba(7, 11, 20, 0.92)",
          border: `3.5px solid ${FUEGOS_PALETTE.copperBlue}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 44,
          fontWeight: 900,
          boxShadow: "0 0 44px rgba(56, 189, 248, 0.55)",
          whiteSpace: "nowrap",
          zIndex: 22,
        }}
      >
        Energía ➔ Luz
      </div>
    </FullBleedStage>
  );
};
