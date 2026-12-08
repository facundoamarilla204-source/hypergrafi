import React from "react";
import { interpolate } from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../../theme/brand";
import { ISO_PALETTE } from "./palette3d";

/**
 * ÍCONOS VECTORIALES ORIGINALES (mismo lenguaje geométrico, grosor de línea 2.4px,
 * sombras internas sutiles y paleta marfil / grafito / rojo inmobiliaria).
 */
export const NotaryQuillIcon: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect
      x="4"
      y="4"
      width="40"
      height="40"
      rx="12"
      fill={ISO_PALETTE.redTint}
      stroke={BRAND_COLORS.red}
      strokeWidth="2"
    />
    <path
      d="M33 13C26 14 19 20 16 29L13 35L19 32C28 29 34 22 35 15L33 13Z"
      fill={BRAND_COLORS.white}
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <path
      d="M14 34L26 22"
      stroke={BRAND_COLORS.red}
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <circle cx="26" cy="22" r="2.2" fill={BRAND_COLORS.red} />
  </svg>
);

export const CertificateBadgeIcon: React.FC<{ size?: number }> = ({
  size = 48,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect
      x="4"
      y="4"
      width="40"
      height="40"
      rx="12"
      fill={ISO_PALETTE.leftFace}
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2"
    />
    <rect
      x="12"
      y="10"
      width="24"
      height="26"
      rx="5"
      fill={BRAND_COLORS.white}
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.2"
    />
    <line
      x1="17"
      y1="17"
      x2="31"
      y2="17"
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <line
      x1="17"
      y1="23"
      x2="27"
      y2="23"
      stroke={BRAND_COLORS.graphiteMuted}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle
      cx="31"
      cy="31"
      r="7"
      fill={BRAND_COLORS.red}
      stroke={BRAND_COLORS.white}
      strokeWidth="1.8"
    />
    <path
      d="M28 31L30.2 33.2L34.5 28.8"
      stroke={BRAND_COLORS.white}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const RegistryFeeIcon: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect
      x="4"
      y="4"
      width="40"
      height="40"
      rx="12"
      fill={ISO_PALETTE.leftFace}
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2"
    />
    <path
      d="M13 20L24 12L35 20H13Z"
      fill={BRAND_COLORS.red}
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <line
      x1="17"
      y1="21"
      x2="17"
      y2="32"
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <line
      x1="24"
      y1="21"
      x2="24"
      y2="32"
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <line
      x1="31"
      y1="21"
      x2="31"
      y2="32"
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <rect
      x="12"
      y="32"
      width="24"
      height="4"
      rx="2"
      fill={BRAND_COLORS.graphite}
    />
  </svg>
);

export const TaxBalanceIcon: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect
      x="4"
      y="4"
      width="40"
      height="40"
      rx="12"
      fill={ISO_PALETTE.redTint}
      stroke={BRAND_COLORS.red}
      strokeWidth="2"
    />
    <line
      x1="24"
      y1="12"
      x2="24"
      y2="35"
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <line
      x1="14"
      y1="17"
      x2="34"
      y2="17"
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M14 18L10 27H18L14 18Z"
      fill={BRAND_COLORS.white}
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M34 18L30 27H38L34 18Z"
      fill={BRAND_COLORS.red}
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <line
      x1="17"
      y1="35"
      x2="31"
      y2="35"
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </svg>
);

