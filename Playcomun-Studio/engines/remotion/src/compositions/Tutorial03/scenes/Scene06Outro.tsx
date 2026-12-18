import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrandOutro,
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
 * Escena 06 — Cierre (0:38.6 – 0:50.0 | frames 1158–1500 | duration 342)
 */
export const Scene06Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeEnter = spring({
    frame: Math.max(0, frame - 22),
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
        gap: 26,
      }}
    >
      {/* Closing Headline */}
      <TutorialTitle
        fontSize={52}
        delayFrames={4}
        eyebrow="F12 · CHROME DEVTOOLS"
        title={
          <>
            REVISÁ TU WEB{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>ANTES DE COMPARTIRLA.</span>
          </>
        }
      />

      {/* Clean Adapted Mobile Preview Stage */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 490,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BrowserFrame
          url={DEMO_URL}
          variant="mobile"
          width={310}
          height={480}
          delayFrames={8}
          style={{
            border: `6px solid ${TUTORIAL_COLORS.text}`,
            boxShadow: "0 26px 64px rgba(124, 58, 237, 0.16)",
          }}
        >
          <MockWebPageContent mode="mobile-good" compact />
        </BrowserFrame>

        {/* Floating Validation Badges on both sides */}
        <div
          style={{
            position: "absolute",
            left: 14,
            top: 90,
            padding: "12px 18px",
            borderRadius: 16,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `1.5px solid ${TUTORIAL_COLORS.primaryLight}`,
            boxShadow: "0 14px 32px rgba(124, 58, 237, 0.12)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            opacity: badgeEnter,
            transform: `translateY(${interpolate(badgeEnter, [0, 1], [14, 0])}px)`,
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
              fontSize: 17,
              fontWeight: 700,
              color: TUTORIAL_COLORS.text,
            }}
          >
            390 × 844 OK
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            right: 14,
            bottom: 84,
            padding: "12px 18px",
            borderRadius: 16,
            backgroundColor: TUTORIAL_COLORS.primary,
            color: TUTORIAL_COLORS.white,
            boxShadow: "0 14px 32px rgba(124, 58, 237, 0.28)",
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 17,
            fontWeight: 700,
            opacity: badgeEnter,
            transform: `translateY(${interpolate(badgeEnter, [0, 1], [14, 0])}px)`,
          }}
        >
          100% adaptable ✓
        </div>
      </div>

      {/* Reusable Brand Outro */}
      <BrandOutro
        delayFrames={24}
        services="Desarrollo · Diseño · Soluciones digitales"
        tagline="Tecnología que podés aplicar."
      />
    </AbsoluteFill>
  );
};
