import React from "react";
import { BLUEPRINT_COLORS, BLUEPRINT_FONTS } from "../../../theme/tokens";

/**
 * Vista frontal plana técnica del smartphone (Escena 1) con anillo de obturador giratorio.
 */
export const SmartphoneFrontFlatSvg: React.FC<{
  shutterAngle: number;
  width?: number;
  height?: number;
}> = ({ shutterAngle, width = 320, height = 620 }) => {
  return (
    <svg width={width} height={height} viewBox="0 0 320 620" fill="none">
      {/* Botones laterales */}
      <rect x={0} y={120} width={4} height={36} rx={2} fill="#52525B" />
      <rect x={0} y={172} width={4} height={60} rx={2} fill="#52525B" />
      <rect x={316} y={156} width={4} height={76} rx={2} fill="#52525B" />

      {/* Cuerpo plano mate */}
      <rect
        x={6}
        y={6}
        width={308}
        height={608}
        rx={46}
        fill="#222226"
        stroke="#52525B"
        strokeWidth={2}
      />

      {/* Pantalla interna */}
      <rect
        x={18}
        y={18}
        width={284}
        height={584}
        rx={36}
        fill="#141417"
        stroke="#3F3F46"
        strokeWidth={1.5}
      />

      {/* Dynamic Island */}
      <rect
        x={114}
        y={32}
        width={92}
        height={24}
        rx={12}
        fill="#09090B"
        stroke="#3F3F46"
        strokeWidth={1.2}
      />
      <circle cx={182} cy={44} r={5} fill="#27272A" stroke="#71717A" strokeWidth={1.2} />

      {/* Retícula técnica del visor de cámara RGB intentando enfocar */}
      <g transform="translate(160, 265)">
        {/* Esquinas de enfoque */}
        <path d="M -86 -66 L -86 -86 L -66 -86" stroke="#71717A" strokeWidth={2.5} />
        <path d="M 66 -86 L 86 -86 L 86 -66" stroke="#71717A" strokeWidth={2.5} />
        <path d="M -86 66 L -86 86 L -66 86" stroke="#71717A" strokeWidth={2.5} />
        <path d="M 66 86 L 86 86 L 86 66" stroke="#71717A" strokeWidth={2.5} />

        {/* Anillo exterior punteado */}
        <circle
          r={68}
          stroke="#52525B"
          strokeWidth={1.5}
          strokeDasharray="6 6"
        />

        {/* Anillo de obturador mecánico girando */}
        <g transform={`rotate(${shutterAngle})`}>
          <circle
            r={50}
            stroke={BLUEPRINT_COLORS.orange}
            strokeWidth={2.5}
            strokeDasharray="34 18"
          />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line
              key={deg}
              x1={0}
              y1={-22}
              x2={18}
              y2={-46}
              stroke="#A1A1AA"
              strokeWidth={1.6}
              transform={`rotate(${deg})`}
            />
          ))}
        </g>

        {/* Lente central sin señal */}
        <circle r={18} fill="#18181B" stroke="#71717A" strokeWidth={1.8} />
        <line
          x1={-12}
          y1={12}
          x2={12}
          y2={-12}
          stroke={BLUEPRINT_COLORS.orange}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
      </g>

      {/* Indicador inferior */}
      <rect x={112} y={584} width={96} height={4} rx={2} fill="#3F3F46" />
    </svg>
  );
};

/**
 * Módulo superior (Notch / Dynamic Island) ampliado en corte técnico (Escena 2).
 */
export const NotchSensorArraySvg: React.FC<{
  x: number;
  y: number;
  illuminatorActive: number; // 0..1
}> = ({ x, y, illuminatorActive }) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Marco superior del teléfono ampliado */}
      <path
        d="M -260 65 L -260 -16 Q -260 -62 -214 -62 L 214 -62 Q 260 -62 260 -16 L 260 65"
        fill="#222226"
        stroke="#52525B"
        strokeWidth={2.5}
      />
      <path
        d="M -242 65 L -242 -12 Q -242 -44 -210 -44 L 210 -44 Q 242 -44 242 -12 L 242 65"
        fill="#141417"
        stroke="#3F3F46"
        strokeWidth={1.5}
      />

      {/* Cápsula TrueDepth */}
      <rect
        x={-168}
        y={-22}
        width={336}
        height={64}
        rx={32}
        fill="#09090B"
        stroke="#52525B"
        strokeWidth={2}
      />

      {/* 1. Iluminador IR (izquierda) */}
      <g transform="translate(-104, 10)">
        <circle
          r={20}
          fill={illuminatorActive > 0.2 ? "rgba(234, 88, 12, 0.24)" : "#18181B"}
          stroke={BLUEPRINT_COLORS.orange}
          strokeWidth={2.2}
        />
        <rect
          x={-8}
          y={-8}
          width={16}
          height={16}
          rx={3}
          fill={BLUEPRINT_COLORS.orange}
          opacity={0.45 + illuminatorActive * 0.55}
        />
      </g>

      {/* 2. Proyector de puntos (centro) */}
      <g transform="translate(0, 10)">
        <circle r={20} fill="#18181B" stroke="#A1A1AA" strokeWidth={1.8} />
        <circle r={9} fill="#27272A" stroke="#E4E4E7" strokeWidth={1.4} />
        <circle r={3} fill={BLUEPRINT_COLORS.orange} />
      </g>

      {/* 3. Cámara Infrarroja (derecha) */}
      <g transform="translate(104, 10)">
        <circle r={20} fill="#18181B" stroke="#2563EB" strokeWidth={1.8} />
        <circle r={11} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.2} />
        <circle r={4} fill="#2563EB" />
      </g>
    </g>
  );
};

