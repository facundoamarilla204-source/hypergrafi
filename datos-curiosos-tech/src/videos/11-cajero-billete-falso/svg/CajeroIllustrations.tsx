import React from "react";
import { BLUEPRINT_FONTS, FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * Billete ilustrado amigable en verde menta (#10B981) con borde oscuro redondeado.
 * Reutilizable en Escena 1 (entrando al cajero), Escena 2 (túnel de rodillos),
 * Escena 3 (UV + marca de agua) y Escena 4 (hilo de seguridad + tinta magnética).
 */
export const BanknoteSvg: React.FC<{
  width?: number;
  height?: number;
  showUvMarks?: number; // 0..1 intensidad de marcas UV ocultas
  highlightSecurityThread?: number; // 0..1 resplandor del hilo de seguridad
  highlightMagneticInk?: number; // 0..1 resplandor de tinta magnética
}> = ({
  width = 460,
  height = 220,
  showUvMarks = 0,
  highlightSecurityThread = 0,
  highlightMagneticInk = 0,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 460 220"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra suave */}
      <rect
        x={10}
        y={16}
        width={440}
        height={196}
        rx={26}
        fill="rgba(15, 23, 42, 0.14)"
      />

      {/* Base del billete */}
      <rect
        x={6}
        y={6}
        width={444}
        height={200}
        rx={24}
        fill="#D1FAE5"
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={6}
      />

      {/* Marco interno decorativo */}
      <rect
        x={22}
        y={22}
        width={412}
        height={168}
        rx={16}
        fill="#A7F3D0"
        stroke={FRIENDLY_COLORS.mint}
        strokeWidth={4}
      />

      {/* Esquinas redondeadas decorativas */}
      <circle cx={46} cy={46} r={10} fill={FRIENDLY_COLORS.mint} opacity={0.55} />
      <circle cx={410} cy={46} r={10} fill={FRIENDLY_COLORS.mint} opacity={0.55} />
      <circle cx={46} cy={166} r={10} fill={FRIENDLY_COLORS.mint} opacity={0.55} />
      <circle cx={410} cy={166} r={10} fill={FRIENDLY_COLORS.mint} opacity={0.55} />

      {/* Óvalo central con símbolo "$" */}
      <ellipse
        cx={228}
        cy={106}
        rx={62}
        ry={56}
        fill={FRIENDLY_COLORS.mint}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={5}
      />
      <text
        x={228}
        y={128}
        textAnchor="middle"
        fill="#FFF9F0"
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={66}
        fontWeight={900}
      >
        $
      </text>

      {/* Número de serie / tinta magnética en zona izquierda y derecha */}
      <rect
        x={44}
        y={84}
        width={88}
        height={44}
        rx={12}
        fill={
          highlightMagneticInk > 0.05
            ? FRIENDLY_COLORS.coral
            : "#6EE7B7"
        }
        fillOpacity={0.35 + highlightMagneticInk * 0.55}
        stroke={
          highlightMagneticInk > 0.05
            ? FRIENDLY_COLORS.coral
            : FRIENDLY_COLORS.mint
        }
        strokeWidth={highlightMagneticInk > 0.05 ? 4 : 2.5}
      />
      <text
        x={88}
        y={114}
        textAnchor="middle"
        fill={
          highlightMagneticInk > 0.25 ? "#FFFFFF" : FRIENDLY_COLORS.textNavy
        }
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={24}
        fontWeight={900}
      >
        100
      </text>

      {/* Banda vertical: Hilo de seguridad metalizado */}
      <g>
        {highlightSecurityThread > 0.05 ? (
          <rect
            x={324}
            y={14}
            width={28}
            height={184}
            rx={10}
            fill={FRIENDLY_COLORS.coral}
            opacity={highlightSecurityThread * 0.32}
          />
        ) : null}
        <rect
          x={331}
          y={20}
          width={14}
          height={172}
          rx={6}
          fill={
            highlightSecurityThread > 0.1
              ? FRIENDLY_COLORS.coral
              : "#475569"
          }
          stroke={FRIENDLY_COLORS.textNavy}
          strokeWidth={3}
        />
        {/* Destellos metálicos segmentados dentro del hilo */}
        {[38, 72, 106, 140, 170].map((cy, idx) => (
          <rect
            key={idx}
            x={334}
            y={cy - 6}
            width={8}
            height={12}
            rx={3}
            fill="#FFF9F0"
            opacity={0.55 + highlightSecurityThread * 0.45}
          />
        ))}
      </g>

      {/* Número secundario a la derecha */}
      <text
        x={392}
        y={114}
        textAnchor="middle"
        fill={FRIENDLY_COLORS.textNavy}
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={24}
        fontWeight={900}
        opacity={0.75}
      >
        100
      </text>

      {/* Marcas ocultas UV (se revelan en Escena 3 bajo luz azul/violeta) */}
      {showUvMarks > 0.01 ? (
        <g opacity={showUvMarks}>
          {/* Marca de agua brillante */}
          <circle
            cx={126}
            cy={106}
            r={34}
            fill="rgba(59, 130, 246, 0.24)"
            stroke="#60A5FA"
            strokeWidth={4}
            strokeDasharray="8 6"
          />
          <path
            d="M 126 84 L 132 99 L 148 100 L 136 110 L 140 125 L 126 117 L 112 125 L 116 110 L 104 100 L 120 99 Z"
            fill="#93C5FD"
            stroke="#3B82F6"
            strokeWidth={2.5}
          />
          {/* Fibrillas fluorescentes UV */}
          <path
            d="M 64 52 Q 82 44 96 58"
            stroke="#A78BFA"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d="M 284 48 Q 302 60 314 44"
            stroke="#38BDF8"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d="M 294 156 Q 312 146 322 162"
            stroke="#FBBF24"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d="M 164 162 Q 182 150 198 164"
            stroke="#A78BFA"
            strokeWidth={5}
            strokeLinecap="round"
          />
          {/* Sello UV "OK" */}
          <rect
            x={358}
            y={54}
            width={58}
            height={30}
            rx={10}
            fill="rgba(59, 130, 246, 0.32)"
            stroke="#60A5FA"
            strokeWidth={3}
          />
          <text
            x={387}
            y={76}
            textAnchor="middle"
            fill="#EFF6FF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={18}
            fontWeight={900}
          >
            UV
          </text>
        </g>
      ) : null}
    </svg>
  );
};

/**
 * Cajero automático limpio y redondeado para Escena 1.
 * Incluye visor superior con cronómetro "1.8s ⚡", teclado simple y ranura que traga el billete.
 */
export const AtmMachineSvg: React.FC<{
  width?: number;
  timerText: string;
  screenGlow?: number; // 0..1
  billInsertProgress?: number; // 0 = afuera abajo, 1 = completamente tragado
}> = ({
  width = 430,
  timerText,
  screenGlow = 0,
  billInsertProgress = 0,
}) => {
  const height = Math.round(width * 1.24);
  // Posición vertical del billete vertical entrando por la ranura
  const billY = 398 - billInsertProgress * 126;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 430 534"
      fill="none"
      style={{ overflow: "visible" }}
    >
      <defs>
        <clipPath id="atm-bill-slot-clip">
          <rect x={115} y={372} width={200} height={175} />
        </clipPath>
      </defs>

      {/* Cuerpo principal del cajero */}
      <rect
        x={24}
        y={14}
        width={382}
        height={464}
        rx={44}
        fill={FRIENDLY_COLORS.surfaceNightCard}
        stroke="#FFF9F0"
        strokeWidth={7}
      />

      {/* Cabecera decorativa con marca ATM */}
      <rect
        x={54}
        y={40}
        width={322}
        height={50}
        rx={18}
        fill="#0F172A"
      />
      <circle cx={84} cy={65} r={9} fill={FRIENDLY_COLORS.mint} />
      <circle cx={112} cy={65} r={9} fill={FRIENDLY_COLORS.yellow} />
      <text
        x={230}
        y={74}
        textAnchor="middle"
        fill={FRIENDLY_COLORS.textCream}
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={24}
        fontWeight={900}
        letterSpacing="0.14em"
      >
        CAJERO
      </text>

      {/* Visor / Pantalla rápida con cronómetro */}
      <rect
        x={54}
        y={110}
        width={322}
        height={160}
        rx={26}
        fill="#0F172A"
        stroke={
          screenGlow > 0.2 ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.borderNight
        }
        strokeWidth={6}
      />

      {/* Resplandor interior del visor */}
      <rect
        x={64}
        y={120}
        width={302}
        height={140}
        rx={20}
        fill={FRIENDLY_COLORS.mint}
        opacity={0.08 + screenGlow * 0.14}
      />

      {/* Texto superior del visor */}
      <text
        x={215}
        y={158}
        textAnchor="middle"
        fill={FRIENDLY_COLORS.textNightMuted}
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={20}
        fontWeight={800}
      >
        ESCANEANDO BILLETE
      </text>

      {/* Cronómetro grande */}
      <text
        x={215}
        y={224}
        textAnchor="middle"
        fill={FRIENDLY_COLORS.mint}
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={56}
        fontWeight={900}
      >
        {timerText}
      </text>

      {/* Teclado minimalista */}
      {[0, 1, 2, 3].map((col) => (
        <rect
          key={col}
          x={68 + col * 78}
          y={294}
          width={58}
          height={26}
          rx={10}
          fill="#3E4F69"
        />
      ))}

      {/* Ranura de billetes */}
      <rect
        x={88}
        y={346}
        width={254}
        height={40}
        rx={16}
        fill="#0F172A"
        stroke={FRIENDLY_COLORS.mint}
        strokeWidth={4}
      />
      <rect x={112} y={362} width={206} height={10} rx={5} fill="#020617" />

      {/* Billete verde menta siendo tragado hacia adentro de la ranura */}
      <g clipPath="url(#atm-bill-slot-clip)">
        <g transform={`translate(143, ${billY})`}>
          <rect
            x={0}
            y={0}
            width={144}
            height={146}
            rx={16}
            fill={FRIENDLY_COLORS.mint}
            stroke="#FFF9F0"
            strokeWidth={5}
          />
          <rect
            x={14}
            y={14}
            width={116}
            height={118}
            rx={10}
            fill="#34D399"
          />
          <circle
            cx={72}
            cy={74}
            r={30}
            fill="#065F46"
            opacity={0.35}
          />
          <text
            x={72}
            y={88}
            textAnchor="middle"
            fill="#FFF9F0"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={44}
            fontWeight={900}
          >
            $
          </text>
        </g>
      </g>

      {/* Borde inferior de la ranura superpuesto para sensación de profundidad */}
      <rect
        x={104}
        y={356}
        width={222}
        height={10}
        rx={5}
        fill="#1E293B"
      />
    </svg>
  );
};

/**
 * Rodillo amigable giratorio para el túnel interno (Escena 2).
 */
export const RollerWheelSvg: React.FC<{
  cx: number;
  cy: number;
  r?: number;
  rotationDeg: number;
  accent?: string;
}> = ({
  cx,
  cy,
  r = 34,
  rotationDeg,
  accent = FRIENDLY_COLORS.skyBlue,
}) => {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotationDeg})`}>
      <circle
        cx={0}
        cy={0}
        r={r}
        fill={FRIENDLY_COLORS.surfaceWhite}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={5}
      />
      <circle cx={0} cy={0} r={r - 12} fill={accent} opacity={0.22} />
      <line
        x1={-r + 10}
        y1={0}
        x2={r - 10}
        y2={0}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
      <line
        x1={0}
        y1={-r + 10}
        x2={0}
        y2={r - 10}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
      <circle cx={0} cy={0} r={9} fill={accent} stroke={FRIENDLY_COLORS.textNavy} strokeWidth={3.5} />
    </g>
  );
};
