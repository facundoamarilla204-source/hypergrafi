import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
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
import { DEMO_FILE, DEMO_PHOTO_SRC, DEMO_SITE_URL } from "../data";

/**
 * Escena 01 — El problema y el gancho (0:00 – 0:06 | frames 0–180)
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Barra de progreso frenada por la imagen pesada
  const stalledProgress = interpolate(frame, [8, 42, 115, 175], [0.06, 0.24, 0.28, 0.31], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const fileCardEnter = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: MOTION_SPRING.smooth,
  });

  const warningPulse = 0.65 + 0.35 * Math.sin(frame / 9);
  const spinnerAngle = (frame * 7) % 360;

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
        gap: 32,
      }}
    >
      {/* Top Brand Identifier */}
      <BrandIntro label="TUTORIAL" delayFrames={0} />

      {/* Main Hook Headline */}
      <TutorialTitle
        fontSize={68}
        delayFrames={6}
        title={
          <>
            ¿TUS FOTOS{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>FRENAN TU WEB?</span>
          </>
        }
        subtitle="Achicalas gratis en segundos sin perder calidad."
      />

      {/* Visual Stage: BrowserFrame stalled by heavy image file card */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 760,
          marginTop: 8,
        }}
      >
        <BrowserFrame
          url={DEMO_SITE_URL}
          variant="desktop"
          width="100%"
          height={560}
          delayFrames={10}
        >
          {/* Stalled orange/red loading bar */}
          <ProgressIndicator
            progress={stalledProgress}
            height={7}
            color={TUTORIAL_COLORS.scorePoor}
            trackColor="#F1F0F5"
          />

          <div
            style={{
              padding: 32,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backgroundColor: TUTORIAL_COLORS.white,
            }}
          >
            {/* Skeleton navbar */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div
                style={{
                  width: 148,
                  height: 20,
                  borderRadius: 8,
                  backgroundColor: "#ECE9F8",
                }}
              />
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ width: 64, height: 14, borderRadius: 6, backgroundColor: "#F3F1FA" }} />
                <div style={{ width: 64, height: 14, borderRadius: 6, backgroundColor: "#F3F1FA" }} />
                <div style={{ width: 78, height: 14, borderRadius: 6, backgroundColor: "#ECE9F8" }} />
              </div>
            </div>

            {/* Hero image placeholder struggling to load */}
            <div
              style={{
                flex: 1,
                margin: "24px 0",
                borderRadius: 20,
                backgroundColor: "#FAF9FD",
                border: `2px dashed ${TUTORIAL_COLORS.border}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Partially loaded top sliver of the hero image */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: `${Math.round(stalledProgress * 100)}%`,
                  overflow: "hidden",
                  opacity: 0.25,
                }}
              >
                <Img
                  src={staticFile(DEMO_PHOTO_SRC)}
                  style={{ width: "100%", height: 320, objectFit: "cover" }}
                />
              </div>

              <svg
                width="54"
                height="54"
                viewBox="0 0 64 64"
                style={{ transform: `rotate(${spinnerAngle}deg)`, zIndex: 2 }}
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
                  stroke={TUTORIAL_COLORS.scorePoor}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>

              <div
                style={{
                  zIndex: 2,
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 22,
                  fontWeight: 600,
                  color: TUTORIAL_COLORS.textMuted,
                }}
              >
                Cargando portada... {Math.round(stalledProgress * 100)}%
              </div>

              <div style={{ width: 320, zIndex: 2 }}>
                <ProgressIndicator
                  progress={stalledProgress}
                  height={10}
                  color={TUTORIAL_COLORS.scoreAverage}
                  trackColor={TUTORIAL_COLORS.border}
                />
              </div>
            </div>

            {/* Bottom skeleton blocks */}
            <div style={{ display: "flex", gap: 14 }}>
              <div style={{ flex: 1, height: 58, borderRadius: 12, backgroundColor: "#F4F2FB" }} />
              <div style={{ flex: 1, height: 58, borderRadius: 12, backgroundColor: "#F4F2FB" }} />
              <div style={{ flex: 1, height: 58, borderRadius: 12, backgroundColor: "#F4F2FB" }} />
            </div>
          </div>
        </BrowserFrame>

        {/* Heavy File Card Mockup overlapping bottom — red/orange alert */}
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            bottom: 18,
            padding: "22px 26px",
            borderRadius: 24,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2.5px solid ${TUTORIAL_COLORS.scorePoor}`,
            boxShadow: "0 24px 54px rgba(255, 78, 66, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            opacity: fileCardEnter,
            transform: `translateY(${interpolate(fileCardEnter, [0, 1], [32, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* Photo Thumbnail */}
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 16,
                overflow: "hidden",
                border: `1.5px solid ${TUTORIAL_COLORS.border}`,
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile(DEMO_PHOTO_SRC)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span
                style={{
                  fontFamily: TUTORIAL_FONTS.mono,
                  fontSize: 24,
                  fontWeight: 700,
                  color: TUTORIAL_COLORS.text,
                }}
              >
                {DEMO_FILE.originalName}
              </span>
              <span
                style={{
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 19,
                  fontWeight: 600,
                  color: TUTORIAL_COLORS.textMuted,
                }}
              >
                Archivo sin optimizar · bloquea la carga
              </span>
            </div>
          </div>

          {/* Heavy weight badge in red/orange */}
          <div
            style={{
              padding: "14px 22px",
              borderRadius: 18,
              backgroundColor: TUTORIAL_COLORS.scorePoorBg,
              border: `2px solid ${TUTORIAL_COLORS.scorePoor}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              flexShrink: 0,
              opacity: warningPulse * 0.2 + 0.8,
            }}
          >
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 32,
                fontWeight: 800,
                color: TUTORIAL_COLORS.scorePoor,
                lineHeight: 1,
              }}
            >
              {DEMO_FILE.originalSizeLabel}
            </span>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 14,
                fontWeight: 700,
                color: "#C83228",
                marginTop: 4,
                letterSpacing: "0.04em",
              }}
            >
              MUY PESADA
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
