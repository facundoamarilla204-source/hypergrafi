import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, EASE_EDITORIAL, FONT_BODY, FONT_DISPLAY, useLocalBrandFonts } from "../branding";

export interface ProductionPlaceholderProps {
  code: string;
  title: string;
  category: string;
  description: string;
  status: string;
}

export const ProductionPlaceholder: React.FC<ProductionPlaceholderProps> = ({
  code,
  title,
  category,
  description,
  status,
}) => {
  useLocalBrandFonts();
  const frame = useCurrentFrame();

  const enter = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_EDITORIAL,
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.background} 0%, ${COLORS.surface} 100%)`,
        padding: "210px 96px 260px 96px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: enter,
        }}
      >
        <span
          style={{
            padding: "12px 24px",
            borderRadius: 999,
            backgroundColor: COLORS.background,
            border: `2px solid ${COLORS.border}`,
            fontFamily: FONT_BODY,
            fontSize: 28,
            fontWeight: 600,
            color: COLORS.primary,
            letterSpacing: "0.05em",
          }}
        >
          {code} · {category.toUpperCase()}
        </span>
        <span
          style={{
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: COLORS.primary,
            color: "#FFFFFF",
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 600,
          }}
        >
          {status}
        </span>
      </div>

      <div
        style={{
          padding: "56px 48px",
          borderRadius: 36,
          backgroundColor: COLORS.background,
          border: `2.5px solid ${COLORS.border}`,
          boxShadow: "0 28px 72px rgba(124, 58, 237, 0.12)",
          display: "flex",
          flexDirection: "column",
          gap: 28,
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: FONT_DISPLAY,
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.08,
            color: COLORS.text,
            letterSpacing: "-0.025em",
          }}
        >
          {title}
        </h1>
        <p
          style={{
            margin: 0,
            fontFamily: FONT_BODY,
            fontSize: 34,
            fontWeight: 500,
            lineHeight: 1.38,
            color: "#4B5563",
          }}
        >
          {description}
        </p>
        <div
          style={{
            width: 110,
            height: 6,
            borderRadius: 99,
            backgroundColor: COLORS.secondary,
          }}
        />
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 28,
            fontWeight: 600,
            color: COLORS.primary,
          }}
        >
          Composición lista para desarrollar escenas en src/compositions/{code}/
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", opacity: enter }}>
        <Img src={staticFile("logos/logo.png")} style={{ width: 300, height: "auto" }} />
      </div>
    </AbsoluteFill>
  );
};
