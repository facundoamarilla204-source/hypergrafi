import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  BrowserFrame,
  InfoCard,
  MOTION_EASE,
  REELS_SAFE_ZONES,
  StepIndicator,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { DEMO_FILE, SQUOOSH_URL } from "../data";
import { SquooshSplitViewport, SquooshTopToolbar } from "../components/SquooshUI";

/**
 * Escena 04 — Comparación antes / después (0:26 – 0:38 | frames 780–1140)
 */
export const Scene04CompareBeforeAfter: React.FC = () => {
  const frame = useCurrentFrame();

  // Movimiento fluido y realista de la barra divisora vertical de Squoosh (159 frames)
  // 0.50 -> 0.16 (izquierda) -> 0.84 (derecha) -> 0.48 (centro)
  const splitRatio = interpolate(
    frame,
    [0, 16, 62, 114, 148, 159],
    [0.5, 0.5, 0.16, 0.84, 0.48, 0.48],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: MOTION_EASE.inOut,
    }
  );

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
        alignItems: "flex-start",
        gap: 24,
      }}
    >
      <StepIndicator step="03" label="Compará en tiempo real" />

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={4}
        title={
          <>
            Deslizá la barra y mirá la{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>calidad</span>
          </>
        }
      />

      {/* Protagonist Split-View Comparison Browser */}
      <BrowserFrame
        url={SQUOOSH_URL}
        variant="desktop"
        width="100%"
        height={670}
        delayFrames={6}
        style={{
          boxShadow: "0 28px 70px rgba(124, 58, 237, 0.14)",
          border: `2px solid ${TUTORIAL_COLORS.border}`,
        }}
      >
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
          <SquooshTopToolbar zoomLabel="100%" fileName={DEMO_FILE.optimizedName} />

          <div style={{ flex: 1, position: "relative" }}>
            <SquooshSplitViewport
              splitRatio={splitRatio}
              leftLabel={`Original · ${DEMO_FILE.originalSizeLabel}`}
              rightLabel={`WebP · ${DEMO_FILE.optimizedSizeLabel}`}
              showLabels
              imagePadding={20}
              showHandleGlow
            />
          </div>
        </div>
      </BrowserFrame>

      {/* Bottom Editorial Takeaway InfoCard */}
      <InfoCard
        variant="white"
        padding="20px 26px"
        delayFrames={24}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              backgroundColor: TUTORIAL_COLORS.lavender,
              border: `1.5px solid ${TUTORIAL_COLORS.primaryLight}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"
                stroke={TUTORIAL_COLORS.primary}
                strokeWidth="2.2"
              />
              <circle cx="12" cy="12" r="3" stroke={TUTORIAL_COLORS.primary} strokeWidth="2.2" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 23,
                fontWeight: 800,
                color: TUTORIAL_COLORS.text,
              }}
            >
              Misma nitidez visual en ambos lados
            </span>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 18,
                fontWeight: 500,
                color: TUTORIAL_COLORS.textMuted,
              }}
            >
              El ojo humano no nota pérdida a calidad 75% en WebP.
            </span>
          </div>
        </div>

        <div
          style={{
            padding: "8px 16px",
            borderRadius: 99,
            backgroundColor: TUTORIAL_COLORS.scoreGoodBg,
            color: "#067A40",
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 18,
            fontWeight: 800,
            whiteSpace: "nowrap",
          }}
        >
          Sin pérdida
        </div>
      </InfoCard>
    </AbsoluteFill>
  );
};
