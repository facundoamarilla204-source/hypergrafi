import React from "react";
import { Img, staticFile } from "remotion";
import { TUTORIAL_COLORS, TUTORIAL_FONTS } from "../../../shared";
import { DEMO_HERO_IMG, DEVICE_PRESETS, DevicePresetName } from "../data";

export const CHROME_DEVTOOLS_UI = {
  toolbarBg: "#F3F4F6",
  panelBg: "#FFFFFF",
  border: "#DADCE0",
  text: "#202124",
  muted: "#5F6368",
  activeBlue: "#1A73E8",
  activeBlueBg: "#E8F0FE",
  tagPurple: "#881280",
  attrOrange: "#994500",
  valBlue: "#1A1AA6",
  canvasBg: "#E8EAED",
} as const;

/**
 * Ícono auténtico de Chrome DevTools: "Toggle device toolbar" (celular + tablet)
 */
export const ToggleDeviceIcon: React.FC<{ active?: boolean; size?: number }> = ({
  active = false,
  size = 22,
}) => {
  const stroke = active ? CHROME_DEVTOOLS_UI.activeBlue : CHROME_DEVTOOLS_UI.muted;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Tablet atrás */}
      <rect
        x="3"
        y="4"
        width="12"
        height="16"
        rx="2"
        stroke={stroke}
        strokeWidth="2"
        fill={active ? "rgba(26, 115, 232, 0.12)" : "none"}
      />
      {/* Celular adelante */}
      <rect
        x="12"
        y="9"
        width="9"
        height="12"
        rx="1.8"
        fill={active ? CHROME_DEVTOOLS_UI.activeBlueBg : "#FFFFFF"}
        stroke={stroke}
        strokeWidth="2"
      />
      <line x1="15.5" y1="18.2" x2="17.5" y2="18.2" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

export interface DevToolsSidePanelProps {
  deviceToolbarActive?: boolean;
  width?: number | string;
  compact?: boolean;
}

/**
 * Panel lateral auténtico de Google Chrome DevTools (Elements, Console, DOM Tree, Styles)
 */
