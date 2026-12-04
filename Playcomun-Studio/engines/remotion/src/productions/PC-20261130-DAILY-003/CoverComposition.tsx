import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import {
  COLORS,
  FONT_BODY,
  FONT_DISPLAY,
  SAFE_ZONES,
  TOKENS,
  useLocalBrandFonts,
} from "../../design-system/tokens";
import { CoverLaptopShowcase } from "./components/WebsiteMockups";

/**
 * Portada independiente 1080 × 1920 PNG para Instagram Reels (PC-20261130-DAILY-003):
 * Titular: "TU WEB NO DEBERÍA SER SOLAMENTE BONITA"
 * Composicion editorial con notebook mostrando web profesional, elementos UI y acentos violetas.
 */
export const CoverTuWebNoDeberiaSerBonita: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        overflow: "hidden",
      }}
    >
      {/* Fondo lavanda + textura tecnologica sutil */}
      <div
        style={{
          position: "absolute",
          top: -150,
          right: -130,
          width: 820,
          height: 820,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(124,58,237,0.17) 0%, rgba(245,243,255,0.5) 48%, rgba(255,255,255,0) 72%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -150,
          left: -130,
          width: 780,
          height: 780,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(167,139,250,0.22) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.4 }}
      >
        <defs>
          <pattern id="cover-v3-dots" width="42" height="42" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.6" fill={COLORS.border} />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#cover-v3-dots)" />
      </svg>

      {/* Contenido principal dentro de zonas seguras */}
      <AbsoluteFill
        style={{
          paddingTop: SAFE_ZONES.top - 24,
          paddingBottom: SAFE_ZONES.bottom - 80,
          paddingLeft: 76,
          paddingRight: 76,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo oficial de Playcomun */}
        <div
          style={{
            padding: "16px 34px",
            borderRadius: 999,
            backgroundColor: COLORS.background,
            border: `2px solid ${COLORS.border}`,
            boxShadow: TOKENS.shadows.subtle,
          }}
        >
          <Img
            src={staticFile("logos/logo.png")}
            style={{ height: 58, width: "auto" }}
          />
        </div>

        {/* Titular principal editorial */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            textAlign: "center",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontFamily: FONT_DISPLAY,
              fontSize: 94,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              color: COLORS.text,
            }}
          >
            TU WEB NO
            <br />
            DEBERÍA SER
            <br />
            <span style={{ color: COLORS.primary }}>SOLAMENTE BONITA</span>
          </h1>

          {/* Pildoras de pilares */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            {["Comunicación", "Confianza", "UX", "Conversión"].map((item) => (
              <span
                key={item}
                style={{
                  padding: "11px 24px",
                  borderRadius: 999,
                  backgroundColor: COLORS.surface,
                  border: `1.5px solid ${COLORS.border}`,
                  fontFamily: FONT_BODY,
                  fontSize: 27,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Notebook profesional + elementos UI flotantes */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <CoverLaptopShowcase />
        </div>

        {/* Pie editorial */}
        <div
          style={{
            padding: "15px 34px",
            borderRadius: 999,
            backgroundColor: COLORS.text,
            color: "#FFFFFF",
            fontFamily: FONT_DISPLAY,
            fontSize: 27,
            fontWeight: 700,
            letterSpacing: "0.015em",
          }}
        >
          Diseño + Desarrollo web que genera resultados
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
