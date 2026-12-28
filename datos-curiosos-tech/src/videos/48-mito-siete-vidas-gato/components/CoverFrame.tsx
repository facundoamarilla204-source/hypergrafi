import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { GATO_VIDAS_CONFIG } from "../script";

/**
 * Portada embebida 1080×1920 (sin subtítulos) para Tech48MitoSieteVidasGato.
 * Gato cartoon en pose heroica con 7 corazones flotantes y sello "MITO".
 */
export const CoverFrame: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#140D0B", overflow: "hidden" }}>
      <Img
        src={staticFile(GATO_VIDAS_CONFIG.coverImageSrc)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: "scale(1.04)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(16, 10, 8, 0.88) 0%, rgba(16, 10, 8, 0.36) 28%, rgba(16, 10, 8, 0.04) 55%, rgba(16, 10, 8, 0.7) 100%)",
        }}
      />

      {/* Título principal en tercio superior */}
      <div
        style={{
          position: "absolute",
          top: 135,
          left: 52,
          right: 52,
          textAlign: "center",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "#EF4444",
            color: "#FFF9F0",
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
          MITO VS. CIENCIA
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 84,
            fontWeight: 900,
            lineHeight: 1.04,
            color: "#FFF9F0",
            WebkitTextStroke: "4px #0D0A12",
            paintOrder: "stroke fill",
            textShadow: "0 10px 0 #0D0A12, 0 20px 36px rgba(0,0,0,0.7)",
          }}
        >
          ¿POR QUÉ TIENEN{" "}
          <span style={{ color: "#FBBF24" }}>7 VIDAS?</span>
        </h1>
      </div>

      {/* Barra con 7 corazones flotantes y sello rojo "MITO" tachando el 7° */}
      <div
        style={{
          position: "absolute",
          bottom: 220,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 22,
          zIndex: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            backgroundColor: "rgba(15, 23, 42, 0.86)",
            border: "6px solid #0D0A12",
            borderRadius: 999,
            padding: "18px 36px",
            boxShadow: "0 10px 0 #0D0A12",
          }}
        >
          {Array.from({ length: 7 }, (_, i) => (
            <span
              key={i}
              style={{
                fontSize: 54,
                opacity: i === 6 ? 0.45 : 1,
                textDecoration: i === 6 ? "line-through" : "none",
                filter: i === 6 ? "grayscale(0.6)" : "none",
              }}
            >
              ❤️
            </span>
          ))}
        </div>

        <div
          style={{
            backgroundColor: "#DC2626",
            color: "#FFF9F0",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 58,
            fontWeight: 900,
            padding: "12px 46px",
            borderRadius: 20,
            border: "6px solid #0D0A12",
            boxShadow: "0 10px 0 #0D0A12",
            transform: "rotate(-7deg)",
            letterSpacing: "0.08em",
          }}
        >
          ✕ MITO
        </div>
      </div>
    </AbsoluteFill>
  );
};
