import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FullBleedStage, FUEGOS_PALETTE } from "../components/FullBleedStage";
import { FUEGOS_SCENES, FUEGOS_SUBTITLES } from "../script";
import {
  ElementColorBadge,
  FireworkBurstSvg,
  NightCitySkyBackdrop,
} from "../svg/FireworksIllustrations";

// Corte rápido entre Bario (Verde) y Cobre (Azul eléctrico) en frame local 207
const BLUE_CUT_FRAME = 207;

export const Scene5VerdeAzul: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = FUEGOS_SCENES.scene5VerdeAzul.durationInFrames;

  const isBlue = frame >= BLUE_CUT_FRAME;
  const subFrame = isBlue ? frame - BLUE_CUT_FRAME : frame;

  const punch = spring({
    frame: subFrame,
    fps,
    config: { damping: 16, stiffness: 250, mass: 0.65 },
  });
  const camScale = interpolate(punch, [0, 1], [1.14, 1.03]);

  const activeColor = isBlue
    ? FUEGOS_PALETTE.copperBlue
    : FUEGOS_PALETTE.bariumGreen;
  const activeLight = isBlue
    ? FUEGOS_PALETTE.copperLight
    : FUEGOS_PALETTE.bariumLight;

  const burstPeak =
    (!isBlue && frame >= 36 && frame <= 54) ||
    (isBlue && ((subFrame >= 32 && subFrame <= 50) || (subFrame >= 168 && subFrame <= 186)));

  const badgePop = spring({
    frame: Math.max(0, isBlue ? subFrame - 58 : frame - 52),
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.6 },
  });

  return (
    <FullBleedStage
      subtitles={FUEGOS_SUBTITLES.scene5VerdeAzul}
      durationInFrames={duration}
      transitionIn="cut"
      shakeIntensity={burstPeak ? 5.5 : 0}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "50% 48%",
        }}
      >
        <NightCitySkyBackdrop
          animFrame={frame}
          skyTintColor={activeColor}
          skyTintOpacity={isBlue ? 0.42 : 0.36}
        />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {!isBlue ? (
            <>
              {/* Mitad 1: Destello verde brillante (Bario) */}
              <FireworkBurstSvg
                cx={540}
                cy={875}
                color={FUEGOS_PALETTE.bariumGreen}
                secondaryColor={activeLight}
                startFrame={0}
                burstFrame={36}
                animFrame={frame}
                radius={420}
                rayCount={36}
                seed={41}
              />
              <FireworkBurstSvg
                cx={245}
                cy={720}
                color={FUEGOS_PALETTE.bariumGreen}
                secondaryColor="#FFFFFF"
                startFrame={42}
                burstFrame={88}
                animFrame={frame}
                radius={270}
                rayCount={24}
                seed={42}
              />
              <FireworkBurstSvg
                cx={835}
                cy={1060}
                color={FUEGOS_PALETTE.bariumGreen}
                secondaryColor={activeLight}
                startFrame={72}
                burstFrame={116}
                animFrame={frame}
                radius={265}
                rayCount={26}
                seed={43}
              />
            </>
          ) : (
            <>
              {/* Mitad 2: Destello azul eléctrico (Cobre — el más difícil) */}
              <FireworkBurstSvg
                cx={540}
                cy={870}
                color={FUEGOS_PALETTE.copperBlue}
                secondaryColor={activeLight}
                startFrame={0}
                burstFrame={34}
                animFrame={subFrame}
                radius={435}
                rayCount={40}
                seed={51}
              />
              <FireworkBurstSvg
                cx={260}
                cy={725}
                color={FUEGOS_PALETTE.copperBlue}
                secondaryColor="#FFFFFF"
                startFrame={78}
                burstFrame={124}
                animFrame={subFrame}
                radius={285}
                rayCount={28}
                seed={52}
              />
              <FireworkBurstSvg
                cx={810}
                cy={995}
                color={FUEGOS_PALETTE.copperBlue}
                secondaryColor={activeLight}
                startFrame={124}
                burstFrame={170}
                animFrame={subFrame}
                radius={340}
                rayCount={32}
                seed={53}
              />
              <FireworkBurstSvg
                cx={460}
                cy={1090}
                color={FUEGOS_PALETTE.copperBlue}
                secondaryColor="#FFFFFF"
                startFrame={190}
                burstFrame={234}
                animFrame={subFrame}
                radius={275}
                rayCount={26}
                seed={54}
              />
            </>
          )}
        </svg>
      </div>

      {/* Etiqueta química */}
      {!isBlue ? (
        <ElementColorBadge
          symbol="Ba"
          atomicNumber="56"
          label="Ba • Bario = Verde"
          color={FUEGOS_PALETTE.bariumGreen}
          pop={badgePop}
        />
      ) : (
        <ElementColorBadge
          symbol="Cu"
          atomicNumber="29"
          label="Cu • Cobre = Azul (el más difícil)"
          color={FUEGOS_PALETTE.copperBlue}
          pop={badgePop}
        />
      )}
    </FullBleedStage>
  );
};