export const ReceiptVoucherIcon: React.FC<{ size?: number }> = ({
  size = 62,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M16 10H48V54L42 49L36 54L32 49L26 54L21 49L16 54V10Z"
      fill={BRAND_COLORS.white}
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <rect x="23" y="19" width="18" height="5" rx="2.5" fill={BRAND_COLORS.red} />
    <line
      x1="23"
      y1="30"
      x2="41"
      y2="30"
      stroke={BRAND_COLORS.graphite}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <line
      x1="23"
      y1="38"
      x2="35"
      y2="38"
      stroke={BRAND_COLORS.graphiteMuted}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * SISTEMA DE PERSONAJES VECTORIALES EDITORIALES
 * Geometría estilizada contemporánea con volúmenes suaves, sombras sutiles
 * y coherencia total de iluminación y proporciones.
 */
export const EditorialPersonAvatar: React.FC<{
  role: "advisor" | "buyer" | "seller";
  scale?: number;
  facing?: "right" | "left";
}> = ({ role, scale = 1, facing = "right" }) => {
  const flip = facing === "left" ? "scale(-1, 1)" : "";

  const jacketFill =
    role === "advisor"
      ? ISO_PALETTE.graphiteLeft
      : role === "buyer"
      ? ISO_PALETTE.leftFace
      : "#3C3936";

  const jacketShade =
    role === "advisor"
      ? ISO_PALETTE.graphiteRight
      : role === "buyer"
      ? ISO_PALETTE.rightFace
      : "#282624";

  const hairFill =
    role === "advisor"
      ? "#24211F"
      : role === "buyer"
      ? "#3B332E"
      : "#2B2927";

  return (
    <g transform={`scale(${scale}) ${flip}`}>
      {/* Sombra base */}
      <ellipse cx="0" cy="195" rx="58" ry="13" fill={ISO_PALETTE.shadowSoft} />

      {/* Torso / Blazer con volumen suave */}
      <path
        d="M-54 190 C-52 122, -34 94, 0 94 C34 94, 52 122, 54 190 Z"
        fill={jacketFill}
        stroke={ISO_PALETTE.graphiteStroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Plano lateral en sombra para volumen */}
      <path
        d="M6 95 C34 97, 51 124, 54 190 H14 Z"
        fill={jacketShade}
        opacity="0.65"
      />
      {/* Camisa / solapa interior blanca */}
      <polygon
        points="-15,96 15,96 4,146 -4,146"
        fill={BRAND_COLORS.white}
        stroke={ISO_PALETTE.graphiteStroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Solapa o detalle institucional en rojo */}
      {role === "advisor" ? (
        <>
          <polygon
            points="0,104 8,118 0,146 -8,118"
            fill={BRAND_COLORS.red}
          />
          {/* Pin institucional en solapa */}
          <circle cx="22" cy="124" r="5" fill={BRAND_COLORS.red} />
        </>
      ) : role === "buyer" ? (
        <rect
          x="-6"
          y="104"
          width="12"
          height="32"
          rx="6"
          fill={BRAND_COLORS.red}
        />
      ) : (
        <circle cx="0" cy="118" r="5" fill={ISO_PALETTE.deepShade} />
      )}

      {/* Cuello con sombra suave */}
      <rect
        x="-11"
        y="70"
        width="22"
        height="28"
        rx="10"
        fill="#F0D5C5"
        stroke={ISO_PALETTE.graphiteStroke}
        strokeWidth="2.2"
      />
      <path d="M-11 78 Q0 88 11 78 V86 H-11 Z" fill="#DFBEAA" opacity="0.7" />

      {/* Cabeza estilizada */}
      <circle
        cx="0"
        cy="46"
        r="30"
        fill="#F6DFD0"
        stroke={ISO_PALETTE.graphiteStroke}
        strokeWidth="2.4"
      />
      {/* Volumen lateral rostro */}
      <path
        d="M6 17 A30 30 0 0 1 6 75 A24 28 0 0 0 6 17 Z"
        fill="#E5C5B2"
        opacity="0.55"
      />

      {/* Cabello geométrico limpio según rol */}
      {role === "advisor" ? (
        <path
          d="M-31 48 C-34 18, -12 8, 8 12 C26 15, 34 32, 31 56 C28 68, 24 76, 18 78 C21 62, 22 44, 14 34 C2 28, -14 32, -26 46 Z"
          fill={hairFill}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      ) : role === "buyer" ? (
        <path
          d="M-29 40 C-30 16, -8 10, 12 13 C28 16, 32 28, 28 40 C18 28, 4 25, -14 29 C-22 31, -26 36, -29 40 Z"
          fill={hairFill}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M-30 42 C-28 15, -6 11, 14 14 C27 17, 31 30, 29 43 C21 31, 6 26, -12 28 Z"
          fill={hairFill}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}

      {/* Rasgos minimalistas elegantes */}
      <circle cx="-8" cy="46" r="2.6" fill={ISO_PALETTE.graphiteStroke} />
      <circle cx="11" cy="46" r="2.6" fill={ISO_PALETTE.graphiteStroke} />
      <path
        d="M-4 58 Q3 63 10 58"
        stroke={ISO_PALETTE.graphiteStroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Elemento en mano según rol */}
      {role === "advisor" && (
        <g transform="translate(20, 124) rotate(-8)">
          <rect
            x="0"
            y="0"
            width="46"
            height="58"
            rx="8"
            fill={BRAND_COLORS.red}
            stroke={ISO_PALETTE.graphiteStroke}
            strokeWidth="2.2"
          />
          <rect x="8" y="10" width="30" height="6" rx="3" fill={BRAND_COLORS.white} />
          <rect
            x="8"
            y="22"
            width="22"
            height="4"
            rx="2"
            fill="rgba(255,255,255,0.75)"
          />
        </g>
      )}
    </g>
  );
};

/**
 * PAREJA ILUSTRADA OBSERVANDO SU FUTURA PROPIEDAD (Escena 7)
 * Vista cálida 3/4 con profundidad y brazos enlazados mirando hacia la casa.
 */
export const CoupleObservingPropertyGraphic: React.FC<{
  breathePhase?: number;
}> = ({ breathePhase = 0 }) => {
  const dy1 = Math.sin(breathePhase) * 2.5;
  const dy2 = Math.sin(breathePhase + 0.8) * 2.5;

  return (
    <g>
      <ellipse cx="145" cy="246" rx="126" ry="20" fill={ISO_PALETTE.shadowSoft} />

      {/* Personaje 1 (izquierda, chaqueta grafito cálida) */}
      <g transform={`translate(95, ${38 + dy1})`}>
        <path
          d="M-50 202 C-48 128, -30 98, 2 98 C34 98, 50 128, 52 202 Z"
          fill={ISO_PALETTE.graphiteLeft}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.5"
        />
        {/* Brazo señalando suavemente hacia la propiedad */}
        <path
          d="M32 126 C58 118, 84 102, 108 86"
          stroke={ISO_PALETTE.graphiteLeft}
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M32 126 C58 118, 84 102, 108 86"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle
          cx="112"
          cy="84"
          r="9"
          fill="#F5DDD0"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
        />
        <rect
          x="-10"
          y="72"
          width="20"
          height="28"
          rx="9"
          fill="#F2D7C6"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
        />
        <circle
          cx="2"
          cy="48"
          r="28"
          fill="#F6DFD0"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.4"
        />
        <path
          d="M-26 48 C-28 20, -6 14, 14 18 C28 21, 30 34, 24 44 C12 34, -6 34, -22 48 Z"
          fill="#2A2623"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
        />
      </g>

      {/* Personaje 2 (derecha, abrigo marfil con detalle rojo institucional) */}
      <g transform={`translate(182, ${50 + dy2})`}>
        <path
          d="M-46 190 C-44 124, -26 96, 2 96 C30 96, 46 124, 48 190 Z"
          fill={ISO_PALETTE.topLight}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.5"
        />
        {/* Bufanda / acento cálido en rojo institucional */}
        <path
          d="M-20 94 Q2 108 24 94 L18 116 Q2 124 -16 114 Z"
          fill={BRAND_COLORS.red}
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2"
        />
        <rect
          x="-9"
          y="70"
          width="18"
          height="26"
          rx="8"
          fill="#F2D7C6"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
        />
        <circle
          cx="2"
          cy="48"
          r="26"
          fill="#F6DFD0"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.4"
        />
        <path
          d="M-24 52 C-28 22, -6 14, 12 18 C28 22, 30 44, 24 68 C18 72, 12 72, 8 68 C12 52, 10 38, 0 34 C-10 34, -18 42, -24 52 Z"
          fill="#3A2F2A"
          stroke={ISO_PALETTE.graphiteStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
};

/**
 * MORPHING DE CASA MINIMALISTA A RECURSO GRÁFICO DE MARCA (ISOTIPO DOBLE TECHO)
 * Utilizado en Escena 8 antes de revelar el logotipo completo de Paola Avila Propiedades.
 */
export const HouseToBrandMorphGraphic: React.FC<{
  morphProgress: number;
  fadeOutProgress?: number;
}> = ({ morphProgress, fadeOutProgress = 0 }) => {
  // Al inicio (morphProgress = 0): una sola casa centrada.
  // A medida que morphProgress -> 1: se desdobla simétricamente en los dos techos entrelazados del isotipo oficial.
  const offset = interpolate(morphProgress, [0, 1], [0, 44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const strokeW = interpolate(morphProgress, [0, 1], [9, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const secondHouseOpacity = interpolate(morphProgress, [0.08, 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const overallOpacity = 1 - fadeOutProgress;

  return (
    <svg
      width="320"
      height="210"
      viewBox="0 0 320 210"
      fill="none"
      style={{ opacity: overallOpacity }}
    >
      {/* Casa izquierda */}
      <g transform={`translate(${-offset}, 0)`}>
        <path
          d="M126 176 H96 V94 L160 40 L224 94 V176 H160"
          stroke={BRAND_COLORS.red}
          strokeWidth={strokeW}
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </g>

      {/* Casa derecha entrelazada que forma la silueta del isotipo de Paola Avila */}
      <g transform={`translate(${offset}, 0)`} opacity={secondHouseOpacity}>
        <path
          d="M160 176 H96 V94 L160 40 L224 94 V176 H194"
          stroke={BRAND_COLORS.red}
          strokeWidth={strokeW}
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </g>
    </svg>
  );
};
