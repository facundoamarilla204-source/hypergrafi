import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { FONT_BODY, FONT_DISPLAY } from "../../design-system/tokens";
import {
  LIGHT_PALETTE,
  LightPlaycomunBackdrop,
  PhoneCardFrame,
} from "./components/LightPrimitives";

/**
 * Portada independiente 4:5 (1080 x 1350 px) en modo claro editorial Playcomun.
 * Sin etiquetas de categoría, sin emojis y sin marcas de terceros.
 */
export const CoverReelGimnasiosClaro: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_PALETTE.bg }}>
      <LightPlaycomunBackdrop />

      <AbsoluteFill
        style={{
          padding: "74px 82px 66px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Header oficial PlayComun en modo claro */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Img
            src={staticFile("logos/logo.png")}
            style={{
              height: 58,
              width: "auto",
              display: "block",
            }}
          />
          <span
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 600,
              fontSize: 22,
              letterSpacing: "0.04em",
              color: LIGHT_PALETTE.primary,
            }}
          >
            playcomun.com
          </span>
        </div>

        {/* Titular principal en Plus Jakarta Sans ExtraBold */}
        <div style={{ textAlign: "left", display: "flex", flexDirection: "column", gap: 18 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: FONT_DISPLAY,
              fontWeight: 800,
              fontSize: 74,
              lineHeight: 1.03,
              letterSpacing: "-0.035em",
              color: LIGHT_PALETTE.ink,
            }}
          >
            SISTEMA PROPIO PARA{" "}
            <span style={{ color: LIGHT_PALETTE.primary }}>GIMNASIOS</span>
          </h1>
          <p
            style={{
              margin: 0,
              fontFamily: FONT_BODY,
              fontWeight: 500,
              fontStyle: "italic",
              fontSize: 32,
              lineHeight: 1.32,
              color: LIGHT_PALETTE.primary,
              maxWidth: 820,
            }}
          >
            Cuotas, panel de estados, rutinas personalizadas y app de socios en un solo lugar.
          </p>
        </div>

        {/* PhoneCardFrame limpio con estado ACTIVO */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <PhoneCardFrame
            width={780}
            height={540}
            headerTitle="Control de socios"
            headerStatus="ACTIVO"
            staticMode
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  padding: "24px 28px",
                  borderRadius: 20,
                  backgroundColor: LIGHT_PALETTE.surface,
                  border: `2px solid ${LIGHT_PALETTE.primary}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_BODY,
                      fontWeight: 600,
                      fontSize: 20,
                      color: LIGHT_PALETTE.muted,
                    }}
                  >
                    Lucas Fernández · Pase Libre
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 34,
                      color: LIGHT_PALETTE.ink,
                      marginTop: 4,
                    }}
                  >
                    Cuota validada · $38.000
                  </div>
                </div>
                <span
                  style={{
                    padding: "10px 22px",
                    borderRadius: 999,
                    backgroundColor: LIGHT_PALETTE.primary,
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 800,
                    fontSize: 22,
                    letterSpacing: "0.08em",
                    color: "#FFFFFF",
                  }}
                >
                  ACTIVO
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    padding: "22px 24px",
                    borderRadius: 18,
                    backgroundColor: LIGHT_PALETTE.bg,
                    border: `1.5px solid ${LIGHT_PALETTE.border}`,
                    boxShadow: LIGHT_PALETTE.shadowCard,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_BODY,
                      fontWeight: 600,
                      fontSize: 19,
                      color: LIGHT_PALETTE.primary,
                    }}
                  >
                    Caja del día
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 36,
                      color: LIGHT_PALETTE.ink,
                      marginTop: 6,
                    }}
                  >
                    $412.000
                  </div>
                </div>

                <div
                  style={{
                    padding: "22px 24px",
                    borderRadius: 18,
                    backgroundColor: LIGHT_PALETTE.bg,
                    border: `1.5px solid ${LIGHT_PALETTE.border}`,
                    boxShadow: LIGHT_PALETTE.shadowCard,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_BODY,
                      fontWeight: 600,
                      fontSize: 19,
                      color: LIGHT_PALETTE.primary,
                    }}
                  >
                    Rutinas y app
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 36,
                      color: LIGHT_PALETTE.ink,
                      marginTop: 6,
                    }}
                  >
                    Al instante
                  </div>
                </div>
              </div>
            </div>
          </PhoneCardFrame>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
