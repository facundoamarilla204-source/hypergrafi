import React from "react";
import { getScoreColor, TUTORIAL_COLORS, TUTORIAL_FONTS } from "../../../shared";
import { DEMO_URL } from "../data";

export interface PageSpeedHeaderProps {
  inputValue?: string;
  inputFocused?: boolean;
  buttonPressed?: boolean;
  showCaret?: boolean;
  activeTab?: "mobile" | "desktop";
  showTabs?: boolean;
}

/**
 * Barra superior e input fieles a la estructura real de Google PageSpeed Insights.
 */
export const PageSpeedTopBar: React.FC = () => {
  return (
    <div
      style={{
        height: 58,
        padding: "0 22px",
        backgroundColor: TUTORIAL_COLORS.white,
        borderBottom: `1px solid ${TUTORIAL_COLORS.googleBorder}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* Speedometer mark inspired by PageSpeed */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 4a8 8 0 0 0-8 8c0 2.21.9 4.21 2.35 5.65"
            stroke="#1A73E8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M17.65 17.65A7.96 7.96 0 0 0 20 12a8 8 0 0 0-8-8"
            stroke="#0CCE6B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M12 12l4-3.5" stroke="#202124" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2" fill="#202124" />
        </svg>
        <span
          style={{
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 20,
            fontWeight: 600,
            color: TUTORIAL_COLORS.googleText,
            letterSpacing: "-0.01em",
          }}
        >
          PageSpeed Insights
        </span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontFamily: TUTORIAL_FONTS.body,
          fontSize: 15,
          fontWeight: 500,
          color: TUTORIAL_COLORS.googleMuted,
        }}
      >
        <span>Docs</span>
        <span
          style={{
            width: 28,
            height: 28,
            borderRadius: 99,
            backgroundColor: TUTORIAL_COLORS.googleGrayBg,
            border: `1px solid ${TUTORIAL_COLORS.googleBorder}`,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 13,
            fontWeight: 700,
            color: TUTORIAL_COLORS.googleBlue,
          }}
        >
          P
        </span>
      </div>
    </div>
  );
};

export const PageSpeedSearchRow: React.FC<{
  inputValue: string;
  inputFocused?: boolean;
  buttonPressed?: boolean;
  showCaret?: boolean;
}> = ({ inputValue, inputFocused = false, buttonPressed = false, showCaret = false }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        width: "100%",
      }}
    >
      <div
        style={{
          flex: 1,
          height: 54,
          borderRadius: 8,
          backgroundColor: TUTORIAL_COLORS.white,
          border: `2px solid ${
            inputFocused ? TUTORIAL_COLORS.googleBlue : TUTORIAL_COLORS.googleBorder
          }`,
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          fontFamily: TUTORIAL_FONTS.body,
          fontSize: 20,
          fontWeight: 500,
          color: inputValue ? TUTORIAL_COLORS.googleText : "#80868B",
          boxShadow: inputFocused ? "0 0 0 3px rgba(26, 115, 232, 0.16)" : "none",
        }}
      >
        <span>{inputValue || "Ingresá una URL de página web"}</span>
        {showCaret ? (
          <span
            style={{
              display: "inline-block",
              width: 2,
              height: 24,
              backgroundColor: TUTORIAL_COLORS.googleBlue,
              marginLeft: 2,
            }}
          />
        ) : null}
      </div>

      <div
        style={{
          height: 54,
          padding: "0 26px",
          borderRadius: 8,
          backgroundColor: buttonPressed
            ? TUTORIAL_COLORS.googleBlueDark
            : TUTORIAL_COLORS.googleBlue,
          color: TUTORIAL_COLORS.white,
          fontFamily: TUTORIAL_FONTS.body,
          fontSize: 19,
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: buttonPressed ? "scale(0.96)" : "scale(1)",
          boxShadow: "0 4px 12px rgba(26, 115, 232, 0.28)",
          flexShrink: 0,
        }}
      >
        Analizar
      </div>
    </div>
  );
};

export const PageSpeedDeviceTabs: React.FC<{ activeTab: "mobile" | "desktop" }> = ({
  activeTab,
}) => {
  const renderTab = (id: "mobile" | "desktop", label: string) => {
    const isActive = activeTab === id;
    return (
      <div
        style={{
          padding: "12px 24px",
          borderBottom: `3px solid ${
            isActive ? TUTORIAL_COLORS.googleBlue : "transparent"
          }`,
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontFamily: TUTORIAL_FONTS.body,
          fontSize: 18,
          fontWeight: isActive ? 700 : 500,
          color: isActive ? TUTORIAL_COLORS.googleBlue : TUTORIAL_COLORS.googleMuted,
        }}
      >
        {id === "mobile" ? (
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
            <rect
              x="7"
              y="2.5"
              width="10"
              height="19"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="12" cy="18" r="1" fill="currentColor" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect
              x="3"
              y="4"
              width="18"
              height="12"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path d="M8 20h8M12 16v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
        <span>{label}</span>
      </div>
    );
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 18,
        borderBottom: `1px solid ${TUTORIAL_COLORS.googleBorder}`,
        backgroundColor: TUTORIAL_COLORS.white,
      }}
    >
      {renderTab("mobile", "Celular")}
      {renderTab("desktop", "Computadora")}
    </div>
  );
};

export const PageSpeedMiniGauge: React.FC<{
  score: number;
  label: string;
  size?: number;
  progress?: number;
}> = ({ score, label, size = 96, progress = 1 }) => {
  const { main, bg } = getScoreColor(score);
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - (score / 100) * progress);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size / 2} cy={size / 2} r={radius} fill={bg} stroke="#ECEFF1" strokeWidth={strokeWidth} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={main}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <span
          style={{
            position: "absolute",
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: Math.round(size * 0.34),
            fontWeight: 800,
            color: main,
          }}
        >
          {Math.round(score * progress)}
        </span>
      </div>
      <span
        style={{
          fontFamily: TUTORIAL_FONTS.body,
          fontSize: 15,
          fontWeight: 600,
          color: TUTORIAL_COLORS.googleText,
        }}
      >
        {label}
      </span>
    </div>
  );
};

export const PageSpeedUrlSummary: React.FC<{ url?: string }> = ({ url = DEMO_URL }) => (
  <div
    style={{
      padding: "10px 20px",
      backgroundColor: TUTORIAL_COLORS.googleGrayBg,
      borderBottom: `1px solid ${TUTORIAL_COLORS.googleBorder}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      fontFamily: TUTORIAL_FONTS.body,
      fontSize: 15,
      color: TUTORIAL_COLORS.googleMuted,
    }}
  >
    <span>
      Informe de <strong style={{ color: TUTORIAL_COLORS.googleText }}>{url}</strong>
    </span>
    <span style={{ color: TUTORIAL_COLORS.googleBlue, fontWeight: 600 }}>Lighthouse 12</span>
  </div>
);
