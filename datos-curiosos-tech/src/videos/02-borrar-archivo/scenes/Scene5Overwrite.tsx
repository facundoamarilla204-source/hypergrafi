import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import {
  BLUEPRINT_FONTS,
  CARD_SHADOW_LIGHT,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import {
  ConfettiBurstSvg,
  FriendlyBadgePill,
} from "../../01-face-id/svg/FriendlyIllustrations";
import { BORRAR_SCENES } from "../script";
import { PhotoFileCardSvg } from "../svg/BorrarIllustrations";

export const Scene5Overwrite: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = BORRAR_SCENES.scene5Overwrite;

  const basePop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // El bloque nuevo cae desde arriba con animación spring y aplasta el bloque viejo (frame 42)
  const dropSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 13, stiffness: 150, mass: 0.9 },
  });

  const newBlockY = interpolate(dropSpring, [0, 1], [-520, 0]);
  const oldBlockSquashY = interpolate(dropSpring, [0.55, 0.92], [1, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const oldBlockOpacity = interpolate(dropSpring, [0.55, 0.88], [0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sellado con tilde verde menta y confeti (frame 76)
  const sealPop = spring({
    frame: Math.max(0, frame - 76),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const confettiProgress = spring({
    frame: Math.max(0, frame - 74),
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.9 },
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Escenario central: bloque viejo "LIBRE" siendo reemplazado por Nuevo_Video.mp4 */}
        <div
          style={{
            position: "absolute",
            top: 560,
            left: 140,
            right: 140,
            height: 560,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Bloque viejo marcado "LIBRE" con la foto vieja borrosa */}
          <div
            style={{
              position: "absolute",
              width: 620,
              height: 460,
              borderRadius: 36,
              backgroundColor: "rgba(255, 255, 255, 0.72)",
              border: "5px dashed #94A3B8",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              opacity: basePop * oldBlockOpacity,
              transform: `scaleY(${oldBlockSquashY})`,
              transformOrigin: "center bottom",
            }}
          >
            <span
              style={{
                padding: "8px 26px",
                borderRadius: 999,
                backgroundColor: "#FEF3C7",
                color: "#B45309",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 900,
              }}
            >
              ESPACIO LIBRE (foto vieja)
            </span>
            <PhotoFileCardSvg label="foto_vacaciones.jpg" faded width={260} height={248} />
          </div>

          {/* Bloque nuevo sólido y colorido cayendo desde arriba: Nuevo_Video.mp4 */}
          <div
            style={{
              position: "relative",
              width: 640,
              height: 460,
              borderRadius: 36,
              backgroundColor: FRIENDLY_COLORS.skyBlue,
              border: "7px solid #1E293B",
              boxShadow: CARD_SHADOW_LIGHT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              transform: `translateY(${newBlockY}px)`,
              opacity: interpolate(dropSpring, [0, 0.08], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            {/* Ícono grande amigable de video */}
            <div
              style={{
                width: 150,
                height: 150,
                borderRadius: 36,
                backgroundColor: FRIENDLY_COLORS.yellow,
                border: "6px solid #1E293B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={76} height={76} viewBox="0 0 76 76" fill="none">
                <path
                  d="M 24 16 L 60 38 L 24 60 Z"
                  fill="#1E293B"
                  stroke="#1E293B"
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 46,
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              Nuevo_Video.mp4
            </div>

            <div
              style={{
                padding: "10px 28px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.22)",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              Espacio sobrescrito
            </div>

            {/* Sello verde menta de confirmación */}
            <div
              style={{
                position: "absolute",
                top: -36,
                right: -36,
                width: 118,
                height: 118,
                borderRadius: "50%",
                backgroundColor: FRIENDLY_COLORS.mint,
                border: "7px solid #FFFFFF",
                boxShadow: "0 14px 28px rgba(16, 185, 129, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${interpolate(sealPop, [0, 1], [0.2, 1])})`,
                opacity: sealPop,
              }}
            >
              <svg width={60} height={60} viewBox="0 0 64 64" fill="none">
                <path
                  d="M 14 34 L 27 47 L 52 20"
                  stroke="#FFFFFF"
                  strokeWidth={9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1290,
            left: 68,
            right: 68,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
          }}
        >
          <FriendlyBadgePill
            text="Datos nuevos pisan los viejos → ¡Ahí sí se borró!"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>

        {/* Confeti geométrico */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 12 }}
        >
          <ConfettiBurstSvg progress={confettiProgress} cx={540} cy={830} />
        </svg>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Solo muere al"
        highlight="escribir encima"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
