import React from "react";
import { BLUEPRINT_FONTS, FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * Tarjeta amigable de archivo de foto (foto_vacaciones.jpg) con paisaje cálido y opción de guiño.
 */
export const PhotoFileCardSvg: React.FC<{
  label?: string;
  winking?: boolean;
  faded?: boolean;
  width?: number;
  height?: number;
}> = ({
  label = "foto_vacaciones.jpg",
  winking = false,
  faded = false,
  width = 250,
  height = 240,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 250 240"
      fill="none"
      style={{ overflow: "visible" }}
      opacity={faded ? 0.45 : 1}
    >
      {/* Sombra suave */}
      <rect x={14} y={18} width={222} height={210} rx={28} fill="rgba(15, 23, 42, 0.14)" />

      {/* Tarjeta polaroid redondeada */}
      <rect
        x={10}
        y={8}
        width={230}
        height={214}
        rx={28}
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth={6}
      />

      {/* Imagen interior: cielo celeste + sol amarillo + montañas coral/menta */}
      <rect x={26} y={24} width={198} height={134} rx={18} fill="#DBEAFE" />
      <circle cx={176} cy={62} r={22} fill={FRIENDLY_COLORS.yellow} />
      <path
        d="M 26 140 L 84 82 L 132 128 L 166 96 L 224 140 V 144 Q 224 158 210 158 H 40 Q 26 158 26 144 Z"
        fill={FRIENDLY_COLORS.mint}
      />
      <path
        d="M 102 158 L 166 96 L 224 146 V 144 Q 224 158 210 158 Z"
        fill="#059669"
        opacity={0.45}
      />

      {/* Guiño simpático cuando se asoma debajo de la papelera */}
      {winking ? (
        <g transform="translate(125, 86)">
          {/* Ojo izquierdo abierto */}
          <circle cx={-26} cy={-4} r={9} fill="#1E293B" />
          <circle cx={-23} cy={-7} r={3} fill="#FFFFFF" />
          {/* Ojo derecho guiñando */}
          <path
            d="M 14 -4 Q 26 -14 38 -4"
            stroke="#1E293B"
            strokeWidth={5.5}
            strokeLinecap="round"
          />
          {/* Sonrisa pícara */}
          <path
            d="M -16 14 Q 0 28 16 14"
            stroke="#1E293B"
            strokeWidth={5}
            strokeLinecap="round"
          />
        </g>
      ) : null}

      {/* Nombre del archivo */}
      <text
        x={125}
        y={196}
        textAnchor="middle"
        fill="#1E293B"
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={20}
        fontWeight={800}
      >
        {label}
      </text>
    </svg>
  );
};

/**
 * Papelera / tacho de basura redondeado y amigable con tapa articulada.
 */
export const FriendlyTrashBinSvg: React.FC<{
  lidAngle?: number; // grados (0 = cerrada, -58 = abierta)
  width?: number;
  height?: number;
}> = ({ lidAngle = 0, width = 300, height = 340 }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 300 340"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra base */}
      <ellipse cx={150} cy={322} rx={104} ry={14} fill="rgba(15, 23, 42, 0.25)" />

      {/* Tapa articulada con bisagra a la izquierda (x=46, y=82) */}
      <g transform={`rotate(${lidAngle}, 46, 82)`}>
        {/* Manija superior */}
        <path
          d="M 118 54 C 118 36 182 36 182 54"
          stroke="#1E293B"
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d="M 118 54 C 118 36 182 36 182 54"
          stroke="#CBD5E1"
          strokeWidth={6}
          strokeLinecap="round"
        />
        {/* Tapa redondeada */}
        <rect
          x={38}
          y={54}
          width={224}
          height={34}
          rx={17}
          fill="#64748B"
          stroke="#0F172A"
          strokeWidth={6.5}
        />
        <rect x={58} y={62} width={88} height={8} rx={4} fill="rgba(255,255,255,0.28)" />
      </g>

      {/* Cuerpo redondeado del tacho */}
      <path
        d="M 56 96 H 244 L 228 290 Q 225 314 200 314 H 100 Q 75 314 72 290 Z"
        fill="#475569"
        stroke="#0F172A"
        strokeWidth={6.5}
        strokeLinejoin="round"
      />

      {/* Ranuras verticales amigables */}
      <rect x={96} y={136} width={16} height={138} rx={8} fill="#334155" />
      <rect x={142} y={136} width={16} height={138} rx={8} fill="#334155" />
      <rect x={188} y={136} width={16} height={138} rx={8} fill="#334155" />

      {/* Brillo lateral suave */}
      <path
        d="M 74 126 L 82 276"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth={7}
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Lupa amigable redondeada para revelar el archivo oculto en el espacio "LIBRE" (Escena 4).
 */
export const MagnifyingGlassSvg: React.FC<{ size?: number }> = ({ size = 210 }) => (
  <svg width={size} height={size} viewBox="0 0 220 220" fill="none" style={{ overflow: "visible" }}>
    {/* Mango amarillo cálido redondeado */}
    <path
      d="M 142 142 L 196 196"
      stroke="#1E293B"
      strokeWidth={34}
      strokeLinecap="round"
    />
    <path
      d="M 142 142 L 196 196"
      stroke={FRIENDLY_COLORS.yellow}
      strokeWidth={22}
      strokeLinecap="round"
    />
    {/* Aro azul cielo */}
    <circle
      cx={94}
      cy={94}
      r={72}
      fill="rgba(255, 255, 255, 0.22)"
      stroke="#1E293B"
      strokeWidth={18}
    />
    <circle
      cx={94}
      cy={94}
      r={72}
      fill="none"
      stroke={FRIENDLY_COLORS.skyBlue}
      strokeWidth={10}
    />
    {/* Reflejo curvo del lente */}
    <path
      d="M 52 72 A 48 48 0 0 1 88 46"
      stroke="#FFFFFF"
      strokeWidth={8}
      strokeLinecap="round"
      opacity={0.85}
    />
  </svg>
);

/**
 * Ícono limpio de reloj amigable para "Borrar todo 🐢 Lento" (Escena 3).
 */
export const SlowClockSvg: React.FC<{ size?: number }> = ({ size = 76 }) => (
  <svg width={size} height={size} viewBox="0 0 88 88" fill="none">
    <circle cx={44} cy={46} r={32} fill="#FEF3C7" stroke="#1E293B" strokeWidth={5} />
    <path d="M 44 28 V 46 L 56 54" stroke={FRIENDLY_COLORS.coral} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />
    <rect x={34} y={8} width={20} height={8} rx={4} fill="#1E293B" />
  </svg>
);

/**
 * Ícono limpio de rayo rápido verde menta para "Borrar índice ⚡ 0.01 seg" (Escena 3).
 */
export const FastBoltSvg: React.FC<{ size?: number }> = ({ size = 76 }) => (
  <svg width={size} height={size} viewBox="0 0 88 88" fill="none">
    <circle cx={44} cy={44} r={34} fill="#D1FAE5" stroke={FRIENDLY_COLORS.mint} strokeWidth={5} />
    <path
      d="M 48 20 L 28 48 H 43 L 39 68 L 60 40 H 45 L 48 20 Z"
      fill={FRIENDLY_COLORS.mint}
      stroke="#1E293B"
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
  </svg>
);
