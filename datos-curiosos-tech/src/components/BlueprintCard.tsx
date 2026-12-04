import React from "react";
import {
  ACCENT_HEX,
  BLUEPRINT_COLORS,
  BLUEPRINT_FONTS,
  CARD_SHADOW_DARK,
  CARD_SHADOW_LIGHT,
  type BlueprintAccent,
  type BlueprintMode,
} from "../theme/tokens";

type BlueprintCardProps = {
  children: React.ReactNode;
  headerLabel?: string;
  headerRight?: string;
  accent?: BlueprintAccent;
  mode?: BlueprintMode;
  style?: React.CSSProperties;
};

export const BlueprintCard: React.FC<BlueprintCardProps> = ({
  children,
  headerLabel,
  headerRight,
  accent = "blue",
  mode = "light",
  style,
}) => {
  const isDark = mode === "dark";
  const accentColor = ACCENT_HEX[accent];

  return (
    <div
      style={{
        backgroundColor: isDark
          ? BLUEPRINT_COLORS.surfaceDark
          : BLUEPRINT_COLORS.surfaceLight,
        border: `1.5px solid ${
          isDark ? BLUEPRINT_COLORS.borderDark : BLUEPRINT_COLORS.borderLight
        }`,
        borderRadius: 16,
        boxShadow: isDark ? CARD_SHADOW_DARK : CARD_SHADOW_LIGHT,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      {headerLabel ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 18px",
            borderBottom: `1px solid ${
              isDark ? BLUEPRINT_COLORS.borderDark : BLUEPRINT_COLORS.borderLight
            }`,
            backgroundColor: isDark ? "#1C1C20" : "#FAFAFC",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 2,
                backgroundColor: accentColor,
              }}
            />
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.mono,
                fontSize: 19,
                fontWeight: 700,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                color: isDark
                  ? BLUEPRINT_COLORS.inkLight
                  : BLUEPRINT_COLORS.inkDark,
              }}
            >
              {headerLabel}
            </span>
          </div>

          {headerRight ? (
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: accentColor,
              }}
            >
              {headerRight}
            </span>
          ) : null}
        </div>
      ) : null}

      <div style={{ flex: 1, position: "relative" }}>{children}</div>
    </div>
  );
};
