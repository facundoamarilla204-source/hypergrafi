import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { IDE_COLORS, IDE_FONTS } from "../theme/tokens";
import {
  MascotAction,
  MascotBot,
  MascotFacing,
  MascotMood,
  MascotPoseMode,
  MascotStance,
} from "./MascotBot";

export type UIFrameProps = {
  language: string;
  languageColor?: string;
  topic?: string;
  progress?: number;
  showMascot?: boolean;
  mascotMood?: MascotMood;
  mascotAction?: MascotAction;
  mascotPoseMode?: MascotPoseMode;
  mascotFacing?: MascotFacing;
  mascotStance?: MascotStance;
  mascotHighlightTargetY?: number;
  mascotMoodStartFrame?: number;
  mascotActionStartFrame?: number;
  mascotSize?: number;
  children: React.ReactNode;
};

export const UIFrame: React.FC<UIFrameProps> = ({
  language,
  languageColor = IDE_COLORS.accent,
  topic,
  progress,
  showMascot = true,
  mascotMood = "talking",
  mascotAction = "idle",
  mascotPoseMode = "full",
  mascotFacing = "left",
  mascotStance = "grounded",
  mascotHighlightTargetY,
  mascotMoodStartFrame = 0,
  mascotActionStartFrame,
  mascotSize = 165,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const computedProgress =
    progress ?? Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: IDE_COLORS.bg,
        fontFamily: IDE_FONTS.ui,
        color: IDE_COLORS.textPrimary,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Subtle ambient IDE glows */}
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -180,
          width: 640,
          height: 640,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.10) 0%, rgba(56, 189, 248, 0) 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -240,
          left: -180,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.07) 0%, rgba(56, 189, 248, 0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Discreet fixed top header */}
      <header
        style={{
          padding: "84px 64px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          zIndex: 2,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: IDE_FONTS.mono,
                fontSize: 26,
                fontWeight: 700,
                color: IDE_COLORS.accent,
              }}
            >
              &lt;/&gt;
            </span>
            <span
              style={{
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: IDE_COLORS.textPrimary,
              }}
            >
              BIT A BIT
            </span>
            {topic ? (
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 500,
                  color: IDE_COLORS.textSecondary,
                  marginLeft: 8,
                }}
              >
                · {topic}
              </span>
            ) : null}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 20px",
              borderRadius: 999,
              backgroundColor: IDE_COLORS.surface,
              border: `1.5px solid ${IDE_COLORS.border}`,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: languageColor,
              }}
            />
            <span
              style={{
                fontFamily: IDE_FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: IDE_COLORS.textPrimary,
              }}
            >
              {language.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Subtle progress bar */}
        <div
          style={{
            width: "100%",
            height: 4,
            borderRadius: 999,
            backgroundColor: IDE_COLORS.borderSubtle,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${computedProgress * 100}%`,
              height: "100%",
              borderRadius: 999,
              backgroundColor: IDE_COLORS.accent,
              boxShadow: `0 0 12px ${IDE_COLORS.accent}`,
            }}
          />
        </div>
      </header>

      {/* Main vertical stage */}
      <main
        style={{
          flex: 1,
          padding: "28px 64px 190px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 36,
          zIndex: 1,
        }}
      >
        {children}
      </main>

      {/* Mascota articulada en esquina inferior derecha (fuera del área de código) */}
      {showMascot ? (
        <div
          style={{
            position: "absolute",
            right: 48,
            bottom: 84,
            zIndex: 3,
            pointerEvents: "none",
          }}
        >
          <MascotBot
            size={mascotSize}
            mood={mascotMood}
            action={mascotAction}
            poseMode={mascotPoseMode}
            facing={mascotFacing}
            stance={mascotStance}
            highlightTargetY={mascotHighlightTargetY}
            moodStartFrame={mascotMoodStartFrame}
            actionStartFrame={mascotActionStartFrame}
          />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
