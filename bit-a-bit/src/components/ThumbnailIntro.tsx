import React from "react";
import { AbsoluteFill } from "remotion";
import { IDE_COLORS, IDE_FONTS } from "../theme/tokens";
import { MascotAction, MascotBot, MascotMood } from "./MascotBot";

export type ThumbnailIntroProps = {
  title: string;
  subtitle?: string;
  language: string;
  languageColor?: string;
  previewCode?: string[];
  previewResult?: string;
  showMascot?: boolean;
  mascotMood?: MascotMood;
  mascotAction?: MascotAction;
  mascotSize?: number;
};

export const ThumbnailIntro: React.FC<ThumbnailIntroProps> = ({
  title,
  subtitle,
  language,
  languageColor = IDE_COLORS.accent,
  previewCode = [],
  previewResult,
  showMascot = true,
  mascotMood = "normal",
  mascotAction = "idle",
  mascotSize = 230,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: IDE_COLORS.bg,
        fontFamily: IDE_FONTS.ui,
        color: IDE_COLORS.textPrimary,
        padding: "110px 68px 140px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      {/* Ambient cyan glow for clean thumbnail contrast */}
      <div
        style={{
          position: "absolute",
          top: -180,
          right: -140,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.20) 0%, rgba(56, 189, 248, 0) 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -220,
          left: -180,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(56, 189, 248, 0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Top Brand + Language Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: IDE_COLORS.textPrimary,
          }}
        >
          <span
            style={{
              color: IDE_COLORS.accent,
              fontFamily: IDE_FONTS.mono,
              fontWeight: 700,
            }}
          >
            &lt;/&gt;
          </span>
          <span>BIT A BIT</span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "14px 28px",
            borderRadius: 999,
            backgroundColor: IDE_COLORS.surface,
            border: `2px solid ${languageColor}`,
            boxShadow: `0 0 28px rgba(56, 189, 248, 0.22)`,
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: languageColor,
            }}
          />
          <span
            style={{
              fontFamily: IDE_FONTS.mono,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: languageColor,
            }}
          >
            {language.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Main Title Block */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
          zIndex: 1,
        }}
      >
        {subtitle ? (
          <div
            style={{
              fontFamily: IDE_FONTS.mono,
              fontSize: 30,
              fontWeight: 600,
              color: IDE_COLORS.accent,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {subtitle}
          </div>
        ) : null}

        <h1
          style={{
            margin: 0,
            fontSize: 88,
            lineHeight: 1.06,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: IDE_COLORS.textPrimary,
          }}
        >
          {title}
        </h1>
      </div>

      {/* Visual Code / Result Preview Card con MascotBot asomándose arriba */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {showMascot ? (
          <div
            style={{
              position: "absolute",
              right: 28,
              top: -Math.round(mascotSize * 0.78),
              zIndex: 0,
              pointerEvents: "none",
            }}
          >
            <MascotBot
              size={mascotSize}
              poseMode="bust"
              mood={mascotMood}
              action={mascotAction}
              facing="left"
            />
          </div>
        ) : null}

        <div
          style={{
            position: "relative",
            backgroundColor: IDE_COLORS.surface,
            border: `2px solid ${IDE_COLORS.border}`,
            borderRadius: 28,
            overflow: "hidden",
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45)",
            zIndex: 1,
          }}
        >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 28px",
            borderBottom: `1px solid ${IDE_COLORS.border}`,
            backgroundColor: IDE_COLORS.surfaceElevated,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            <span
              style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                backgroundColor: IDE_COLORS.trafficRed,
              }}
            />
            <span
              style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                backgroundColor: IDE_COLORS.trafficYellow,
              }}
            />
            <span
              style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                backgroundColor: IDE_COLORS.trafficGreen,
              }}
            />
          </div>
          <span
            style={{
              fontFamily: IDE_FONTS.mono,
              fontSize: 22,
              color: IDE_COLORS.textSecondary,
            }}
          >
            preview.{language.toLowerCase()}
          </span>
        </div>

        <div
          style={{
            padding: "32px 34px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            fontFamily: IDE_FONTS.mono,
            fontSize: 30,
            lineHeight: 1.45,
          }}
        >
          {previewCode.map((line, i) => (
            <div
              key={i}
              style={{
                color:
                  i === previewCode.length - 1
                    ? IDE_COLORS.accent
                    : IDE_COLORS.synDefault,
                whiteSpace: "pre-wrap",
              }}
            >
              {line}
            </div>
          ))}

          {previewResult ? (
            <div
              style={{
                marginTop: 14,
                padding: "16px 22px",
                borderRadius: 14,
                backgroundColor: IDE_COLORS.bg,
                border: `1px solid ${IDE_COLORS.accentBorder}`,
                color: IDE_COLORS.success,
                fontSize: 28,
                fontWeight: 600,
              }}
            >
              &gt; {previewResult}
            </div>
          ) : null}
        </div>
      </div>
      </div>
    </AbsoluteFill>
  );
};
