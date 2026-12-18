import React from "react";
import { Img, staticFile } from "remotion";
import { TUTORIAL_COLORS, TUTORIAL_FONTS } from "../../../shared";
import { DEMO_FILE, DEMO_PHOTO_SRC, SQUOOSH_FORMATS, SquooshFormat } from "../data";

/**
 * Fondo de tablero sutil fiel a la vista de edición de Squoosh.app
 */
export const SQUOOSH_CHECKERBOARD_STYLE: React.CSSProperties = {
  backgroundColor: "#F4F5F7",
  backgroundImage: `
    linear-gradient(45deg, #E8EAF0 25%, transparent 25%),
    linear-gradient(-45deg, #E8EAF0 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #E8EAF0 75%),
    linear-gradient(-45deg, transparent 75%, #E8EAF0 75%)
  `,
  backgroundSize: "24px 24px",
  backgroundPosition: "0 0, 0 12px, 12px -12px, -12px 0",
};

export const SQUOOSH_UI = {
  panelBg: "#262832",
  panelSurface: "#323543",
  panelBorder: "#404456",
  panelText: "#F8FAFC",
  panelMuted: "#A1A7B8",
  pink: "#FF3385",
  pinkSoft: "rgba(255, 51, 133, 0.16)",
  blue: "#3B82F6",
} as const;

export interface SquooshTopToolbarProps {
  zoomLabel?: string;
  fileName?: string;
}

