import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { TUTORIAL_COLORS, TUTORIAL_FONTS } from "../../shared";

/**
 * Portada estática 4:5 (1080 × 1350 px) — Playcomun Video 04
 * Sin etiquetas de categoría ("TUTORIAL" / "TOOL"). Solo Playcomun.
 */
export const CoverVideo04: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${TUTORIAL_COLORS.white} 0%, ${TUTORIAL_COLORS.lavender} 100%)`,
        padding: "76px 72px 84px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Top: Discreet Playcomun Brand Mark (no category pills) */}
      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <Img
          src={staticFile("logos/logo.png")}
          style={{ width: 248, height: "auto", objectFit: "contain" }}
        />
      </div>

      {/* Main Protagonist Title */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
          maxWidth: 920,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: "-0.035em",
            color: TUTORIAL_COLORS.text,
          }}
        >
          TU LINK DIRECTO DE{" "}
          <span
            style={{
              color: TUTORIAL_COLORS.primary,
              fontStyle: "italic",
            }}
          >
            WHATSAPP
          </span>
        </h1>
        <p
          style={{
            margin: 0,
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 32,
            fontWeight: 500,
            lineHeight: 1.35,
            color: TUTORIAL_COLORS.textMuted,
            maxWidth: 760,
          }}
        >
          Con mensaje personalizado · Gratis y en 10 segundos.
        </p>
      </div>

      {/* Visual Focus: Minimalist URL Bar (`wa.me/549...`) + Curved Dashed Connector + Clean Chat Button */}
      <div
        style={{
          width: "100%",
          maxWidth: 860,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Minimalist Browser URL Bar */}
        <div
          style={{
            width: "100%",
            padding: "28px 34px",
            borderRadius: 30,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2.5px solid ${TUTORIAL_COLORS.border}`,
            boxShadow: "0 28px 72px rgba(124, 58, 237, 0.14)",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ width: 13, height: 13, borderRadius: 99, backgroundColor: "#E4E4E7" }} />
            <span style={{ width: 13, height: 13, borderRadius: 99, backgroundColor: "#E4E4E7" }} />
            <span style={{ width: 13, height: 13, borderRadius: 99, backgroundColor: "#E4E4E7" }} />
          </div>

          <div
            style={{
              padding: "24px 28px",
              borderRadius: 20,
              backgroundColor: TUTORIAL_COLORS.lavender,
              border: `2px solid ${TUTORIAL_COLORS.primaryLight}`,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            {/* Linear Lock Icon */}
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <rect
                x="5"
                y="11"
                width="14"
                height="10"
                rx="2.5"
                stroke={TUTORIAL_COLORS.primary}
                strokeWidth="2.3"
              />
              <path
                d="M8 11V7a4 4 0 118 0v4"
                stroke={TUTORIAL_COLORS.primary}
                strokeWidth="2.3"
              />
            </svg>

            <div
              style={{
                fontFamily: TUTORIAL_FONTS.mono,
                fontSize: 44,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <span style={{ color: TUTORIAL_COLORS.primary }}>wa.me/</span>
              <span style={{ color: TUTORIAL_COLORS.text }}>549...</span>
              <span
                style={{
                  marginLeft: 10,
                  padding: "4px 12px",
                  borderRadius: 10,
                  backgroundColor: TUTORIAL_COLORS.white,
                  border: `1.5px solid ${TUTORIAL_COLORS.primaryLight}`,
                  color: TUTORIAL_COLORS.primary,
                  fontSize: 32,
                }}
              >
                ?text=Hola
              </span>
            </div>
          </div>
        </div>

        {/* Static Curved Dashed Connector */}
        <svg width="220" height="82" viewBox="0 0 220 82" fill="none" style={{ overflow: "visible" }}>
          <path
            d="M 110 6 C 110 42, 160 40, 110 76"
            stroke={TUTORIAL_COLORS.primary}
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeDasharray="10 10"
          />
          <circle cx="110" cy="6" r="6" fill={TUTORIAL_COLORS.white} stroke={TUTORIAL_COLORS.primary} strokeWidth="3" />
          <circle cx="110" cy="76" r="6.5" fill={TUTORIAL_COLORS.primary} stroke={TUTORIAL_COLORS.white} strokeWidth="2.5" />
        </svg>

        {/* Clean Chat Button */}
        <div
          style={{
            padding: "26px 52px",
            borderRadius: 26,
            backgroundColor: TUTORIAL_COLORS.primary,
            color: TUTORIAL_COLORS.white,
            boxShadow: "0 24px 56px rgba(124, 58, 237, 0.34)",
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <svg width="38" height="38" viewBox="0 0 32 32" fill="none">
            <path
              d="M16 4C9.37 4 4 9.02 4 15.2C4 18.08 5.18 20.7 7.12 22.68L5.8 28L11.4 26.15C12.82 26.6 14.38 26.85 16 26.85C22.63 26.85 28 21.82 28 15.65C28 9.48 22.63 4 16 4Z"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M12.2 12.2C12.5 11.7 13.1 11.7 13.5 12.1L14.5 13.5C14.7 13.8 14.6 14.3 14.3 14.6L13.7 15.1C14.3 16.4 15.4 17.5 16.7 18.1L17.2 17.5C17.5 17.2 18 17.1 18.3 17.3L19.7 18.3C20.1 18.6 20.1 19.2 19.7 19.6C18.8 20.5 17.2 20.6 15.6 19.8C13.6 18.8 12.1 17.1 11.4 15.2C10.9 13.8 11.3 12.8 12.2 12.2Z"
              stroke="#FFFFFF"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 38,
              fontWeight: 800,
              letterSpacing: "-0.015em",
            }}
          >
            Abrir chat directo
          </span>
        </div>
      </div>

      {/* Subtle footer tagline */}
      <div
        style={{
          fontFamily: TUTORIAL_FONTS.body,
          fontSize: 22,
          fontWeight: 600,
          color: TUTORIAL_COLORS.textMuted,
          letterSpacing: "0.02em",
        }}
      >
        playcomun.com · Tecnología que podés aplicar.
      </div>
    </AbsoluteFill>
  );
};
