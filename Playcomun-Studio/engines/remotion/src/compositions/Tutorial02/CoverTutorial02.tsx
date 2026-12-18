import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { BrowserFrame, REELS_SAFE_ZONES, TUTORIAL_COLORS, TUTORIAL_FONTS } from "../../shared";
import { DEMO_FILE, SQUOOSH_URL } from "./data";
import { SquooshSplitViewport, SquooshTopToolbar } from "./components/SquooshUI";

/**
 * Portada 9:16 para Instagram Reels (1080 × 1920) — Playcomun Tutorials Video 02 (Squoosh)
 */
export const CoverTutorial02: React.FC = () => {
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
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 1.03,
            letterSpacing: "-0.03em",
            color: TUTORIAL_COLORS.text,
          }}
        >
          ACHICÁ{" "}
          <span style={{ color: TUTORIAL_COLORS.primary }}>TUS FOTOS</span>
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
          Sin perder calidad y gratis desde el navegador con Squoosh.app.
        </p>
      </div>

      {/* Squoosh Split-Slider Visual Card + 3.2 MB -> 140 KB Comparison */}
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
          url={SQUOOSH_URL}
          variant="desktop"
          width="100%"
          height={780}
          animateEnter={false}
          style={{
            boxShadow: "0 32px 84px rgba(124, 58, 237, 0.16)",
            border: `2.5px solid ${TUTORIAL_COLORS.border}`,
          }}
        >
          <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
            <SquooshTopToolbar zoomLabel="100%" fileName={DEMO_FILE.optimizedName} />

            {/* Split-screen comparison viewport */}
            <div style={{ flex: 1, position: "relative" }}>
              <SquooshSplitViewport
                splitRatio={0.5}
                leftLabel={`Original · ${DEMO_FILE.originalSizeLabel}`}
                rightLabel={`WebP · ${DEMO_FILE.optimizedSizeLabel}`}
                showLabels
                imagePadding={20}
                showHandleGlow
              />
            </div>

            {/* Bottom Metric Comparison Strip: 3.2 MB -> 140 KB (-96%) */}
            <div
              style={{
                padding: "24px 28px",
                backgroundColor: TUTORIAL_COLORS.white,
                borderTop: `1.5px solid ${TUTORIAL_COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                {/* Original Size */}
                <div
                  style={{
                    padding: "12px 20px",
                    borderRadius: 16,
                    backgroundColor: TUTORIAL_COLORS.scorePoorBg,
                    border: `1.5px solid ${TUTORIAL_COLORS.scorePoor}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.body,
                      fontSize: 15,
                      fontWeight: 700,
                      color: "#C83228",
                      letterSpacing: "0.04em",
                    }}
                  >
                    ANTES · JPG
                  </span>
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.display,
                      fontSize: 36,
                      fontWeight: 800,
                      color: TUTORIAL_COLORS.scorePoor,
                      lineHeight: 1.05,
                    }}
                  >
                    {DEMO_FILE.originalSizeLabel}
                  </span>
                </div>

                {/* Arrow */}
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14m0 0l-5-5m5 5l-5 5"
                    stroke={TUTORIAL_COLORS.primary}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Optimized Size */}
                <div
                  style={{
                    padding: "12px 20px",
                    borderRadius: 16,
                    backgroundColor: TUTORIAL_COLORS.scoreGoodBg,
                    border: `1.5px solid ${TUTORIAL_COLORS.scoreGood}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.body,
                      fontSize: 15,
                      fontWeight: 700,
                      color: "#067A40",
                      letterSpacing: "0.04em",
                    }}
                  >
                    DESPUÉS · WEBP
                  </span>
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.display,
                      fontSize: 36,
                      fontWeight: 800,
                      color: "#067A40",
                      lineHeight: 1.05,
                    }}
                  >
                    {DEMO_FILE.optimizedSizeLabel}
                  </span>
                </div>
              </div>

              {/* Reduction Badge */}
              <div
                style={{
                  padding: "16px 26px",
                  borderRadius: 20,
                  backgroundColor: TUTORIAL_COLORS.primary,
                  color: TUTORIAL_COLORS.white,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  boxShadow: "0 14px 32px rgba(124, 58, 237, 0.28)",
                }}
              >
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 38,
                    fontWeight: 800,
                    lineHeight: 1,
                  }}
                >
                  {DEMO_FILE.reductionLabel}
                </span>
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#EDE9FE",
                    marginTop: 4,
                    letterSpacing: "0.04em",
                  }}
                >
                  DE PESO
                </span>
              </div>
            </div>
          </div>
        </BrowserFrame>
      </div>

      {/* Bottom Floating Summary Pill inside Reels Safe Zone */}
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
            WebP · Calidad 75%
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
