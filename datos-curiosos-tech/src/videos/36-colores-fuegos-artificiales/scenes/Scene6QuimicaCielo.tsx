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
  FireworkBurstSvg,
  GoldenFallingSparksSvg,
  NightCitySkyBackdrop,
} from "../svg/FireworksIllustrations";

export const Scene6QuimicaCielo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = FUEGOS_SCENES.scene6QuimicaCielo.durationInFrames;

  // Zoom-out dinámico mostrando las cuatro explosiones sobre las siluetas de los techos
  const camScale = interpolate(frame, [0, duration], [1.22, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rooftopOffsetY = interpolate(frame, [0, duration], [65, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badge "Química en el cielo ✨" sincronizado con "clase de química en el cielo" (285f)
  const badgePop = spring({
    frame: Math.max(0, frame - 285),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });

  const tintWave =
    0.22 + 0.12 * Math.sin(frame * 0.11);

  return (
    <FullBleedStage
      subtitles={FUEGOS_SUBTITLES.scene6QuimicaCielo}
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
        <NightCitySkyBackdrop
          animFrame={frame}
          skyTintColor={FUEGOS_PALETTE.sodiumGold}
          skyTintOpacity={tintWave}
          rooftopOffsetY={rooftopOffsetY}
        />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Las cuatro explosiones simultáneas/escalonadas iluminando los techos */}
          <FireworkBurstSvg
            cx={245}
            cy={755}
            color={FUEGOS_PALETTE.strontiumRed}
            secondaryColor={FUEGOS_PALETTE.strontiumLight}
            startFrame={0}
            burstFrame={35}
            animFrame={frame}
            radius={275}
            rayCount={28}
            seed={61}
          />
          <FireworkBurstSvg
            cx={825}
            cy={720}
            color={FUEGOS_PALETTE.bariumGreen}
            secondaryColor={FUEGOS_PALETTE.bariumLight}
            startFrame={20}
            burstFrame={68}
            animFrame={frame}
            radius={285}
            rayCount={28}
            seed={62}
          />
          <FireworkBurstSvg
            cx={545}
            cy={930}
            color={FUEGOS_PALETTE.copperBlue}
            secondaryColor={FUEGOS_PALETTE.copperLight}
            startFrame={65}
            burstFrame={115}
            animFrame={frame}
            radius={320}
            rayCount={32}
            seed={63}
          />
          <FireworkBurstSvg
            cx={340}
            cy={1020}
            color={FUEGOS_PALETTE.sodiumGold}
            secondaryColor={FUEGOS_PALETTE.sodiumLight}
            startFrame={140}
            burstFrame={188}
            animFrame={frame}
            radius={295}
            rayCount={30}
            seed={64}
          />
          <FireworkBurstSvg
            cx={760}
            cy={890}
            color={FUEGOS_PALETTE.strontiumRed}
            secondaryColor={FUEGOS_PALETTE.sodiumGold}
            startFrame={210}
            burstFrame={258}
            animFrame={frame}
            radius={280}
            rayCount={28}
            seed={65}
          />
        </svg>

        <GoldenFallingSparksSvg animFrame={frame} opacity={0.75} />
      </div>

      {/* Badge "Química en el cielo ✨" */}
      <div
        style={{
          position: "absolute",
          bottom: 240,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.74, 1])})`,
          opacity: badgePop,
          padding: "20px 44px",
          borderRadius: 28,
          backgroundColor: "rgba(7, 11, 20, 0.92)",
          border: `3.5px solid ${FUEGOS_PALETTE.bariumGreen}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 42,
          fontWeight: 900,
          boxShadow: "0 0 42px rgba(52, 211, 153, 0.5)",
          whiteSpace: "nowrap",
          zIndex: 22,
        }}
      >
        Química en el cielo ✨
      </div>
    </FullBleedStage>
  );
};
