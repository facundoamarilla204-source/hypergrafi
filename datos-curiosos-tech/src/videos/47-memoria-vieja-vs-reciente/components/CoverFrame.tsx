import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { MEMORIA_VIEJA_CONFIG } from "../script";

/**
 * Portada embebida 1080×1920 (sin subtítulos) para Tech47MemoriaViejaVsReciente.
 * Stickman mayor con caja brillante "1985" y post-it borroso "Ayer".
 */
export const CoverFrame: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#140D0B", overflow: "hidden" }}>
      {/* Fondo 3D cel-shaded con el stickman mayor y la caja brillante 1985 */}
      <Img
        src={staticFile(MEMORIA_VIEJA_CONFIG.coverImageSrc)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: "scale(1.03)",
        }}
      />

      {/* Viñeta cálida superior e inferior para legibilidad máxima del título */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(16, 10, 8, 0.88) 0%, rgba(16, 10, 8, 0.42) 28%, rgba(16, 10, 8, 0.05) 54%, rgba(16, 10, 8, 0.65) 100%)",
        }}
      />

      {/* Título principal en tercio superior */}
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 52,
          right: 52,
          textAlign: "center",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "#FBBF24",
            color: "#0D0A12",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 900,
            padding: "8px 28px",
            borderRadius: 999,
            border: "5px solid #0D0A12",
            boxShadow: "0 7px 0 #0D0A12",
            marginBottom: 24,
            letterSpacing: "0.06em",
          }}
        >
          MEMORIA Y CEREBRO
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 82,
            fontWeight: 900,
            lineHeight: 1.05,
            color: "#FFF9F0",
            WebkitTextStroke: "4px #0D0A12",
            paintOrder: "stroke fill",
            textShadow: "0 10px 0 #0D0A12, 0 20px 36px rgba(0,0,0,0.7)",
          }}
        >
          ¿POR QUÉ RECORDÁS MEJOR{" "}
          <span style={{ color: "#FBBF24" }}>LO VIEJO?</span>
        </h1>
      </div>

      {/* Post-it borroso "Ayer" flotando a la izquierda (contraste vs caja brillante 1985) */}
      <div
        style={{
          position: "absolute",
          left: 72,
          bottom: 240,
          width: 270,
          padding: "28px 24px",
          backgroundColor: "#CBD5E1",
          border: "5px solid #334155",
          borderRadius: 14,
          transform: "rotate(-11deg)",
          boxShadow: "0 14px 30px rgba(0,0,0,0.45)",
          zIndex: 12,
        }}
      >
        <div
          style={{
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 54,
            fontWeight: 900,
            color: "#475569",
            textAlign: "center",
            filter: "blur(2.4px)",
            opacity: 0.78,
          }}
        >
          Ayer...
        </div>
        <div
          style={{
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 28,
            fontWeight: 800,
            color: "#64748B",
            textAlign: "center",
            marginTop: 6,
            filter: "blur(1.8px)",
          }}
        >
          ¿qué desayuné?
        </div>
      </div>

      {/* Sello brillante "1985 · NÍTIDO" a la derecha */}
      <div
        style={{
          position: "absolute",
          right: 72,
          bottom: 230,
          backgroundColor: "#FBBF24",
          border: "6px solid #0D0A12",
          borderRadius: 26,
          padding: "22px 34px",
          transform: "rotate(6deg)",
          boxShadow: "0 10px 0 #0D0A12, 0 0 42px rgba(251, 191, 36, 0.75)",
          zIndex: 12,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 64,
            fontWeight: 900,
            color: "#0D0A12",
            lineHeight: 1,
          }}
        >
          1985 ✨
        </div>
        <div
          style={{
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 26,
            fontWeight: 900,
            color: "#78350F",
            marginTop: 6,
            letterSpacing: "0.04em",
          }}
        >
          100% NÍTIDO
        </div>
      </div>
    </AbsoluteFill>
  );
};
