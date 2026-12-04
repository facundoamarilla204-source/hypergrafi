import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AnimatedCounter,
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
import { FACE_ID_SCENES } from "../script";
import {
  CONSTELLATION_DOTS,
  FlatPhotoSvg,
  FriendlyFaceSvg,
  FriendlyPhoneSvg,
} from "../svg/FriendlyIllustrations";

export const Scene3DotProjector: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = FACE_ID_SCENES.scene3DotProjector;

  const entry = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const raysProgress = interpolate(frame, [20, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const constellationProgress = interpolate(frame, [36, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Aparición de las dos tarjetas comparativas (Foto plana vs Cara 3D)
  const leftComparePop = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const rightComparePop = spring({
    frame: Math.max(0, frame - 145),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const dashScroll = -(frame * 2.2) % 28;
  const phoneBob = Math.sin((frame / fps) * 2.1) * 7;
  const isFaceBlinking = frame % 165 > 157;

  const emitterX = 305;
  const emitterY = 668 + phoneBob;
  const faceCenterX = 720;
  const faceCenterY = 815;

  const rayTargets = CONSTELLATION_DOTS.filter((_, idx) => idx % 2 === 0);

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={28}
      >
        {/* Líneas punteadas coral proyectando la constelación hacia la cara */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          {rayTargets.map((pt, idx) => {
            const targetX = faceCenterX + pt.x * 1.08;
            const targetY = faceCenterY + pt.y * 1.08;
            const localProg = interpolate(
              raysProgress,
              [idx * 0.06, Math.min(1, idx * 0.06 + 0.45)],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const curX = interpolate(localProg, [0, 1], [emitterX, targetX]);
            const curY = interpolate(localProg, [0, 1], [emitterY, targetY]);

            return (
              <line
                key={idx}
                x1={emitterX}
                y1={emitterY}
                x2={curX}
                y2={curY}
                stroke={FRIENDLY_COLORS.coral}
                strokeWidth={4}
                strokeDasharray="10 12"
                strokeDashoffset={dashScroll}
                strokeLinecap="round"
                opacity={localProg > 0 ? 0.65 : 0}
              />
            );
          })}
        </svg>

        {/* Celular redondeado a la izquierda */}
        <div
          style={{
            position: "absolute",
            left: 92,
            top: 615 + phoneBob,
            transform: `scale(${interpolate(entry, [0, 1], [0.75, 1])}) rotate(-4deg)`,
            opacity: entry,
          }}
        >
          <FriendlyPhoneSvg
            mood="scanning"
            eyeShiftX={5}
            width={235}
            height={415}
          />
        </div>

        {/* Cara amigable a la derecha llenándose de puntitos como constelación */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 635,
            transform: `scale(${interpolate(entry, [0, 1], [0.82, 1])})`,
            opacity: entry,
          }}
        >
          <FriendlyFaceSvg
            mood="neutral"
            blink={isFaceBlinking}
            constellationProgress={constellationProgress}
            size={360}
          />
        </div>

        {/* Mini comparación visual en 2 tarjetas redondeadas lado a lado: Foto plana vs Cara 3D */}
        <div
          style={{
            position: "absolute",
            top: 1120,
            left: 84,
            right: 84,
            display: "flex",
            gap: 28,
            alignItems: "stretch",
          }}
        >
          {/* Tarjeta Izquierda: Foto plana ❌ Sin relieve */}
          <div
            style={{
              flex: 1,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 30,
              padding: "28px 24px",
              border: `4px solid ${FRIENDLY_COLORS.coral}`,
              boxShadow: CARD_SHADOW_LIGHT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              transform: `scale(${interpolate(leftComparePop, [0, 1], [0.78, 1])})`,
              opacity: leftComparePop,
            }}
          >
            <FlatPhotoSvg size={130} />
            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                color: FRIENDLY_COLORS.coral,
                textAlign: "center",
              }}
            >
              Foto plana ✕
            </div>
            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 700,
                color: FRIENDLY_COLORS.textMuted,
                textAlign: "center",
              }}
            >
              Sin relieve
            </div>
          </div>

          {/* Tarjeta Derecha: Tu cara 3D ✅ Mide nariz y ojos */}
          <div
            style={{
              flex: 1,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 30,
              padding: "28px 24px",
              border: `4px solid ${FRIENDLY_COLORS.mint}`,
              boxShadow: CARD_SHADOW_LIGHT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              transform: `scale(${interpolate(rightComparePop, [0, 1], [0.78, 1])})`,
              opacity: rightComparePop,
            }}
          >
            <div style={{ position: "relative" }}>
              <FriendlyFaceSvg
                mood="happy"
                constellationProgress={1}
                size={130}
              />
              <div
                style={{
                  position: "absolute",
                  right: -8,
                  bottom: 0,
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  backgroundColor: FRIENDLY_COLORS.mint,
                  border: "4px solid #FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 24,
                  fontWeight: 900,
                }}
              >
                ✓
              </div>
            </div>
            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                color: FRIENDLY_COLORS.mint,
                textAlign: "center",
              }}
            >
              Tu cara 3D ✓
            </div>
            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 700,
                color: FRIENDLY_COLORS.textMuted,
                textAlign: "center",
              }}
            >
              Mide nariz y ojos
            </div>
          </div>
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Mide tu cara con"
        highlight={
          <>
            <AnimatedCounter to={30000} startFrame={16} durationFrames={100} /> puntos
          </>
        }
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
