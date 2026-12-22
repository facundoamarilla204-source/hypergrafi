import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { FONT_BODY, FONT_DISPLAY } from "../../design-system/tokens";
import {
  DARK_PALETTE,
  DarkPlaycomunBackdrop,
  PhoneGlowFrame,
} from "./components/ReelPrimitives";

/**
 * Portada independiente 4:5 (1080 x 1350 px) para exportar en PNG.
 * Sin etiquetas tipo "TUTORIAL" / "TOOL", sin emojis y sin marcas de terceros.
 */
export const CoverReelGimnasios: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: DARK_PALETTE.bgPure }}>
      <DarkPlaycomunBackdrop glowY="62%" glowOpacity={0.46} />

      <AbsoluteFill
        style={{
          padding: "76px 80px 68px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Header oficial Playcomun */}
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
              filter: "brightness(0) invert(1)",
            }}
          />
          <span
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 600,
              fontSize: 22,
              letterSpacing: "0.06em",
              color: DARK_PALETTE.secondary,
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
              color: DARK_PALETTE.inkLight,
            }}
          >
            SISTEMA PROPIO PARA{" "}
            <span style={{ color: DARK_PALETTE.secondary }}>GIMNASIOS</span>
          </h1>
          <p
            style={{
              margin: 0,
              fontFamily: FONT_BODY,
              fontWeight: 500,
              fontSize: 31,
              lineHeight: 1.35,
              color: DARK_PALETTE.surfaceLight,
              opacity: 0.9,
              maxWidth: 820,
            }}
          >
            Cuotas, vencimientos automáticos y caja en vivo sin Excel ni caos.
          </p>
        </div>

        {/* Marco de celular limpio con estado ACTIVO */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <PhoneGlowFrame
            width={760}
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
                  backgroundColor: DARK_PALETTE.surfaceLight,
                  border: `2px solid ${DARK_PALETTE.primary}`,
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
                      color: "#4B5563",
                    }}
                  >
                    Lucas Fernández · Pase Libre
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 34,
                      color: DARK_PALETTE.inkDark,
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
                    backgroundColor: DARK_PALETTE.primary,
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 800,
                    fontSize: 22,
                    letterSpacing: "0.08em",
                    color: DARK_PALETTE.inkLight,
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
                    backgroundColor: DARK_PALETTE.surfaceElevated,
                    border: `1.5px solid ${DARK_PALETTE.borderDark}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_BODY,
                      fontWeight: 600,
                      fontSize: 19,
                      color: DARK_PALETTE.secondary,
                    }}
                  >
                    Caja del día
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 36,
                      color: DARK_PALETTE.inkLight,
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
                    backgroundColor: DARK_PALETTE.surfaceElevated,
                    border: `1.5px solid ${DARK_PALETTE.borderDark}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_BODY,
                      fontWeight: 600,
                      fontSize: 19,
                      color: DARK_PALETTE.secondary,
                    }}
                  >
                    Avisos automáticos
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: 36,
                      color: DARK_PALETTE.inkLight,
                      marginTop: 6,
                    }}
                  >
                    100% al día
                  </div>
                </div>
              </div>
            </div>
          </PhoneGlowFrame>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
