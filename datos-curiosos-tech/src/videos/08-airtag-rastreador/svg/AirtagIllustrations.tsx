import React from "react";
import { BLUEPRINT_FONTS, FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * Disco rastreador blanco/crema redondeado con borde plateado (estilo AirTag / SmartTag).
 */
export const TrackerDiscSvg: React.FC<{
  size?: number;
  pulse?: number; // 0..1 brillo sutil del centro
  showLoop?: boolean;
}> = ({ size = 140, pulse = 0, showLoop = false }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Argolla superior opcional para colgar de la mochila */}
      {showLoop ? (
        <g>
          <path
            d="M 64 16 C 64 2 96 2 96 16"
            stroke="#CBD5E1"
            strokeWidth={9}
            strokeLinecap="round"
            fill="none"
          />
          <rect
            x={60}
            y={12}
            width={40}
            height={18}
            rx={9}
            fill="#94A3B8"
            stroke="#1E293B"
            strokeWidth={4}
          />
        </g>
      ) : null}

      {/* Sombra suave */}
      <circle cx={80} cy={88} r={62} fill="rgba(15, 23, 42, 0.14)" />

      {/* Borde plateado exterior */}
      <circle
        cx={80}
        cy={82}
        r={62}
        fill="#E2E8F0"
        stroke="#1E293B"
        strokeWidth={6}
      />

      {/* Aro metálico interior */}
      <circle
        cx={80}
        cy={82}
        r={52}
        fill={FRIENDLY_COLORS.bgCream}
        stroke="#94A3B8"
        strokeWidth={3.5}
      />

      {/* Brillo curvo sutil */}
      <path
        d="M 46 58 C 56 42 74 36 92 38"
        stroke="#FFFFFF"
        strokeWidth={6}
        strokeLinecap="round"
      />

      {/* Centro con ícono sutil de onda/ubicación */}
      <circle
        cx={80}
        cy={82}
        r={22 + pulse * 3}
        fill={pulse > 0.1 ? "rgba(59, 130, 246, 0.14)" : "#F1F5F9"}
        stroke="#CBD5E1"
        strokeWidth={2.5}
      />
      <circle cx={80} cy={82} r={8} fill={FRIENDLY_COLORS.skyBlue} />
      <path
        d="M 67 69 C 74 62 86 62 93 69"
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path
        d="M 60 62 C 71 51 89 51 100 62"
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth={3.5}
        strokeLinecap="round"
        opacity={0.7}
      />
    </svg>
  );
};

/**
 * Mochila ilustrada amigable con el disco rastreador colgando del cierre.
 */
export const BackpackWithTrackerSvg: React.FC<{
  width?: number;
  tagSwingDeg?: number;
}> = ({ width = 410, tagSwingDeg = 0 }) => {
  return (
    <svg
      width={width}
      height={width * 1.05}
      viewBox="0 0 420 440"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra en la base */}
      <ellipse cx={200} cy={408} rx={138} ry={20} fill="rgba(15, 23, 42, 0.25)" />

      {/* Manija superior */}
      <path
        d="M 164 78 C 164 38 236 38 236 78"
        stroke="#0F172A"
        strokeWidth={18}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 164 78 C 164 38 236 38 236 78"
        stroke="#3B82F6"
        strokeWidth={8}
        strokeLinecap="round"
        fill="none"
      />

      {/* Correas laterales asomando */}
      <rect
        x={68}
        y={155}
        width={34}
        height={170}
        rx={17}
        fill="#1D4ED8"
        stroke="#0F172A"
        strokeWidth={6}
      />
      <rect
        x={298}
        y={155}
        width={34}
        height={170}
        rx={17}
        fill="#1D4ED8"
        stroke="#0F172A"
        strokeWidth={6}
      />

      {/* Cuerpo principal de la mochila */}
      <rect
        x={84}
        y={74}
        width={232}
        height={312}
        rx={72}
        fill={FRIENDLY_COLORS.skyBlue}
        stroke="#0F172A"
        strokeWidth={7}
      />

      {/* Tapa superior redondeada */}
      <path
        d="M 88 158 C 88 94 128 74 200 74 C 272 74 312 94 312 158 L 312 190 C 312 206 298 218 280 218 L 120 218 C 102 218 88 206 88 190 Z"
        fill="#60A5FA"
        stroke="#0F172A"
        strokeWidth={7}
      />

      {/* Bolsillo frontal inferior */}
      <rect
        x={116}
        y={246}
        width={168}
        height={110}
        rx={34}
        fill="#EFF6FF"
        stroke="#0F172A"
        strokeWidth={6}
      />

      {/* Cierre del bolsillo */}
      <line
        x1={134}
        y1={276}
        x2={266}
        y2={276}
        stroke="#0F172A"
        strokeWidth={6}
        strokeLinecap="round"
      />

      {/* Parche simpático en la mochila */}
      <rect
        x={168}
        y={122}
        width={64}
        height={32}
        rx={14}
        fill={FRIENDLY_COLORS.yellow}
        stroke="#0F172A"
        strokeWidth={5}
      />

      {/* Llavero / rastreador colgando del costado derecho del cierre */}
      <g
        transform={`translate(288, 250) rotate(${tagSwingDeg})`}
        style={{ transformOrigin: "0px 0px" }}
      >
        {/* Correa corta del llavero */}
        <path
          d="M -22 24 C -4 24 12 36 18 54"
          stroke="#0F172A"
          strokeWidth={10}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M -22 24 C -4 24 12 36 18 54"
          stroke={FRIENDLY_COLORS.coral}
          strokeWidth={4}
          strokeLinecap="round"
          fill="none"
        />

        {/* Disco rastreador colgando */}
        <g transform="translate(-40, 46)">
          <TrackerDiscSvg size={120} showLoop={true} pulse={0.5} />
        </g>
      </g>
    </svg>
  );
};