/**
 * Vista de perfil lateral de ingeniería del smartphone (Escena 3):
 * Bisel metálico limpio, botones laterales sutiles y relieve del módulo de cámara trasero.
 */
export const SmartphoneSideProfileSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
}> = ({ x, y, scale = 1 }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id="titanium-bezel-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="35%" stopColor="#F8FAFC" />
          <stop offset="72%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
      </defs>

      {/* Relieve del módulo de cámara trasero (esquina superior izquierda) */}
      <g>
        {/* Meseta base del módulo */}
        <path
          d="M -30 -206 L -40 -206 Q -44 -206 -44 -201 L -44 -129 Q -44 -124 -40 -124 L -30 -124 Z"
          fill="#E2E8F0"
          stroke={BLUEPRINT_COLORS.inkDark}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        {/* Anillos sobresalientes de los 2 lentes traseros */}
        <rect
          x={-51}
          y={-196}
          width={7}
          height={24}
          rx={2.5}
          fill="#475569"
          stroke={BLUEPRINT_COLORS.inkDark}
          strokeWidth={1.8}
        />
        <rect
          x={-51}
          y={-158}
          width={7}
          height={24}
          rx={2.5}
          fill="#475569"
          stroke={BLUEPRINT_COLORS.inkDark}
          strokeWidth={1.8}
        />
      </g>

      {/* Botones laterales físicos sutiles (acción + volumen) */}
      <rect
        x={-34}
        y={-88}
        width={5}
        height={24}
        rx={2}
        fill="#94A3B8"
        stroke={BLUEPRINT_COLORS.inkDark}
        strokeWidth={1.6}
      />
      <rect
        x={-34}
        y={-48}
        width={5}
        height={48}
        rx={2}
        fill="#94A3B8"
        stroke={BLUEPRINT_COLORS.inkDark}
        strokeWidth={1.6}
      />
      <rect
        x={-34}
        y={14}
        width={5}
        height={48}
        rx={2}
        fill="#94A3B8"
        stroke={BLUEPRINT_COLORS.inkDark}
        strokeWidth={1.6}
      />

      {/* Chasis metálico principal de perfil */}
      <rect
        x={-30}
        y={-232}
        width={60}
        height={464}
        rx={16}
        fill="url(#titanium-bezel-grad)"
        stroke={BLUEPRINT_COLORS.inkDark}
        strokeWidth={2.8}
      />

      {/* Línea de bisel interior */}
      <rect
        x={-22}
        y={-222}
        width={42}
        height={444}
        rx={10}
        fill={BLUEPRINT_COLORS.surfaceLight}
        stroke="#94A3B8"
        strokeWidth={1.4}
      />

      {/* Vidrio frontal derecho (Ceramic Shield) */}
      <rect
        x={23}
        y={-216}
        width={7}
        height={432}
        rx={3.5}
        fill={BLUEPRINT_COLORS.inkDark}
      />

      {/* Líneas de antena en el marco metálico */}
      <line x1={-30} y1={-196} x2={-22} y2={-196} stroke="#64748B" strokeWidth={2} />
      <line x1={-30} y1={196} x2={-22} y2={196} stroke="#64748B" strokeWidth={2} />

      {/* Esquema interno de batería / placa base estilo Apple blueprint */}
      <rect
        x={-14}
        y={-106}
        width={26}
        height={244}
        rx={4}
        fill="#F8FAFC"
        stroke="#64748B"
        strokeWidth={1.6}
        strokeDasharray="5 4"
      />

      {/* Módulo Proyector de Puntos superior resaltado en Naranja Bermellón */}
      <rect
        x={-11}
        y={-190}
        width={35}
        height={44}
        rx={5}
        fill="rgba(234, 88, 12, 0.18)"
        stroke={BLUEPRINT_COLORS.orange}
        strokeWidth={2.4}
      />
      <circle cx={27} cy={-168} r={6.5} fill={BLUEPRINT_COLORS.orange} />

      {/* Cota inferior */}
      <text
        x={0}
        y={268}
        textAnchor="middle"
        fill={BLUEPRINT_COLORS.inkDark}
        fontFamily={BLUEPRINT_FONTS.mono}
        fontSize={20}
        fontWeight={700}
        letterSpacing="0.08em"
      >
        TRUEDEPTH
      </text>
    </g>
  );
};
