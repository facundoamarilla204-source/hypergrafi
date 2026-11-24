import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BRAND_ASSETS,
  BRAND_COLORS,
  FONT_BODY,
  FONT_DISPLAY,
} from "../theme/brand";
import { fadeSlideUp } from "../animations/motion";

interface EditorialHeaderProps {
  tag: string;
  category?: string;
  delayFrames?: number;
  showLogo?: boolean;
}

export const EditorialHeader: React.FC<EditorialHeaderProps> = ({
  tag,
  category,
  delayFrames = 2,
  showLogo = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        ...fadeSlideUp(frame, fps, delayFrames, 16),
        display: "flex",
        flexDirection: "column",
        gap: 14,
        borderBottom: `1.5px solid ${BRAND_COLORS.hairline}`,
        paddingBottom: 18,
      }}
    >
      {showLogo && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 310,
              height: 68,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
            }}
          >
            <Img
              src={staticFile(BRAND_ASSETS.logoHorizontal)}
              style={{
                width: 340,
                height: 340,
                objectFit: "contain",
                marginLeft: -26,
                marginTop: 8,
              }}
            />
          </div>
          {category && (
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: BRAND_COLORS.graphiteMuted,
                backgroundColor: "rgba(30, 30, 30, 0.05)",
                padding: "8px 18px",
                borderRadius: 999,
              }}
            >
              {category}
            </span>
          )}
        </div>
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: BRAND_COLORS.red,
          }}
        >
          {tag}
        </span>
        {!showLogo && category && (
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 28,
              fontWeight: 600,
              color: BRAND_COLORS.graphiteMuted,
            }}
          >
            {category}
          </span>
        )}
      </div>
    </div>
  );
};

interface EditorialTitleProps {
  children: React.ReactNode;
  size?: "hero" | "section";
  delayFrames?: number;
  subtitle?: string;
}

export const EditorialTitle: React.FC<EditorialTitleProps> = ({
  children,
  size = "section",
  delayFrames = 6,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fontSize = size === "hero" ? 94 : 68;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <h1
        style={{
          ...fadeSlideUp(frame, fps, delayFrames, 28),
          fontFamily: FONT_DISPLAY,
          fontSize,
          fontWeight: 500,
          lineHeight: 1.06,
          color: BRAND_COLORS.graphite,
          margin: 0,
        }}
      >
        {children}
      </h1>
      {subtitle && (
        <p
          style={{
            ...fadeSlideUp(frame, fps, delayFrames + 5, 20),
            fontFamily: FONT_BODY,
            fontSize: 32,
            fontWeight: 500,
            lineHeight: 1.38,
            color: BRAND_COLORS.graphiteMuted,
            margin: 0,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

