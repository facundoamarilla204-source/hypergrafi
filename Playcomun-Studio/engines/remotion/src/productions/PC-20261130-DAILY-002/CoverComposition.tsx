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
import { TriDevicePreviewCluster } from "./components/ProductMockups";

/**
 * Portada independiente 1080 × 1920 PNG para Instagram Reels:
 * Concepto principal: "¿QUÉ NECESITA TU NEGOCIO?"
 * Composicion de 3 dispositivos (Página web, Tienda online, Aplicación)
 * respetando identidad Light Mode blanco + violeta #7C3AED de Playcomun.
 */
export const CoverQueNecesitaTuNegocio: React.FC = () => {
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
          top: -160,
          right: -140,
          width: 820,
          height: 820,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(124,58,237,0.16) 0%, rgba(245,243,255,0.5) 48%, rgba(255,255,255,0) 72%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -140,
          left: -140,
          width: 760,
          height: 760,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(167,139,250,0.2) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.4 }}
      >
        <defs>
          <pattern id="cover-dots" width="42" height="42" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.6" fill={COLORS.border} />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#cover-dots)" />
      </svg>

      {/* Contenido principal dentro de zonas seguras */}
      <AbsoluteFill
        style={{
          paddingTop: SAFE_ZONES.top - 20,
          paddingBottom: SAFE_ZONES.bottom - 80,
          paddingLeft: 80,
          paddingRight: 80,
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
            style={{ height: 60, width: "auto" }}
          />
        </div>

        {/* Titulo Principal de Portada */}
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
              fontSize: 108,
              fontWeight: 800,
              lineHeight: 1.03,
              letterSpacing: "-0.025em",
              color: COLORS.text,
            }}
          >
            ¿QUÉ NECESITA
            <br />
            <span style={{ color: COLORS.primary }}>TU NEGOCIO?</span>
          </h1>

          {/* Pildoras de soluciones */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            {["Página Web", "Tienda Online", "Aplicación", "Sistema"].map((item) => (
              <span
                key={item}
                style={{
                  padding: "12px 24px",
                  borderRadius: 999,
                  backgroundColor: COLORS.surface,
                  border: `1.5px solid ${COLORS.border}`,
                  fontFamily: FONT_BODY,
                  fontSize: 28,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Composicion de 3 dispositivos reales */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
          <TriDevicePreviewCluster animated={false} scale={1.0} />
        </div>

        {/* Pie discreto */}
        <div
          style={{
            padding: "14px 32px",
            borderRadius: 999,
            backgroundColor: COLORS.text,
            color: "#FFFFFF",
            fontFamily: FONT_DISPLAY,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.02em",
          }}
        >
          Soluciones digitales para hacer crecer tu negocio
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
