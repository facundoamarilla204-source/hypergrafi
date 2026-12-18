import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrandIntro,
  BrowserFrame,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { DEMO_URL } from "../data";
import { MockWebPageContent } from "../components/ChromeDevToolsUI";

/**
 * Escena 01 — El problema y el gancho (0:00.0 – 0:07.7 | frames 0–231)
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Celular roto entra justo en "pero nunca te fijaste cómo se ve en un celular" (~frame 66)
  const brokenMobileEnter = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: MOTION_SPRING.smooth,
  });

  const warningBadgeEnter = spring({
    frame: Math.max(0, frame - 98),
    fps,
    config: MOTION_SPRING.snappy,
  });

  const desktopOkEnter = spring({
    frame: Math.max(0, frame - 24),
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
        gap: 30,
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
            ¿TU WEB{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>SE ROMPE EN CELULAR?</span>
          </>
        }
        subtitle="Comprobalo en 10 segundos directo desde Chrome."
      />

      {/* Visual Stage: Impeccable Desktop + Broken Mobile overlapping */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 760,
          marginTop: 8,
        }}
      >
        {/* Impeccable Desktop BrowserFrame */}
        <BrowserFrame
          url={DEMO_URL}
          variant="desktop"
          width={760}
          height={500}
          delayFrames={10}
          style={{
            position: "absolute",
            left: 0,
            top: 12,
          }}
        >
          <MockWebPageContent mode="desktop" />
        </BrowserFrame>

        {/* Desktop OK Badge */}
        <div
          style={{
            position: "absolute",
            left: 20,
            top: 472,
            padding: "10px 18px",
            borderRadius: 99,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2px solid ${TUTORIAL_COLORS.scoreGood}`,
            boxShadow: "0 12px 28px rgba(17, 17, 17, 0.09)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            opacity: desktopOkEnter,
            transform: `translateY(${interpolate(desktopOkEnter, [0, 1], [14, 0])}px)`,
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
              fontSize: 18,
              fontWeight: 700,
              color: "#067A40",
            }}
          >
            En compu: impecable ✓
          </span>
        </div>

        {/* Broken Mobile Mockup overlapping bottom-right */}
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 24,
            opacity: brokenMobileEnter,
            transform: `translateY(${interpolate(brokenMobileEnter, [0, 1], [44, 0])}px)`,
          }}
        >
          <BrowserFrame
            url={DEMO_URL}
            variant="mobile"
            width={296}
            height={500}
            animateEnter={false}
            style={{
              border: `6px solid ${TUTORIAL_COLORS.scorePoor}`,
              boxShadow: "0 26px 64px rgba(255, 78, 66, 0.22)",
            }}
          >
            <MockWebPageContent mode="mobile-broken" />
          </BrowserFrame>
        </div>

        {/* Warning Tag pointing out broken layout */}
        <div
          style={{
            position: "absolute",
            left: 16,
            bottom: 42,
            padding: "16px 22px",
            borderRadius: 20,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2px solid ${TUTORIAL_COLORS.scorePoor}`,
            boxShadow: "0 18px 40px rgba(255, 78, 66, 0.16)",
            display: "flex",
            flexDirection: "column",
            gap: 4,
            opacity: warningBadgeEnter,
            transform: `translateY(${interpolate(warningBadgeEnter, [0, 1], [16, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 99,
                backgroundColor: TUTORIAL_COLORS.scorePoor,
              }}
            />
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 21,
                fontWeight: 800,
                color: TUTORIAL_COLORS.scorePoor,
              }}
            >
              En celular: ¡se rompe!
            </span>
          </div>
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 17,
              fontWeight: 600,
              color: TUTORIAL_COLORS.textMuted,
            }}
          >
            Texto cortado y botón desbordado
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
