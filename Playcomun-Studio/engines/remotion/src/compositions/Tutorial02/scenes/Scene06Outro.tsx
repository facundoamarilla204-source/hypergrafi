import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrandOutro,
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
 * Escena 06 — Cierre (0:48 – 0:58 | frames 1440–1740)
 */
export const Scene06Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Carga instantánea del sitio con la foto optimizada en WebP
  const fastLoad = interpolate(frame, [6, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const badgeEnter = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: MOTION_SPRING.snappy,
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${TUTORIAL_COLORS.white} 0%, ${TUTORIAL_COLORS.lavender} 100%)`,
        paddingTop: REELS_SAFE_ZONES.top,
        paddingBottom: REELS_SAFE_ZONES.bottom,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
      }}
    >
      {/* Closing Headline */}
      <TutorialTitle
        fontSize={52}
        delayFrames={4}
        eyebrow="GRATIS · SQUOOSH.APP"
        title={
          <>
            OPTIMIZÁ TUS FOTOS{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>ANTES DE SUBIRLAS.</span>
          </>
        }
      />

      {/* Fast-Loading BrowserFrame with optimized WebP photo */}
      <BrowserFrame
        url={DEMO_SITE_URL}
        variant="desktop"
        width="100%"
        height={470}
        delayFrames={8}
        style={{
          boxShadow: "0 24px 60px rgba(124, 58, 237, 0.12)",
        }}
      >
        <ProgressIndicator
          progress={fastLoad}
          height={6}
          color={TUTORIAL_COLORS.scoreGood}
          trackColor="#EEF2F6"
        />

        <div
          style={{
            padding: 24,
            height: "100%",
            backgroundColor: TUTORIAL_COLORS.white,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {/* Loaded Hero Banner */}
          <div
            style={{
              position: "relative",
              flex: 1,
              borderRadius: 16,
              overflow: "hidden",
              border: `1.5px solid ${TUTORIAL_COLORS.border}`,
              opacity: fastLoad,
              transform: `scale(${interpolate(fastLoad, [0, 1], [0.98, 1])})`,
            }}
          >
            <Img
              src={staticFile(DEMO_PHOTO_SRC)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />

            {/* Speed confirmation pill */}
            <div
              style={{
                position: "absolute",
                right: 16,
                top: 16,
                padding: "8px 16px",
                borderRadius: 99,
                backgroundColor: "rgba(255, 255, 255, 0.96)",
                border: `1.5px solid ${TUTORIAL_COLORS.scoreGood}`,
                boxShadow: "0 10px 24px rgba(17, 17, 17, 0.14)",
                display: "flex",
                alignItems: "center",
                gap: 8,
                opacity: badgeEnter,
                transform: `translateY(${interpolate(badgeEnter, [0, 1], [10, 0])}px)`,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 99,
                  backgroundColor: TUTORIAL_COLORS.scoreGood,
                }}
              />
              <span
                style={{
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#067A40",
                }}
              >
                Carga instantánea · {DEMO_FILE.optimizedLoadTime}
              </span>
            </div>
          </div>

          {/* Bottom Summary Strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 18px",
              borderRadius: 14,
              backgroundColor: TUTORIAL_COLORS.lavender,
              border: `1.5px solid ${TUTORIAL_COLORS.border}`,
            }}
          >
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: TUTORIAL_COLORS.text,
              }}
            >
              {DEMO_FILE.optimizedName}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  fontFamily: TUTORIAL_FONTS.display,
                  fontSize: 20,
                  fontWeight: 800,
                  color: TUTORIAL_COLORS.primary,
                }}
              >
                {DEMO_FILE.optimizedSizeLabel}
              </span>
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: 99,
                  backgroundColor: TUTORIAL_COLORS.scoreGoodBg,
                  color: "#067A40",
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                {DEMO_FILE.reductionLabel}
              </span>
            </div>
          </div>
        </div>
      </BrowserFrame>

      {/* Reusable Brand Outro */}
      <BrandOutro
        delayFrames={20}
        services="Desarrollo · Diseño · Soluciones digitales"
        tagline="Tecnología que podés aplicar."
      />
    </AbsoluteFill>
  );
};
