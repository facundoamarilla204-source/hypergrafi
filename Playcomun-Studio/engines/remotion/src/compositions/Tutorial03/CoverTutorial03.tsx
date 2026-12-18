import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { BrowserFrame, REELS_SAFE_ZONES, TUTORIAL_COLORS, TUTORIAL_FONTS } from "../../shared";
import { DEMO_URL } from "./data";
import {
  CHROME_DEVTOOLS_UI,
  DeviceToolbarBar,
  MockWebPageContent,
  ToggleDeviceIcon,
} from "./components/ChromeDevToolsUI";

/**
 * Portada 9:16 para Instagram Reels (1080 × 1920) — Playcomun Tutorials Video 03
 */
export const CoverTutorial03: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${TUTORIAL_COLORS.white} 0%, ${TUTORIAL_COLORS.lavender} 100%)`,
        paddingTop: REELS_SAFE_ZONES.top,
        paddingBottom: 220,
        paddingLeft: 66,
        paddingRight: 66,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 36,
      }}
    >
      {/* Top Bar: Official Playcomun Logo + TUTORIAL pill */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Img
          src={staticFile("logos/logo.png")}
          style={{ width: 260, height: "auto", objectFit: "contain" }}
        />
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "11px 26px",
            borderRadius: 999,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2px solid ${TUTORIAL_COLORS.border}`,
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: TUTORIAL_COLORS.primary,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 99,
              backgroundColor: TUTORIAL_COLORS.primary,
            }}
          />
          <span>TUTORIAL</span>
        </div>
      </div>

      {/* Main Title — centered in upper-middle safe area for Reels & profile grid */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
            color: TUTORIAL_COLORS.text,
          }}
        >
          ¿TU WEB SE VE BIEN{" "}
          <span style={{ color: TUTORIAL_COLORS.primary }}>EN CELULAR?</span>
        </h1>
        <p
          style={{
            margin: 0,
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 31,
            fontWeight: 500,
            lineHeight: 1.35,
            color: TUTORIAL_COLORS.textMuted,
            maxWidth: 820,
          }}
        >
          Comprobalo en 10 segundos con Chrome DevTools.
        </p>
      </div>

      {/* Visual Stage: Desktop Browser transitioning to Mobile View + F12 Keycap */}
      <div
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <BrowserFrame
          url={DEMO_URL}
          variant="desktop"
          width="100%"
          height={760}
          animateEnter={false}
          style={{
            boxShadow: "0 32px 84px rgba(124, 58, 237, 0.16)",
            border: `2.5px solid ${TUTORIAL_COLORS.border}`,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              backgroundColor: CHROME_DEVTOOLS_UI.canvasBg,
            }}
          >
            <DeviceToolbarBar
              deviceName="iPhone 14 Pro"
              widthPx={390}
              heightPx={844}
              zoomLabel="100%"
            />

            <div
              style={{
                flex: 1,
                padding: "28px 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 22,
              }}
            >
              {/* Left: Desktop preview */}
              <div
                style={{
                  width: 336,
                  height: 330,
                  borderRadius: 16,
                  overflow: "hidden",
                  border: `2px solid ${TUTORIAL_COLORS.border}`,
                  boxShadow: "0 14px 36px rgba(17, 17, 17, 0.12)",
                  opacity: 0.92,
                  flexShrink: 0,
                }}
              >
                <MockWebPageContent mode="desktop" />
              </div>

              {/* Center Transition Indicator: F12 + Device Icon */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 16,
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    padding: "14px 30px",
                    borderRadius: 18,
                    backgroundColor: TUTORIAL_COLORS.text,
                    color: TUTORIAL_COLORS.white,
                    border: "2px solid #2E2E36",
                    boxShadow: "0 7px 0 #09090B, 0 16px 30px rgba(17, 17, 17, 0.28)",
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 36,
                    fontWeight: 800,
                    letterSpacing: "0.02em",
                  }}
                >
                  F12
                </div>

                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 99,
                    backgroundColor: TUTORIAL_COLORS.primary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 10px 24px rgba(124, 58, 237, 0.34)",
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12h14m0 0l-5-5m5 5l-5 5"
                      stroke="#FFFFFF"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div
                  style={{
                    padding: "8px 14px",
                    borderRadius: 12,
                    backgroundColor: TUTORIAL_COLORS.white,
                    border: `2px solid ${TUTORIAL_COLORS.primary}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    boxShadow: "0 10px 24px rgba(124, 58, 237, 0.14)",
                  }}
                >
                  <ToggleDeviceIcon active size={22} />
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.body,
                      fontSize: 15,
                      fontWeight: 700,
                      color: TUTORIAL_COLORS.primary,
                    }}
                  >
                    Modo móvil
                  </span>
                </div>
              </div>

              {/* Right: Mobile View inside DevTools */}
              <div
                style={{
                  width: 306,
                  height: "100%",
                  borderRadius: 22,
                  overflow: "hidden",
                  border: `3px solid ${TUTORIAL_COLORS.primary}`,
                  boxShadow: "0 22px 48px rgba(124, 58, 237, 0.22)",
                  backgroundColor: TUTORIAL_COLORS.white,
                  flexShrink: 0,
                }}
              >
                <MockWebPageContent mode="mobile-good" compact />
              </div>
            </div>
          </div>
        </BrowserFrame>
      </div>

      {/* Bottom Floating Resolution Pill inside Reels Safe Zone */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div
          style={{
            padding: "16px 34px",
            borderRadius: 999,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2px solid ${TUTORIAL_COLORS.primary}`,
            boxShadow: "0 16px 38px rgba(124, 58, 237, 0.16)",
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.mono,
              fontSize: 24,
              fontWeight: 700,
              color: TUTORIAL_COLORS.primary,
            }}
          >
            390 × 844 px
          </span>
          <span style={{ width: 2, height: 22, backgroundColor: TUTORIAL_COLORS.border }} />
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 23,
              fontWeight: 700,
              color: TUTORIAL_COLORS.text,
            }}
          >
            Gratis · Sin instalar nada
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