/**
 * Pin de mapa coral redondeado para ubicación exacta.
 */
export const MapPinSvg: React.FC<{
  size?: number;
  color?: string;
}> = ({ size = 104, color = FRIENDLY_COLORS.coral }) => (
  <svg
    width={size}
    height={size * 1.2}
    viewBox="0 0 100 120"
    fill="none"
    style={{ overflow: "visible" }}
  >
    <ellipse cx={50} cy={112} rx={22} ry={7} fill="rgba(15, 23, 42, 0.22)" />
    <path
      d="M 50 10 C 26 10 10 28 10 50 C 10 78 50 110 50 110 C 50 110 90 78 90 50 C 90 28 74 10 50 10 Z"
      fill={color}
      stroke="#0F172A"
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <circle cx={50} cy={48} r={16} fill="#FFF9F0" stroke="#0F172A" strokeWidth={4.5} />
  </svg>
);

/**
 * Ícono limpio de persona + celular para la red colaborativa (Escena 2).
 */
export const PersonWithPhoneSvg: React.FC<{
  active: boolean;
  size?: number;
}> = ({ active, size = 120 }) => {
  const fillBg = active ? FRIENDLY_COLORS.skyBlue : "#E2E8F0";
  const phoneScreen = active ? "#DBEAFE" : "#CBD5E1";
  const textColor = active ? "#FFFFFF" : "#64748B";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Círculo contenedor */}
      <circle
        cx={60}
        cy={60}
        r={52}
        fill={fillBg}
        stroke="#1E293B"
        strokeWidth={5}
      />

      {/* Silueta amigable de persona */}
      <circle cx={46} cy={44} r={13} fill={textColor} />
      <path
        d="M 24 84 C 26 66 36 60 46 60 C 56 60 66 66 68 84"
        fill={textColor}
      />

      {/* Celular en mano */}
      <rect
        x={68}
        y={34}
        width={28}
        height={50}
        rx={7}
        fill="#1E293B"
        stroke="#FFF9F0"
        strokeWidth={2.5}
      />
      <rect x={72} y={41} width={20} height={34} rx={3} fill={phoneScreen} />
      {active ? (
        <circle cx={82} cy={58} r={5} fill={FRIENDLY_COLORS.skyBlue} />
      ) : null}
    </svg>
  );
};

/**
 * Nube amigable redondeada para Escena 4 y Escena 5.
 */
export const FriendlyCloudSvg: React.FC<{
  width?: number;
  accentColor?: string;
  label?: string;
}> = ({ width = 200, accentColor = FRIENDLY_COLORS.skyBlue, label }) => (
  <svg
    width={width}
    height={width * 0.68}
    viewBox="0 0 220 150"
    fill="none"
    style={{ overflow: "visible" }}
  >
    <path
      d="M 56 126 L 170 126 C 194 126 210 110 210 88 C 210 68 194 52 174 51 C 166 24 140 10 112 12 C 84 14 64 34 58 58 C 32 60 14 78 14 100 C 14 116 32 126 56 126 Z"
      fill="#FFFFFF"
      stroke="#1E293B"
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <path
      d="M 58 108 L 166 108"
      stroke={accentColor}
      strokeWidth={8}
      strokeLinecap="round"
      opacity={0.28}
    />
    {label ? (
      <text
        x={112}
        y={84}
        textAnchor="middle"
        fill="#1E293B"
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={22}
        fontWeight={900}
      >
        {label}
      </text>
    ) : null}
  </svg>
);

/**
 * Candado verde menta redondeado (Cifrado 🔒).
 */
export const GreenLockSvg: React.FC<{ size?: number }> = ({ size = 76 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 90 90"
    fill="none"
    style={{ overflow: "visible" }}
  >
    <path
      d="M 28 40 V 27 C 28 16 36 10 45 10 C 54 10 62 16 62 27 V 40"
      stroke="#1E293B"
      strokeWidth={8}
      strokeLinecap="round"
      fill="none"
    />
    <rect
      x={18}
      y={38}
      width={54}
      height={42}
      rx={14}
      fill={FRIENDLY_COLORS.mint}
      stroke="#1E293B"
      strokeWidth={5.5}
    />
    <circle cx={45} cy={56} r={6} fill="#FFFFFF" />
    <rect x={42} y={58} width={6} height={11} rx={3} fill="#FFFFFF" />
  </svg>
);
