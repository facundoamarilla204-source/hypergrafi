import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { SUBMARINOS_CONFIG } from "../script";

/**
 * Portada 1080×1920 para Reels / TikTok (sin subtítulos superpuestos).
 * El bloque de título queda centrado dentro de la zona segura de grilla 3:4 y 4:5 (top: 235, márgenes laterales 72px).
 */
export const CoverFrame: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1C36", overflow: "hidden" }}>
      {/* Escena 3D Crónicas Arg: submarino emergiendo en la costa de Mar del Plata */}
      <Img
        src={staticFile(SUBMARINOS_CONFIG.coverBgSrc)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Gradiente superior e inferior para contraste máximo del titular */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 28, 54, 0.92) 0%, rgba(11, 28, 54, 0.56) 35%, rgba(11, 28, 54, 0.08) 58%, rgba(11, 28, 54, 0.68) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Bloque de portada centrado en zona segura para Reels/TikTok */}
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 20,
          zIndex: 10,
        }}
      >
        <div
          style={{
            backgroundColor: "#38A1E8",
            color: "#FFF7E0",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 32,
            fontWeight: 900,
            padding: "10px 30px",
            borderRadius: 999,
            border: "5px solid #0B1C36",
            boxShadow: "0 8px 0 #0B1C36",
            letterSpacing: "0.06em",
          }}
        >
          MAR DEL PLATA · 1945
        </div>

        <div
          style={{
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 74,
            fontWeight: 900,
            lineHeight: 1.06,
            color: "#FFF7E0",
            WebkitTextStroke: "4px #0B1C36",
            paintOrder: "stroke fill",
            textShadow: "0 10px 0 #0B1C36, 0 20px 38px rgba(0,0,0,0.78)",
          }}
        >
          SUBMARINOS ALEMANES{" "}
          <span style={{ color: "#F2C230" }}>EN ARGENTINA</span>
        </div>

        <div
          style={{
            backgroundColor: "rgba(11, 28, 54, 0.88)",
            color: "#E2E8F0",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 800,
            padding: "10px 28px",
            borderRadius: 16,
            border: "3px solid rgba(242, 194, 48, 0.7)",
          }}
        >
          El misterio del U-530 y el U-977
        </div>
      </div>
    </AbsoluteFill>
  );
};
