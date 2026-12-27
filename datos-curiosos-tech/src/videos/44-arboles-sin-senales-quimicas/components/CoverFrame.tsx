import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { ARBOLES_SENALES_CONFIG } from "../script";

/**
 * Portada 1080×1920 (sin subtítulos superpuestos) para Tech44Cover y corte inicial opcional de 2 frames.
 */
export const CoverFrame: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#07131E", overflow: "hidden" }}>
      {/* Escena 3D anim-cartoon: stickman preocupado junto al árbol con ondas químicas tachadas */}
      <Img
        src={staticFile(ARBOLES_SENALES_CONFIG.coverBgSrc)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Gradiente superior e inferior para que el título destaque con contraste máximo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(7, 19, 30, 0.88) 0%, rgba(7, 19, 30, 0.45) 30%, rgba(7, 19, 30, 0) 52%, rgba(7, 19, 30, 0.55) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Título principal de portada en el tercio superior (sin subtítulos) */}
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
          zIndex: 10,
        }}
      >
        <div
          style={{
            backgroundColor: "#DC2626",
            color: "#FFFDF7",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 900,
            padding: "10px 30px",
            borderRadius: 999,
            border: "5px solid #0B0D14",
            boxShadow: "0 8px 0 #0B0D14",
            letterSpacing: "0.04em",
          }}
        >
          ¿QUÉ PASARÍA SI...? 🌳❌
        </div>

        <div
          style={{
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 1.08,
            color: "#FFFDF7",
            WebkitTextStroke: "4px #0B0D14",
            paintOrder: "stroke fill",
            textShadow: "0 10px 0 #0B0D14, 0 18px 36px rgba(0,0,0,0.75)",
          }}
        >
          ¿Y SI LOS ÁRBOLES{" "}
          <span style={{ color: "#FFD23F" }}>DEJARAN DE AVISARSE?</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
