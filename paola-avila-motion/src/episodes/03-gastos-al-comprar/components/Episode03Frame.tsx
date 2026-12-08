import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { BRAND_ASSETS, BRAND_COLORS, FONT_BODY } from "../../../theme/brand";
import { CONTINUITY_EASE, EDITORIAL_EASE } from "../../../animations/motion";

interface Episode03FrameProps {
  sceneNumber: string;
  category: string;
  tone?: "ivory" | "warmWhite";
  durationInFrames: number;
  isFirst?: boolean;
  isLast?: boolean;
  maskReveal?: "none" | "wipe-right" | "iris";
  watermarkOpacity?: number;
  children: React.ReactNode;
}

/**
 * Contenedor maestro 9:16 (1080x1920) del Episodio 03.
 * - Tipografía Manrope unificada.
 * - Marca de agua del isotipo original entre 4 % y 6 % de opacidad (0.05 por defecto).
 * - Zonas seguras de Instagram Reels / TikTok y espacio reservado inferior para subtítulos.
 */
export const Episode03Frame: React.FC<Episode03FrameProps> = ({
  sceneNumber,
  category,
  tone = "ivory",
  durationInFrames,
  isFirst = false,
  isLast = false,
  maskReveal = "none",
  watermarkOpacity = 0.05,
  children,
}) => {
  const frame = useCurrentFrame();

  const enterOpacity = isFirst
    ? 1
    : interpolate(frame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EDITORIAL_EASE,
      });

  const exitOpacity = isLast
    ? 1
    : interpolate(
        frame,
        [Math.max(1, durationInFrames - 9), durationInFrames],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: CONTINUITY_EASE,
        }
      );

  const enterSlideY = isFirst
    ? 0
    : interpolate(frame, [0, 14], [22, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EDITORIAL_EASE,
      });

  // Parallax continuo y suave sobre la marca de agua del isotipo (4% - 6%)
  const wmDriftY = interpolate(frame, [0, durationInFrames], [14, -18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wmScale = interpolate(frame, [0, durationInFrames], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Transición opcional mediante máscara geométrica
  let clipPath: string | undefined;
  if (maskReveal === "wipe-right") {
    const pct = interpolate(frame, [0, 15], [100, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EDITORIAL_EASE,
    });
    clipPath = `inset(0% ${pct}% 0% 0%)`;
  } else if (maskReveal === "iris") {
    const radius = interpolate(frame, [0, 18], [8, 125], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EDITORIAL_EASE,
    });
    clipPath = `circle(${radius}% at 50% 44%)`;
  }

  const bgColor = tone === "ivory" ? BRAND_COLORS.ivory : "#FDFBF8";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        opacity: Math.min(enterOpacity, exitOpacity),
        clipPath,
      }}
    >
      {/* Fondo sutil arquitectónico con grilla editorial muy tenue */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        fill="none"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern
            id={`ep03-grid-${sceneNumber}`}
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.2" fill="rgba(30, 30, 30, 0.055)" />
          </pattern>
        </defs>
        <rect
          x="52"
          y="160"
          width="976"
          height="1460"
          fill={`url(#ep03-grid-${sceneNumber})`}
        />
        {/* Eje arquitectónico lateral izquierdo */}
        <line
          x1="50"
          y1="175"
          x2="50"
          y2="1560"
          stroke={BRAND_COLORS.hairline}
          strokeWidth="1.2"
          strokeDasharray="4 8"
        />
        <path
          d="M41 175 H59 M50 166 V184"
          stroke={BRAND_COLORS.red}
          strokeWidth="1.6"
          opacity="0.5"
        />
        <path
          d="M41 1560 H59 M50 1551 V1569"
          stroke={BRAND_COLORS.red}
          strokeWidth="1.6"
          opacity="0.5"
        />
      </svg>

      {/* ISOTIPO ORIGINAL COMO MARCA DE AGUA DISCRETA (4%–6% opacidad) */}
      <Img
        src={staticFile(BRAND_ASSETS.isotipo)}
        style={{
          position: "absolute",
          right: -140,
          bottom: 310,
          width: 740,
          height: "auto",
          opacity: watermarkOpacity,
          mixBlendMode: "multiply",
          pointerEvents: "none",
          transform: `translateY(${wmDriftY}px) scale(${wmScale})`,
        }}
      />

      {/* CONTENIDO EN ZONA SEGURA VERTICAL (deja libre el tercio inferior para subtítulos y UI de Reels/TikTok) */}
      <div
        style={{
          position: "absolute",
          top: 176,
          left: 78,
          right: 94,
          bottom: 392,
          display: "flex",
          flexDirection: "column",
          transform: `translateY(${enterSlideY}px)`,
        }}
      >
        {/* Cabecera editorial discreta en Manrope */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 16,
            marginBottom: 22,
            borderBottom: `1.5px solid ${BRAND_COLORS.hairline}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 24,
                height: 3.5,
                borderRadius: 2,
                backgroundColor: BRAND_COLORS.red,
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 21,
                fontWeight: 800,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: BRAND_COLORS.red,
              }}
            >
              {sceneNumber}
            </span>
          </div>

          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              color: BRAND_COLORS.graphiteMuted,
              backgroundColor: "rgba(30, 30, 30, 0.045)",
              padding: "7px 16px",
              borderRadius: 999,
            }}
          >
            {category}
          </span>
        </div>

        {/* Cuerpo principal de la escena */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};