export const DevToolsSidePanel: React.FC<DevToolsSidePanelProps> = ({
  deviceToolbarActive = false,
  width = 330,
  compact = false,
}) => {
  return (
    <div
      style={{
        width,
        height: "100%",
        backgroundColor: CHROME_DEVTOOLS_UI.panelBg,
        borderLeft: `1.5px solid ${CHROME_DEVTOOLS_UI.border}`,
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        overflow: "hidden",
      }}
    >
      {/* DevTools Top Tabs Bar */}
      <div
        style={{
          height: 40,
          backgroundColor: CHROME_DEVTOOLS_UI.toolbarBg,
          borderBottom: `1px solid ${CHROME_DEVTOOLS_UI.border}`,
          padding: "0 10px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          flexShrink: 0,
        }}
      >
        {/* Inspect element icon */}
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 6,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="12" height="12" rx="2" stroke="#5F6368" strokeWidth="2" strokeDasharray="3 2" />
            <path d="M13 13l7 3-3 1-1 3-3-7z" fill="#5F6368" />
          </svg>
        </div>

        {/* Toggle Device Toolbar Icon */}
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 7,
            backgroundColor: deviceToolbarActive ? CHROME_DEVTOOLS_UI.activeBlueBg : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ToggleDeviceIcon active={deviceToolbarActive} size={20} />
        </div>

        <div style={{ width: 1, height: 18, backgroundColor: CHROME_DEVTOOLS_UI.border }} />

        {/* Tabs */}
        <div
          style={{
            height: "100%",
            display: "flex",
            alignItems: "center",
            padding: "0 8px",
            borderBottom: `2.5px solid ${CHROME_DEVTOOLS_UI.activeBlue}`,
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 13,
            fontWeight: 700,
            color: CHROME_DEVTOOLS_UI.activeBlue,
          }}
        >
          Elements
        </div>
        <span
          style={{
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 13,
            fontWeight: 500,
            color: CHROME_DEVTOOLS_UI.muted,
            padding: "0 4px",
          }}
        >
          Console
        </span>
        {!compact ? (
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 13,
              fontWeight: 500,
              color: CHROME_DEVTOOLS_UI.muted,
              padding: "0 4px",
            }}
          >
            Sources
          </span>
        ) : null}
      </div>

      {/* DOM Tree */}
      <div
        style={{
          padding: "12px 14px",
          fontFamily: TUTORIAL_FONTS.mono,
          fontSize: 12.5,
          lineHeight: 1.7,
          color: CHROME_DEVTOOLS_UI.text,
          borderBottom: `1px solid ${CHROME_DEVTOOLS_UI.border}`,
          flex: 1,
        }}
      >
        <div style={{ color: CHROME_DEVTOOLS_UI.muted }}>&lt;!DOCTYPE html&gt;</div>
        <div>
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&lt;html</span>{" "}
          <span style={{ color: CHROME_DEVTOOLS_UI.attrOrange }}>lang</span>=
          <span style={{ color: CHROME_DEVTOOLS_UI.valBlue }}>&quot;es&quot;</span>
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&gt;</span>
        </div>
        <div style={{ paddingLeft: 12 }}>
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&lt;head&gt;</span>…
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&lt;/head&gt;</span>
        </div>
        <div style={{ paddingLeft: 12 }}>
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&lt;body&gt;</span>
        </div>
        <div
          style={{
            paddingLeft: 22,
            backgroundColor: CHROME_DEVTOOLS_UI.activeBlueBg,
            borderRadius: 4,
            margin: "2px -6px",
            paddingRight: 6,
          }}
        >
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&lt;section</span>{" "}
          <span style={{ color: CHROME_DEVTOOLS_UI.attrOrange }}>class</span>=
          <span style={{ color: CHROME_DEVTOOLS_UI.valBlue }}>&quot;hero&quot;</span>
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&gt;</span>
        </div>
        <div style={{ paddingLeft: 32 }}>
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&lt;h1&gt;</span>
          Tu web
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&lt;/h1&gt;</span>
        </div>
        <div style={{ paddingLeft: 32 }}>
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&lt;button</span>{" "}
          <span style={{ color: CHROME_DEVTOOLS_UI.attrOrange }}>class</span>=
          <span style={{ color: CHROME_DEVTOOLS_UI.valBlue }}>&quot;cta&quot;</span>
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&gt;</span>
        </div>
        <div style={{ paddingLeft: 22 }}>
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&lt;/section&gt;</span>
        </div>
        <div style={{ paddingLeft: 12 }}>
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&lt;/body&gt;</span>
        </div>
        <div>
          <span style={{ color: CHROME_DEVTOOLS_UI.tagPurple }}>&lt;/html&gt;</span>
        </div>
      </div>

      {/* Styles pane preview */}
      <div style={{ padding: "10px 14px", backgroundColor: "#FAFAFB", flexShrink: 0 }}>
        <div
          style={{
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 12,
            fontWeight: 700,
            color: CHROME_DEVTOOLS_UI.activeBlue,
            marginBottom: 6,
          }}
        >
          Styles · @media (max-width: 768px)
        </div>
        <div
          style={{
            fontFamily: TUTORIAL_FONTS.mono,
            fontSize: 12,
            lineHeight: 1.55,
            color: CHROME_DEVTOOLS_UI.muted,
          }}
        >
          <div>.hero &#123;</div>
          <div style={{ paddingLeft: 12 }}>
            <span style={{ color: CHROME_DEVTOOLS_UI.attrOrange }}>max-width</span>: 100%;
          </div>
          <div style={{ paddingLeft: 12 }}>
            <span style={{ color: CHROME_DEVTOOLS_UI.attrOrange }}>overflow-x</span>: hidden;
          </div>
          <div>&#125;</div>
        </div>
      </div>
    </div>
  );
};

export interface DeviceToolbarBarProps {
  deviceName?: DevicePresetName;
  widthPx?: number;
  heightPx?: number;
  zoomLabel?: string;
  dropdownOpen?: boolean;
  hoveredDevice?: DevicePresetName;
}

/**
 * Barra superior auténtica del Modo Dispositivo de Chrome DevTools
 * (Selector de modelo, dimensiones en px, zoom y rotación).
 */
