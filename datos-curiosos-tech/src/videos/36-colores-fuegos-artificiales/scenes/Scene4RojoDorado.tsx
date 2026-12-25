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

// Corte rápido entre Estroncio (Rojo) y Sodio (Dorado) en frame local 218
const GOLD_CUT_FRAME = 218;

export const Scene4RojoDorado: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = FUEGOS_SCENES.scene4RojoDorado.durationInFrames;

  const isGold = frame >= GOLD_CUT_FRAME;
  const subFrame = isGold ? frame - GOLD_CUT_FRAME : frame;

  const punch = spring({
    frame: subFrame,
    fps,
    config: { damping: 16, stiffness: 250, mass: 0.65 },
  });
  const camScale = interpolate(punch, [0, 1], [1.14, 1.03]);

  const activeColor = isGold
    ? FUEGOS_PALETTE.sodiumGold
    : FUEGOS_PALETTE.strontiumRed;
  const activeLight = isGold
    ? FUEGOS_PALETTE.sodiumLight
    : FUEGOS_PALETTE.strontiumLight;

  const burstPeak =
    (!isGold && frame >= 36 && frame <= 54) ||
    (isGold && subFrame >= 24 && subFrame <= 42);

  const badgePop = spring({
    frame: Math.max(0, isGold ? subFrame - 28 : frame - 48),
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.6 },
  });

  return (
    <FullBleedStage
      subtitles={FUEGOS_SUBTITLES.scene4RojoDorado}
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
          skyTintOpacity={0.38}
        />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {!isGold ? (
            <>
              {/* Mitad 1: Destello rojo intenso (Estroncio) */}
              <FireworkBurstSvg
                cx={540}
                cy={880}
                color={FUEGOS_PALETTE.strontiumRed}
                secondaryColor={activeLight}
                startFrame={0}
                burstFrame={34}
                animFrame={frame}
                radius={420}
                rayCount={36}
                seed={21}
              />
              <FireworkBurstSvg
                cx={250}
                cy={710}
                color={FUEGOS_PALETTE.strontiumRed}
                secondaryColor="#FFFFFF"
                startFrame={45}
                burstFrame={88}
                animFrame={frame}
                radius={260}
                rayCount={24}
                seed={22}
              />
              <FireworkBurstSvg
                cx={830}
                cy={1060}
                color={FUEGOS_PALETTE.strontiumRed}
                secondaryColor={activeLight}
                startFrame={78}
                burstFrame={122}
                animFrame={frame}
                radius={280}
                rayCount={26}
                seed={23}
              />
            </>
          ) : (
            <>
              {/* Mitad 2: Destello dorado cálido (Sodio) */}
              <FireworkBurstSvg
                cx={540}
                cy={870}
                color={FUEGOS_PALETTE.sodiumGold}
                secondaryColor={activeLight}
                startFrame={0}
                burstFrame={24}
                animFrame={subFrame}
                radius={430}
                rayCount={38}
                seed={31}
              />
              <FireworkBurstSvg
                cx={805}
                cy={695}
                color={FUEGOS_PALETTE.sodiumGold}
                secondaryColor="#FFFFFF"
                startFrame={35}
                burstFrame={74}
                animFrame={subFrame}
                radius={275}
                rayCount={26}
                seed={32}
              />
              <FireworkBurstSvg
                cx={260}
                cy={1075}
                color={FUEGOS_PALETTE.sodiumGold}
                secondaryColor={activeLight}
                startFrame={55}
                burstFrame={98}
                animFrame={subFrame}
                radius={250}
                rayCount={24}
                seed={33}
              />
            </>
          )}
        </svg>
      </div>

      {/* Etiqueta química */}
      {!isGold ? (
        <ElementColorBadge
          symbol="Sr"
          atomicNumber="38"
          label="Sr • Estroncio = Rojo"
          color={FUEGOS_PALETTE.strontiumRed}
          pop={badgePop}
        />
      ) : (
        <ElementColorBadge
          symbol="Na"
          atomicNumber="11"
          label="Na • Sodio = Dorado"
          color={FUEGOS_PALETTE.sodiumGold}
          pop={badgePop}
        />
      )}
    </FullBleedStage>
  );
};
