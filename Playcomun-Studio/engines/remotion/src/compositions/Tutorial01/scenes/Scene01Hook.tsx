import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrandIntro,
  BrowserFrame,
  MOTION_EASE,
  MOTION_SPRING,
  ProgressIndicator,
  REELS_SAFE_ZONES,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { DEMO_URL } from "../data";

/**
 * Escena 01 — El problema y el gancho (0:00 – 0:06 | 180 frames)
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Barra de progreso trabada simulando carga lenta
  const stalledProgress = interpolate(frame, [10, 48, 120, 175], [0.06, 0.28, 0.31, 0.36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const spinnerAngle = (frame * 8) % 360;
  const pulse = 0.55 + 0.45 * Math.sin(frame / 10);

  const mobileEnter = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: MOTION_SPRING.smooth,
  });

  const slowTagEnter = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: MOTION_SPRING.snappy,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TUTORIAL_COLORS.lavender,
        paddingTop: REELS_SAFE_ZONES.top,
        paddingBottom: REELS_SAFE_ZONES.bottom,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: 34,
      }}
    >
      {/* Top Brand Identifier */}
      <BrandIntro delayFrames={0} />

      {/* Main Hook Title */}
      <TutorialTitle
        fontSize={68}
        delayFrames={6}
        title={
          <>
            ¿TU PÁGINA WEB{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>ES RÁPIDA</span>?
          </>
        }
        subtitle="Aprendé a comprobar su velocidad real en segundos."
      />

      {/* Visual Stage: Desktop + Mobile Mockups loading slowly */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 760,
          marginTop: 10,
        }}
      >
        {/* Desktop Browser Mockup */}
        <BrowserFrame
          url={DEMO_URL}
          variant="desktop"
          width={760}
          height={540}
          delayFrames={10}
          style={{
            position: "absolute",
            left: 0,
            top: 20,
          }}
        >
          {/* Stalled top loading bar */}
          <div style={{ padding: "0 0 0 0" }}>
            <ProgressIndicator
              progress={stalledProgress}
              height={6}
              color={TUTORIAL_COLORS.scoreAverage}
              trackColor="#F1F0F5"
            />
          </div>

          <div
            style={{
              padding: 30,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Skeleton navbar */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div
                style={{
                  width: 150,
                  height: 22,
                  borderRadius: 8,
                  backgroundColor: "#ECE9F8",
                  opacity: pulse,
                }}
              />
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ width: 64, height: 14, borderRadius: 6, backgroundColor: "#F2F0FA" }} />
                <div style={{ width: 64, height: 14, borderRadius: 6, backgroundColor: "#F2F0FA" }} />
                <div style={{ width: 76, height: 14, borderRadius: 6, backgroundColor: "#ECE9F8" }} />
              </div>
            </div>

            {/* Central spinner + waiting message */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
              }}
            >
              <svg
                width="64"
                height="64"
                viewBox="0 0 64 64"
                style={{ transform: `rotate(${spinnerAngle}deg)` }}
              >
                <circle
                  cx="32"
                  cy="32"
                  r="25"
                  fill="none"
                  stroke={TUTORIAL_COLORS.border}
                  strokeWidth="6"
                />
                <path
                  d="M32 7a25 25 0 0 1 25 25"
                  fill="none"
                  stroke={TUTORIAL_COLORS.primary}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>

              <div
                style={{
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 22,
                  fontWeight: 600,
                  color: TUTORIAL_COLORS.textMuted,
                }}
              >
                Cargando contenido... {Math.round(stalledProgress * 100)}%
              </div>

              <div style={{ width: 320 }}>
                <ProgressIndicator
                  progress={stalledProgress}
                  height={10}
                  color={TUTORIAL_COLORS.primary}
                  trackColor={TUTORIAL_COLORS.border}
                />
              </div>
            </div>

            {/* Skeleton cards at bottom */}
            <div style={{ display: "flex", gap: 14, opacity: pulse }}>
              <div style={{ flex: 1, height: 74, borderRadius: 14, backgroundColor: "#F4F2FB" }} />
              <div style={{ flex: 1, height: 74, borderRadius: 14, backgroundColor: "#F4F2FB" }} />
              <div style={{ flex: 1, height: 74, borderRadius: 14, backgroundColor: "#F4F2FB" }} />
            </div>
          </div>
        </BrowserFrame>

        {/* Mobile Browser Mockup overlapping bottom-right */}
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 18,
            opacity: mobileEnter,
            transform: `translateY(${interpolate(mobileEnter, [0, 1], [36, 0])}px)`,
          }}
        >
          <BrowserFrame
            url={DEMO_URL}
            variant="mobile"
            width={276}
            height={470}
            animateEnter={false}
          >
            <ProgressIndicator
              progress={stalledProgress * 0.85}
              height={5}
              color={TUTORIAL_COLORS.scoreAverage}
              trackColor="#F1F0F5"
            />
            <div
              style={{
                padding: 20,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: 110,
                  borderRadius: 14,
                  backgroundColor: "#F4F2FB",
                  opacity: pulse,
                }}
              />
              <svg
                width="44"
                height="44"
                viewBox="0 0 64 64"
                style={{ transform: `rotate(${spinnerAngle}deg)` }}
              >
                <circle
                  cx="32"
                  cy="32"
                  r="24"
                  fill="none"
                  stroke={TUTORIAL_COLORS.border}
                  strokeWidth="6"
                />
                <path
                  d="M32 8a24 24 0 0 1 24 24"
                  fill="none"
                  stroke={TUTORIAL_COLORS.primary}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
              <span
                style={{
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 16,
                  fontWeight: 600,
                  color: TUTORIAL_COLORS.textMuted,
                }}
              >
                Esperando respuesta...
              </span>
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ width: "90%", height: 12, borderRadius: 6, backgroundColor: "#F2F0FA" }} />
                <div style={{ width: "70%", height: 12, borderRadius: 6, backgroundColor: "#F2F0FA" }} />
              </div>
            </div>
          </BrowserFrame>
        </div>

        {/* Floating status badge */}
        <div
          style={{
            position: "absolute",
            left: 24,
            bottom: 52,
            padding: "14px 22px",
            borderRadius: 18,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2px solid ${TUTORIAL_COLORS.primary}`,
            boxShadow: "0 16px 36px rgba(124, 58, 237, 0.15)",
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: slowTagEnter,
            transform: `translateY(${interpolate(slowTagEnter, [0, 1], [16, 0])}px)`,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 99,
              backgroundColor: TUTORIAL_COLORS.scoreAverage,
            }}
          />
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 21,
              fontWeight: 600,
              color: TUTORIAL_COLORS.text,
            }}
          >
            Si tarda en cargar, perdés visitas
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