export const DeviceToolbarBar: React.FC<DeviceToolbarBarProps> = ({
  deviceName = "iPhone 14 Pro",
  widthPx = 390,
  heightPx = 844,
  zoomLabel = "100%",
  dropdownOpen = false,
  hoveredDevice,
}) => {
  return (
    <div
      style={{
        height: 46,
        backgroundColor: "#F8F9FA",
        borderBottom: `1px solid ${CHROME_DEVTOOLS_UI.border}`,
        padding: "0 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        position: "relative",
        zIndex: 30,
        flexShrink: 0,
      }}
    >
      {/* Device Selector Dropdown */}
      <div style={{ position: "relative" }}>
        <div
          style={{
            height: 30,
            padding: "0 12px",
            borderRadius: 6,
            backgroundColor: dropdownOpen ? CHROME_DEVTOOLS_UI.activeBlueBg : "#FFFFFF",
            border: dropdownOpen
              ? `1.5px solid ${CHROME_DEVTOOLS_UI.activeBlue}`
              : `1px solid ${CHROME_DEVTOOLS_UI.border}`,
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 14,
            fontWeight: 600,
            color: CHROME_DEVTOOLS_UI.text,
          }}
        >
          <span>{deviceName}</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="#5F6368" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {dropdownOpen ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 34,
              width: 196,
              borderRadius: 10,
              backgroundColor: "#FFFFFF",
              border: `1.5px solid ${TUTORIAL_COLORS.primaryLight}`,
              boxShadow: "0 16px 36px rgba(17, 17, 17, 0.16)",
              padding: 5,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              zIndex: 50,
            }}
          >
            {DEVICE_PRESETS.map((preset) => {
              const isSelected = preset.name === deviceName;
              const isHovered = preset.name === hoveredDevice;
              return (
                <div
                  key={preset.name}
                  style={{
                    padding: "7px 10px",
                    borderRadius: 7,
                    backgroundColor: isHovered
                      ? TUTORIAL_COLORS.primary
                      : isSelected
                      ? TUTORIAL_COLORS.lavender
                      : "transparent",
                    color: isHovered ? "#FFFFFF" : TUTORIAL_COLORS.text,
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 14,
                    fontWeight: isHovered || isSelected ? 700 : 500,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>{preset.name}</span>
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.mono,
                      fontSize: 11,
                      opacity: isHovered ? 0.9 : 0.6,
                    }}
                  >
                    {preset.width}px
                  </span>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Dimensions pill: 390 × 844 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontFamily: TUTORIAL_FONTS.mono,
          fontSize: 14,
          fontWeight: 700,
          color: CHROME_DEVTOOLS_UI.text,
        }}
      >
        <span
          style={{
            padding: "3px 8px",
            borderRadius: 5,
            backgroundColor: "#FFFFFF",
            border: `1px solid ${CHROME_DEVTOOLS_UI.border}`,
          }}
        >
          {Math.round(widthPx)}
        </span>
        <span style={{ color: CHROME_DEVTOOLS_UI.muted }}>×</span>
        <span
          style={{
            padding: "3px 8px",
            borderRadius: 5,
            backgroundColor: "#FFFFFF",
            border: `1px solid ${CHROME_DEVTOOLS_UI.border}`,
          }}
        >
          {Math.round(heightPx)}
        </span>
      </div>

      {/* Zoom pill */}
      <span
        style={{
          padding: "3px 10px",
          borderRadius: 5,
          backgroundColor: "#FFFFFF",
          border: `1px solid ${CHROME_DEVTOOLS_UI.border}`,
          fontFamily: TUTORIAL_FONTS.body,
          fontSize: 13,
          fontWeight: 600,
          color: CHROME_DEVTOOLS_UI.muted,
        }}
      >
        {zoomLabel}
      </span>
    </div>
  );
};

export interface MockWebPageContentProps {
  mode: "desktop" | "mobile-good" | "mobile-broken";
  compact?: boolean;
}

/**
 * Contenido web realista de Playcomun que se adapta limpiamente en desktop / mobile-good
 * o muestra un diseño roto (texto cortado + botón desbordado + scroll horizontal) en mobile-broken.
 */
export const MockWebPageContent: React.FC<MockWebPageContentProps> = ({
  mode,
  compact = false,
}) => {
  if (mode === "mobile-broken") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: TUTORIAL_COLORS.white,
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Cramped navbar overflowing */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap" }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, backgroundColor: TUTORIAL_COLORS.primary, flexShrink: 0 }} />
          <span style={{ fontFamily: TUTORIAL_FONTS.display, fontSize: 15, fontWeight: 800, color: TUTORIAL_COLORS.text }}>
            Playcomun
          </span>
          <span style={{ fontFamily: TUTORIAL_FONTS.body, fontSize: 12, color: TUTORIAL_COLORS.textMuted }}>
            Herramientas
          </span>
          <span style={{ fontFamily: TUTORIAL_FONTS.body, fontSize: 12, color: TUTORIAL_COLORS.textMuted }}>
            Servicios
          </span>
          <span style={{ fontFamily: TUTORIAL_FONTS.body, fontSize: 12, color: TUTORIAL_COLORS.textMuted }}>
            Contacto
          </span>
        </div>

        {/* Hero text clipped off right edge */}
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            backgroundColor: "#2E1065",
            color: TUTORIAL_COLORS.white,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 22,
              fontWeight: 800,
              whiteSpace: "nowrap",
              letterSpacing: "-0.02em",
            }}
          >
            Herramientas y calculadoras para tu negocio
          </div>
          <div
            style={{
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 11,
              color: "#DDD6FE",
              whiteSpace: "nowrap",
            }}
          >
            Calculá precios de venta, costos, IVA y presupuestos online
          </div>
          {/* Oversized overflowing button */}
          <div
            style={{
              width: 310,
              padding: "10px 16px",
              borderRadius: 10,
              backgroundColor: TUTORIAL_COLORS.scorePoor,
              color: TUTORIAL_COLORS.white,
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 14,
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
          >
            Empezar ahora gratis →
          </div>
        </div>

        {/* Tiny illegible cards */}
        <div style={{ display: "flex", gap: 8, width: 340 }}>
          <div style={{ flex: 1, height: 64, borderRadius: 10, backgroundColor: "#F4F2FB", padding: 8 }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: TUTORIAL_COLORS.text }}>Precios y márgenes</div>
          </div>
          <div style={{ flex: 1, height: 64, borderRadius: 10, backgroundColor: "#F4F2FB", padding: 8 }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: TUTORIAL_COLORS.text }}>Presupuestos PDF</div>
          </div>
        </div>

        {/* Annoying horizontal scrollbar indicator */}
        <div
          style={{
            marginTop: "auto",
            height: 10,
            borderRadius: 99,
            backgroundColor: "#F1F5F9",
            padding: 2,
          }}
        >
          <div
            style={{
              width: "58%",
              height: "100%",
              borderRadius: 99,
              backgroundColor: TUTORIAL_COLORS.scorePoor,
            }}
          />
        </div>
      </div>
    );
  }

  if (mode === "mobile-good") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: TUTORIAL_COLORS.white,
          padding: compact ? 14 : 18,
          display: "flex",
          flexDirection: "column",
          gap: compact ? 10 : 14,
          overflow: "hidden",
        }}
      >
        {/* Clean mobile navbar with hamburger */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Img
              src={staticFile("logos/favicon.png")}
              style={{ width: 22, height: 22, objectFit: "contain" }}
            />
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 16,
                fontWeight: 800,
                color: TUTORIAL_COLORS.text,
              }}
            >
              Playcomun
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span style={{ width: 18, height: 2, backgroundColor: TUTORIAL_COLORS.text, borderRadius: 2 }} />
            <span style={{ width: 18, height: 2, backgroundColor: TUTORIAL_COLORS.text, borderRadius: 2 }} />
            <span style={{ width: 18, height: 2, backgroundColor: TUTORIAL_COLORS.text, borderRadius: 2 }} />
          </div>
        </div>

        {/* Clean stacked hero */}
        <div
          style={{
            padding: compact ? 14 : 18,
            borderRadius: 14,
            background: "linear-gradient(135deg, #2E1065 0%, #5B21B6 100%)",
            color: TUTORIAL_COLORS.white,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div
            style={{
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: compact ? 18 : 21,
              fontWeight: 800,
              lineHeight: 1.18,
            }}
          >
            Herramientas para tu negocio
          </div>
          <div
            style={{
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: compact ? 12.5 : 14,
              lineHeight: 1.38,
              color: "#EDE9FE",
            }}
          >
            Calculá precios, costos y presupuestos directo desde el celular.
          </div>
          <div
            style={{
              width: "100%",
              padding: "11px 14px",
              borderRadius: 10,
              backgroundColor: TUTORIAL_COLORS.primary,
              border: "1.5px solid rgba(255,255,255,0.22)",
              textAlign: "center",
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 14,
              fontWeight: 800,
              color: TUTORIAL_COLORS.white,
            }}
          >
            Explorar herramientas
          </div>
        </div>

        {/* Clean stacked feature cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {["Calculadora de precios", "Generador de presupuestos"].map((item) => (
            <div
              key={item}
              style={{
                padding: "10px 12px",
                borderRadius: 10,
                backgroundColor: TUTORIAL_COLORS.lavender,
                border: `1px solid ${TUTORIAL_COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: TUTORIAL_COLORS.text,
                }}
              >
                {item}
              </span>
              <span style={{ color: TUTORIAL_COLORS.primary, fontWeight: 800 }}>→</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Desktop clean view using Playcomun's hero-landing.png
  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: "#2E1065", position: "relative" }}>
      <Img
        src={staticFile(DEMO_HERO_IMG)}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>
  );
};
