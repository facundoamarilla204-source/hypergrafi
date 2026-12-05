import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BRAND_ASSETS, BRAND_COLORS, FONT_BODY } from "../../theme/brand";

/**
 * Portada 9:16 (1080x1920) limpia y editorial para Instagram Reels — Episodio 02:
 * "¿Se puede vender una casa que está en sucesión?"
 *
 * Sistema visual coherente con el Reel (fondo marfil arquitectonico, jerarquia
 * tipografica asimetrica, ilustracion de linea fina y zona segura central 4:5
 * para la grilla de perfil de Instagram).
 */
export const VentaEnSucesionCover: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND_COLORS.ivory,
        overflow: "hidden",
      }}
    >
      {/* Luz ambiental sutil calida para profundidad sin ruido visual */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 82% 24%, rgba(255, 255, 255, 0.85) 0%, rgba(250, 247, 242, 0) 56%), radial-gradient(circle at 14% 82%, rgba(226, 35, 26, 0.045) 0%, rgba(250, 247, 242, 0) 48%)",
        }}
      />

      {/* Marca de agua institucional ultra sutil */}
      <Img
        src={staticFile(BRAND_ASSETS.isotipo)}
        style={{
          position: "absolute",
          right: -180,
          bottom: 180,
          width: 760,
          opacity: 0.04,
          pointerEvents: "none",
        }}
      />

      {/* Grilla arquitectonica minima y marcas de registro */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        fill="none"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {/* Eje vertical estructural izquierdo */}
        <line
          x1="56"
          y1="260"
          x2="56"
          y2="1660"
          stroke={BRAND_COLORS.hairline}
          strokeWidth="1.5"
          strokeDasharray="4 10"
        />
        {/* Marcas de registro en rojo institucional */}
        <path
          d="M46 310 H66 M56 300 V320"
          stroke={BRAND_COLORS.red}
          strokeWidth="2"
          opacity="0.55"
        />
        <path
          d="M46 1610 H66 M56 1600 V1620"
          stroke={BRAND_COLORS.red}
          strokeWidth="2"
          opacity="0.55"
        />
        {/* Linea superior fina decorativa */}
        <line
          x1="96"
          y1="140"
          x2="984"
          y2="140"
          stroke={BRAND_COLORS.hairline}
          strokeWidth="1"
        />
        {/* Linea inferior fina decorativa */}
        <line
          x1="96"
          y1="1780"
          x2="984"
          y2="1780"
          stroke={BRAND_COLORS.hairline}
          strokeWidth="1"
        />
      </svg>

      {/* Zona segura central 4:5 (y: 315 .. 1605) para lectura impecable en grilla y Reels */}
      <AbsoluteFill
        style={{
          paddingTop: 325,
          paddingBottom: 325,
          paddingLeft: 96,
          paddingRight: 96,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* 1. CABECERA LIMPIA: Logo oficial + etiqueta de categoria */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 26,
            borderBottom: `1.5px solid ${BRAND_COLORS.hairline}`,
          }}
        >
          <div
            style={{
              width: 340,
              height: 76,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
            }}
          >
            <Img
              src={staticFile(BRAND_ASSETS.logoHorizontal)}
              style={{
                width: 370,
                height: 370,
                objectFit: "contain",
                marginLeft: -28,
                marginTop: 8,
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: BRAND_COLORS.white,
              border: `1.5px solid ${BRAND_COLORS.hairline}`,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: BRAND_COLORS.red,
              }}
            />
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: BRAND_COLORS.graphite,
              }}
            >
              Sucesiones
            </span>
          </div>
        </div>

        {/* 2. BLOQUE EDITORIAL PRINCIPAL (alineado a la izquierda para conduccion visual natural) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 26,
            marginTop: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 36,
                height: 3.5,
                borderRadius: 2,
                backgroundColor: BRAND_COLORS.red,
              }}
            />
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: BRAND_COLORS.red,
              }}
            >
              Educación Inmobiliaria
            </span>
          </div>

          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 98,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: BRAND_COLORS.graphite,
            }}
          >
            ¿Se puede vender
            <br />
            una casa en
            <br />
            <span style={{ color: BRAND_COLORS.red }}>sucesión?</span>
          </div>
        </div>

        {/* 3. LAMINA ARQUITECTONICA MINIMALISTA (ilustracion de linea limpia, sin foto ruidosa) */}
        <div
          style={{
            width: "100%",
            backgroundColor: BRAND_COLORS.white,
            borderRadius: 28,
            border: `1.5px solid ${BRAND_COLORS.hairline}`,
            boxShadow: "0 24px 60px rgba(30, 30, 30, 0.05)",
            padding: "36px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 32,
          }}
        >
          {/* Ilustracion vectorial arquitectonica limpia */}
          <svg
            width="340"
            height="240"
            viewBox="0 0 340 240"
            fill="none"
            style={{ flexShrink: 0 }}
          >
            {/* Base / cota arquitectonica */}
            <line
              x1="16"
              y1="212"
              x2="324"
              y2="212"
              stroke={BRAND_COLORS.hairline}
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            {/* Cuerpo principal de la casa */}
            <path
              d="M58 118 V212 H242 V118"
              stroke={BRAND_COLORS.graphite}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Techo a dos aguas con acento rojo institucional */}
            <path
              d="M36 126 L150 34 L264 126"
              stroke={BRAND_COLORS.red}
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Chimenea sutil */}
            <path
              d="M214 68 V46 H238 V88"
              stroke={BRAND_COLORS.graphite}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Puerta principal */}
            <path
              d="M126 212 V146 C126 135 135 126 146 126 H154 C165 126 174 135 174 146 V212"
              stroke={BRAND_COLORS.graphite}
              strokeWidth="3.5"
            />
            <circle cx="163" cy="172" r="3" fill={BRAND_COLORS.red} />
            {/* Ventanas simetricas */}
            <rect
              x="76"
              y="138"
              width="32"
              height="36"
              rx="4"
              stroke={BRAND_COLORS.graphite}
              strokeWidth="3"
            />
            <line
              x1="92"
              y1="138"
              x2="92"
              y2="174"
              stroke={BRAND_COLORS.hairline}
              strokeWidth="2"
            />
            <rect
              x="192"
              y="138"
              width="32"
              height="36"
              rx="4"
              stroke={BRAND_COLORS.graphite}
              strokeWidth="3"
            />
            <line
              x1="208"
              y1="138"
              x2="208"
              y2="174"
              stroke={BRAND_COLORS.hairline}
              strokeWidth="2"
            />
            {/* Sello de habilitacion / check legal */}
            <circle
              cx="276"
              cy="170"
              r="34"
              fill={BRAND_COLORS.ivory}
              stroke={BRAND_COLORS.red}
              strokeWidth="3.5"
            />
            <path
              d="M261 170 L271 180 L292 159"
              stroke={BRAND_COLORS.red}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Claves rapidas en 3 pasos limpios */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            {[
              { num: "01", text: "Declaratoria de herederos" },
              { num: "02", text: "Venta por tracto abreviado" },
              { num: "03", text: "Revisión de documentación" },
            ].map((item, idx) => (
              <div
                key={item.num}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  paddingBottom: idx < 2 ? 18 : 0,
                  borderBottom:
                    idx < 2 ? `1px solid ${BRAND_COLORS.hairline}` : "none",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 22,
                    fontWeight: 800,
                    color: BRAND_COLORS.red,
                    minWidth: 34,
                  }}
                >
                  {item.num}
                </span>
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 26,
                    fontWeight: 700,
                    color: BRAND_COLORS.graphite,
                    lineHeight: 1.2,
                  }}
                >
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4. PIE EDITORIAL DISCRETO */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 18,
            borderTop: `1.5px solid ${BRAND_COLORS.hairline}`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: BRAND_COLORS.graphiteMuted,
            }}
          >
            Paola Ávila Propiedades
          </span>
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: BRAND_COLORS.graphite,
            }}
          >
            Guía en 35 seg →
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