export const SquooshTopToolbar: React.FC<SquooshTopToolbarProps> = ({
  zoomLabel = "100%",
  fileName = DEMO_FILE.originalName,
}) => {
  return (
    <div
      style={{
        height: 54,
        padding: "0 18px",
        backgroundColor: "rgba(255, 255, 255, 0.94)",
        borderBottom: "1px solid #E5E7EB",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}
    >
      {/* Left: Back arrow + Squoosh brand mark */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 99,
            backgroundColor: "#F3F4F6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18l-6-6 6-6"
              stroke="#374151"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 7,
              background: `linear-gradient(135deg, ${SQUOOSH_UI.pink} 0%, ${TUTORIAL_COLORS.primary} 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: TUTORIAL_COLORS.white,
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            S
          </div>
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 18,
              fontWeight: 800,
              color: "#1F2937",
              letterSpacing: "-0.02em",
            }}
          >
            Squoosh
          </span>
        </div>

        <span
          style={{
            padding: "4px 10px",
            borderRadius: 8,
            backgroundColor: "#F3F4F6",
            fontFamily: TUTORIAL_FONTS.mono,
            fontSize: 13,
            fontWeight: 600,
            color: "#4B5563",
          }}
        >
          {fileName}
        </span>
      </div>

      {/* Right: Zoom pill */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "5px 12px",
          borderRadius: 99,
          backgroundColor: "#F3F4F6",
          border: "1px solid #E5E7EB",
          fontFamily: TUTORIAL_FONTS.body,
          fontSize: 14,
          fontWeight: 600,
          color: "#374151",
        }}
      >
        <span>−</span>
        <span>{zoomLabel}</span>
        <span>+</span>
      </div>
    </div>
  );
};

export interface SquooshSplitViewportProps {
  /** Posición de la barra divisora de 0 a 1 (default 0.5) */
  splitRatio?: number;
  leftLabel?: string;
  rightLabel?: string;
  showLabels?: boolean;
  imageHeight?: number | string;
  imagePadding?: number;
  showHandleGlow?: boolean;
}

/**
 * Vista central de comparación antes / después con tablero sutil de Squoosh,
 * imagen nítida de ambos lados y barra divisora vertical con manejador circular.
 */
export const SquooshSplitViewport: React.FC<SquooshSplitViewportProps> = ({
  splitRatio = 0.5,
  leftLabel = `Original · ${DEMO_FILE.originalSizeLabel}`,
  rightLabel = `WebP · ${DEMO_FILE.optimizedSizeLabel}`,
  showLabels = true,
  imageHeight = "100%",
  imagePadding = 24,
  showHandleGlow = false,
}) => {
  const clamped = Math.max(0.08, Math.min(0.92, splitRatio));
  const percent = clamped * 100;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: imageHeight,
        overflow: "hidden",
        ...SQUOOSH_CHECKERBOARD_STYLE,
      }}
    >
      {/* Left side (Original) */}
      <div
        style={{
          position: "absolute",
          inset: imagePadding,
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 18px 44px rgba(17, 17, 17, 0.14)",
          backgroundColor: "#1B1248",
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
      </div>

      {/* Right side (WebP — clipped cleanly to demonstrate identical visual sharpness) */}
      <div
        style={{
          position: "absolute",
          inset: imagePadding,
          borderRadius: 16,
          overflow: "hidden",
          clipPath: `inset(0 0 0 ${percent}%)`,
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
      </div>

      {/* Top comparison labels */}
      {showLabels ? (
        <>
          <div
            style={{
              position: "absolute",
              left: imagePadding + 16,
              top: imagePadding + 16,
              padding: "8px 16px",
              borderRadius: 12,
              backgroundColor: "rgba(38, 40, 50, 0.9)",
              border: "1.5px solid rgba(255, 255, 255, 0.14)",
              color: TUTORIAL_COLORS.white,
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 18,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 10px 24px rgba(17, 17, 17, 0.22)",
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 99,
                backgroundColor: TUTORIAL_COLORS.scorePoor,
              }}
            />
            <span>{leftLabel}</span>
          </div>

          <div
            style={{
              position: "absolute",
              right: imagePadding + 16,
              top: imagePadding + 16,
              padding: "8px 16px",
              borderRadius: 12,
              backgroundColor: TUTORIAL_COLORS.primary,
              border: "1.5px solid rgba(255, 255, 255, 0.22)",
              color: TUTORIAL_COLORS.white,
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 18,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 10px 24px rgba(124, 58, 237, 0.34)",
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 99,
                backgroundColor: TUTORIAL_COLORS.scoreGood,
              }}
            />
            <span>{rightLabel}</span>
          </div>
        </>
      ) : null}

      {/* Vertical Split Divider Line + Circular Squoosh Handle */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${percent}%`,
          width: 4,
          marginLeft: -2,
          backgroundColor: TUTORIAL_COLORS.white,
          boxShadow: "0 0 14px rgba(17, 17, 17, 0.35)",
          zIndex: 12,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 54,
            height: 54,
            borderRadius: 999,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `3.5px solid ${TUTORIAL_COLORS.primary}`,
            boxShadow: showHandleGlow
              ? "0 0 0 10px rgba(124, 58, 237, 0.18), 0 12px 28px rgba(17, 17, 17, 0.28)"
              : "0 10px 26px rgba(17, 17, 17, 0.28)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 7L4 12L9 17"
              stroke={TUTORIAL_COLORS.primary}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 7L20 12L15 17"
              stroke={TUTORIAL_COLORS.primary}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export interface SquooshCompressPanelProps {
  format?: SquooshFormat;
  dropdownOpen?: boolean;
  hoveredFormat?: SquooshFormat;
  quality?: number;
  sizeLabel?: string;
  deltaLabel?: string;
  downloaded?: boolean;
  downloadPressed?: boolean;
  compact?: boolean;
  style?: React.CSSProperties;
}

/**
 * Panel flotante inferior derecho "Compress" fiel a Squoosh.app
 * (selector de formato, slider de calidad y botón circular de descarga).
 */
export const SquooshCompressPanel: React.FC<SquooshCompressPanelProps> = ({
  format = "WebP",
  dropdownOpen = false,
  hoveredFormat,
  quality = 75,
  sizeLabel = DEMO_FILE.optimizedSizeLabel,
  deltaLabel = DEMO_FILE.reductionLabel,
  downloaded = false,
  downloadPressed = false,
  compact = false,
  style,
}) => {
  const sliderPercent = Math.max(0, Math.min(100, quality));

  return (
    <div
      style={{
        width: compact ? 310 : 344,
        borderRadius: 18,
        backgroundColor: SQUOOSH_UI.panelBg,
        border: `1.5px solid ${SQUOOSH_UI.panelBorder}`,
        boxShadow: "0 22px 48px rgba(17, 17, 17, 0.34)",
        color: SQUOOSH_UI.panelText,
        padding: compact ? "16px 18px" : "18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: compact ? 12 : 15,
        position: "relative",
        ...style,
      }}
    >
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: compact ? 18 : 20,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: SQUOOSH_UI.panelText,
          }}
        >
          Compress
        </span>
        <span
          style={{
            padding: "4px 10px",
            borderRadius: 99,
            backgroundColor: "rgba(124, 58, 237, 0.25)",
            border: "1px solid rgba(167, 139, 250, 0.45)",
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 13,
            fontWeight: 700,
            color: "#DDD6FE",
          }}
        >
          Web ready
        </span>
      </div>

      {/* Format Dropdown */}
      <div style={{ position: "relative" }}>
        <div
          style={{
            height: 44,
            borderRadius: 10,
            backgroundColor: SQUOOSH_UI.panelSurface,
            border: dropdownOpen
              ? `2px solid ${TUTORIAL_COLORS.primaryLight}`
              : `1px solid ${SQUOOSH_UI.panelBorder}`,
            padding: "0 14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 17,
            fontWeight: 600,
            color: TUTORIAL_COLORS.white,
          }}
        >
          <span>{format}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            style={{
              transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="#D1D5DB"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Open dropdown menu */}
        {dropdownOpen ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 50,
              borderRadius: 12,
              backgroundColor: "#1E2028",
              border: `1.5px solid ${TUTORIAL_COLORS.primaryLight}`,
              boxShadow: "0 18px 36px rgba(0, 0, 0, 0.45)",
              padding: 6,
              zIndex: 40,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {SQUOOSH_FORMATS.map((item) => {
              const isSelected = item === format;
              const isHovered = item === hoveredFormat;
              return (
                <div
                  key={item}
                  style={{
                    padding: "9px 12px",
                    borderRadius: 8,
                    backgroundColor: isHovered
                      ? TUTORIAL_COLORS.primary
                      : isSelected
                      ? "rgba(124, 58, 237, 0.24)"
                      : "transparent",
                    color: TUTORIAL_COLORS.white,
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 16,
                    fontWeight: isHovered || isSelected ? 700 : 500,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span>{item}</span>
                  {item === "WebP" ? (
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        padding: "2px 8px",
                        borderRadius: 99,
                        backgroundColor: "rgba(255,255,255,0.18)",
                        color: TUTORIAL_COLORS.white,
                      }}
                    >
                      Ideal web
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Quality Slider */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 15,
            fontWeight: 600,
          }}
        >
          <span style={{ color: SQUOOSH_UI.panelMuted }}>Quality</span>
          <span
            style={{
              padding: "2px 10px",
              borderRadius: 8,
              backgroundColor: SQUOOSH_UI.panelSurface,
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 16,
              fontWeight: 800,
              color: TUTORIAL_COLORS.white,
            }}
          >
            {Math.round(quality)}
          </span>
        </div>

        {/* Slider track */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 22,
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              height: 6,
              borderRadius: 99,
              backgroundColor: "#44485A",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${sliderPercent}%`,
                height: "100%",
                backgroundColor: SQUOOSH_UI.pink,
                borderRadius: 99,
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: `${sliderPercent}%`,
              marginLeft: -10,
              width: 20,
              height: 20,
              borderRadius: 99,
              backgroundColor: TUTORIAL_COLORS.white,
              border: `3px solid ${SQUOOSH_UI.pink}`,
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.35)",
            }}
          />
        </div>
      </div>

      {/* Bottom output readout + circular download button */}
      <div
        style={{
          paddingTop: 10,
          borderTop: `1px solid ${SQUOOSH_UI.panelBorder}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 22,
                fontWeight: 800,
                color: TUTORIAL_COLORS.white,
              }}
            >
              {sizeLabel}
            </span>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 15,
                fontWeight: 700,
                color: TUTORIAL_COLORS.scoreGood,
              }}
            >
              {deltaLabel}
            </span>
          </div>
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.mono,
              fontSize: 12,
              color: SQUOOSH_UI.panelMuted,
            }}
          >
            {format === "WebP" ? DEMO_FILE.optimizedName : DEMO_FILE.originalName}
          </span>
        </div>

        {/* Circular Download button */}
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 999,
            backgroundColor: downloaded ? TUTORIAL_COLORS.scoreGood : TUTORIAL_COLORS.primary,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: downloaded
              ? "0 8px 20px rgba(12, 206, 107, 0.35)"
              : "0 8px 20px rgba(124, 58, 237, 0.4)",
            transform: downloadPressed ? "scale(0.9)" : "scale(1)",
          }}
        >
          {downloaded ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13l4 4L19 7"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
};
