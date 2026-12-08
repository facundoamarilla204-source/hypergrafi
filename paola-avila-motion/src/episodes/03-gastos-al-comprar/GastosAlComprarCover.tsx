import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BRAND_ASSETS, BRAND_COLORS, FONT_BODY } from "../../theme/brand";
import { IsometricModernHouse3D } from "./illustrations/Isometric3DObjects";
import { ISO_PALETTE } from "./illustrations/palette3d";

/**
 * Portada 9:16 (1080×1920) para Instagram Reels / TikTok — Video 03
 * "¿Qué gastos adicionales tenés al comprar una propiedad?"
 */
export const GastosAlComprarCover: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND_COLORS.ivory,
        padding: "160px 80px 210px 80px",
        justifyContent: "space-between",
      }}
    >
      {/* Marca de agua isotipo 5% */}
      <Img
        src={staticFile(BRAND_ASSETS.isotipo)}
        style={{
          position: "absolute",
          right: -140,
          bottom: 240,
          width: 760,
          height: "auto",
          opacity: 0.05,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />

      {/* Header con logo horizontal + categoría */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `1.5px solid ${BRAND_COLORS.hairline}`,
          paddingBottom: 24,
        }}
      >
        <div
          style={{
            width: 340,
            height: 76,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Img
            src={staticFile(BRAND_ASSETS.logoHorizontal)}
            style={{
              width: 360,
              height: 360,
              objectFit: "contain",
              marginLeft: -26,
              mixBlendMode: "multiply",
            }}
          />
        </div>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: BRAND_COLORS.graphite,
            backgroundColor: BRAND_COLORS.white,
            border: `1.5px solid ${BRAND_COLORS.hairline}`,
            padding: "10px 22px",
            borderRadius: 999,
          }}
        >
          <span style={{ color: BRAND_COLORS.red }}>•</span> COMPRA SEGURA
        </span>
      </div>

      {/* Titular editorial */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              width: 36,
              height: 4,
              borderRadius: 2,
              backgroundColor: BRAND_COLORS.red,
            }}
          />
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: BRAND_COLORS.red,
            }}
          >
            EDUCACIÓN INMOBILIARIA · VIDEO 03
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.025em",
            color: BRAND_COLORS.graphite,
          }}
        >
          ¿Qué gastos tenés al{" "}
          <span style={{ color: BRAND_COLORS.red }}>comprar</span> una
          propiedad?
        </div>
      </div>

      {/* Tarjeta central con casa 3D isométrica y 3 ejes clave */}
      <div
        style={{
          borderRadius: 32,
          backgroundColor: BRAND_COLORS.white,
          border: `2px solid ${BRAND_COLORS.hairline}`,
          boxShadow: ISO_PALETTE.shadowCard,
          padding: "28px 34px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <IsometricModernHouse3D
          width={620}
          height={440}
          instantBuild
          showPriceTag
          priceTagStartFrame={0}
        />

        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            borderTop: `1.5px solid ${BRAND_COLORS.hairline}`,
            paddingTop: 22,
          }}
        >
          {[
            "01 · Escrituración",
            "02 · Honorarios",
            "03 · Costo total",
          ].map((item) => (
            <span
              key={item}
              style={{
                fontFamily: FONT_BODY,
                fontSize: 23,
                fontWeight: 800,
                color: BRAND_COLORS.graphite,
              }}
            >
              <span style={{ color: BRAND_COLORS.red }}>{item.slice(0, 2)}</span>
              {item.slice(2)}
            </span>
          ))}
        </div>
      </div>

      {/* Pie institucional */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1.5px solid ${BRAND_COLORS.hairline}`,
          paddingTop: 24,
        }}
      >
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: BRAND_COLORS.graphiteMuted,
          }}
        >
          PAOLA AVILA PROPIEDADES
        </span>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 24,
            fontWeight: 800,
            color: BRAND_COLORS.graphite,
          }}
        >
          GUÍA EN 54 SEG →
        </span>
      </div>
    </AbsoluteFill>
  );
};
