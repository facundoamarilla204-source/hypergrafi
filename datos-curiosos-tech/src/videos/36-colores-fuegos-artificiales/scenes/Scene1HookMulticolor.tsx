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

export const Scene1HookMulticolor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = FUEGOS_SCENES.scene1HookMulticolor.durationInFrames;

  // Cámara con ligero paneo y acercamiento progresivo hacia el cielo festivo
  const camScale = interpolate(frame, [0, duration], [1.0, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camY = interpolate(frame, [0, duration], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 4 explosiones principales sincronizadas a "rojas, verdes, azules y doradas"
  const bursts = [
    {
      cx: 265,
      cy: 740,
      color: FUEGOS_PALETTE.strontiumRed,
      secondaryColor: FUEGOS_PALETTE.strontiumLight,
      startFrame: 138,
      burstFrame: 185,
      radius: 265,
      seed: 1,
    },
    {
      cx: 815,
      cy: 690,
      color: FUEGOS_PALETTE.bariumGreen,
      secondaryColor: FUEGOS_PALETTE.bariumLight,
      startFrame: 190,
      burstFrame: 236,
      radius: 255,
      seed: 2,
    },
    {
      cx: 350,
      cy: 990,
      color: FUEGOS_PALETTE.copperBlue,
      secondaryColor: FUEGOS_PALETTE.copperLight,
      startFrame: 228,
      burstFrame: 274,
      radius: 260,
      seed: 3,
    },
    {
      cx: 740,
      cy: 950,
      color: FUEGOS_PALETTE.sodiumGold,
      secondaryColor: FUEGOS_PALETTE.sodiumLight,
      startFrame: 272,
      burstFrame: 318,
      radius: 290,
      seed: 4,
    },
  ];

  // Destello de cielo según la explosión más reciente
  let activeTint: string = FUEGOS_PALETTE.sodiumGold;
  let activeTintOpacity = 0.08;
  let shake = 0;

  for (const b of bursts) {
    const age = frame - b.burstFrame;
    if (age >= 0 && age < 40) {
      activeTint = b.color;
      activeTintOpacity = interpolate(age, [0, 8, 40], [0.42, 0.28, 0.06], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      if (age < 16) {
        shake = interpolate(age, [0, 16], [5, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
    }
  }

  // Badge gancho "¿Cómo logran cada color? 🎆" al llegar la pregunta (389f)
  const badgePop = spring({
    frame: Math.max(0, frame - 388),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={FUEGOS_SUBTITLES.scene1HookMulticolor}
      durationInFrames={duration}
      transitionIn="zoom"
      shakeIntensity={shake}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale}) translateY(${camY}px)`,
          transformOrigin: "50% 45%",
        }}
      >
        <NightCitySkyBackdrop
          animFrame={frame}
          skyTintColor={activeTint}
          skyTintOpacity={activeTintOpacity}
        />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Fuego artificial inicial de apertura */}
          <FireworkBurstSvg
            cx={545}
            cy={760}
            color={FUEGOS_PALETTE.sodiumGold}
            secondaryColor={FUEGOS_PALETTE.sodiumLight}
            startFrame={10}
            burstFrame={58}
            animFrame={frame}
            radius={220}
            rayCount={22}
            seed={9}
          />

          {/* Los 4 fuegos artificiales principales: rojo, verde, azul y dorado */}
          {bursts.map((b, i) => (
            <FireworkBurstSvg
              key={i}
              cx={b.cx}
              cy={b.cy}
              color={b.color}
              secondaryColor={b.secondaryColor}
              startFrame={b.startFrame}
              burstFrame={b.burstFrame}
              animFrame={frame}
              radius={b.radius}
              rayCount={28}
              seed={b.seed}
            />
          ))}

          {/* Réplica festiva durante la pregunta final */}
          <FireworkBurstSvg
            cx={540}
            cy={780}
            color={FUEGOS_PALETTE.strontiumRed}
            secondaryColor={FUEGOS_PALETTE.sodiumGold}
            startFrame={390}
            burstFrame={438}
            animFrame={frame}
            radius={260}
            rayCount={26}
            seed={12}
          />
        </svg>

        <GoldenFallingSparksSvg animFrame={frame} opacity={0.45} />
      </div>

      {/* Badge gancho */}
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
          border: `3.5px solid ${FUEGOS_PALETTE.sodiumGold}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 40,
          fontWeight: 900,
          boxShadow: "0 0 42px rgba(251, 191, 36, 0.45)",
          whiteSpace: "nowrap",
          zIndex: 22,
        }}
      >
        ¿Cómo logran cada color? 🎆
      </div>
    </FullBleedStage>
  );
};
