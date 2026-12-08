import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import {
  BLUEPRINT_FONTS,
  CARD_SHADOW_DARK,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { CAJERO_BILLETE_SCENES } from "../script";
import { AtmMachineSvg } from "../svg/CajeroIllustrations";

export const Scene1AtmMystery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CAJERO_BILLETE_SCENES.scene1AtmMystery;

  const atmEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // El billete se desliza hacia adentro de la ranura del cajero entre frames 36 y 110
  const billInsert = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 16, stiffness: 90, mass: 0.9 },
  });

  // Cronómetro en pantalla sube rápido hasta 1.8s ⚡
  const timerValue = interpolate(frame, [70, 165], [0.0, 1.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const timerText =
    frame < 70 ? "0.0s ⚡" : `${timerValue.toFixed(1)}s ⚡`;

  const screenGlow = interpolate(frame, [65, 110, 185], [0, 1, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Insignias flotantes: "Real ✅" y "Falso ❌"
  const realBadgePop = spring({
    frame: Math.max(0, frame - 145),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const fakeBadgePop = spring({
    frame: Math.max(0, frame - 170),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 198),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const floatA = Math.sin(frame * 0.065) * 7;
  const floatB = Math.cos(frame * 0.075) * 7;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        {/* Insignia flotante izquierda: "Real ✅" */}
        <div
          style={{
            position: "absolute",
            left: 66,
            top: 560 + floatA,
            backgroundColor: FRIENDLY_COLORS.mint,
            color: "#FFFFFF",
            padding: "16px 28px",
            borderRadius: 999,
            border: "4px solid #FFF9F0",
            boxShadow: CARD_SHADOW_DARK,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 32,
            fontWeight: 900,
            transform: `scale(${interpolate(realBadgePop, [0, 1], [0.4, 1])}) rotate(-6deg)`,
            opacity: realBadgePop,
            zIndex: 14,
          }}
        >
          Real ✅
        </div>

        {/* Insignia flotante derecha: "Falso ❌" */}
        <div
          style={{
            position: "absolute",
            right: 66,
            top: 630 + floatB,
            backgroundColor: FRIENDLY_COLORS.coral,
            color: "#FFFFFF",
            padding: "16px 28px",
            borderRadius: 999,
            border: "4px solid #FFF9F0",
            boxShadow: CARD_SHADOW_DARK,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 32,
            fontWeight: 900,
            transform: `scale(${interpolate(fakeBadgePop, [0, 1], [0.4, 1])}) rotate(6deg)`,
            opacity: fakeBadgePop,
            zIndex: 14,
          }}
        >
          Falso ❌
        </div>

        {/* Cajero automático redondeado en el centro */}
        <div
          style={{
            position: "absolute",
            left: 540 - 215,
            top: 530 + floatA * 0.35,
            transform: `scale(${interpolate(atmEnter, [0, 1], [0.78, 1])})`,
            opacity: atmEnter,
            zIndex: 8,
          }}
        >
          <AtmMachineSvg
            width={430}
            timerText={timerText}
            screenGlow={screenGlow}
            billInsertProgress={billInsert}
          />
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1365,
            left: 54,
            right: 54,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="No tiene ojos, pero analiza mucho más que una persona"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo sabe un"
        highlight="cajero"
        suffix="si un billete es falso?"
        accent="emerald"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
