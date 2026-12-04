import React from "react";
import { interpolate } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * 1. Celular redondeado amigable mostrando una ruta de mapa que pasa de verde menta a rojo/coral (Escena 1).
 */
export const MapsPhoneRouteSvg: React.FC<{
  redProgress: number; // 0 = ruta verde menta, 1 = tramo principal pintado en rojo/coral
  carProgress: number; // 0..1 avance del marcador sobre la ruta
  width?: number;
}> = ({ redProgress, carProgress, width = 440 }) => {
  const height = Math.round(width * 1.56);

  // Interpolación de color de verde menta (#10B981) a coral (#FF6B4A)
  const routeColor =
    redProgress > 0.45 ? FRIENDLY_COLORS.coral : FRIENDLY_COLORS.mint;

  // Posición aproximada del marcador sobre la ruta curva
  const markerY = interpolate(carProgress, [0, 1], [470, 225]);
  const markerX =
    carProgress < 0.5
      ? interpolate(carProgress, [0, 0.5], [150, 238])
      : interpolate(carProgress, [0.5, 1], [238, 285]);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 440 686"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra suave bajo el teléfono */}
      <ellipse cx={220} cy={656} rx={155} ry={22} fill="rgba(15, 23, 42, 0.32)" />

      {/* Cuerpo del smartphone redondeado */}
      <rect
        x={38}
        y={22}
        width={364}
        height={620}
        rx={58}
        fill="#334155"
        stroke="#0F172A"
        strokeWidth={8}
      />

      {/* Pantalla limpia crema/mapa */}
      <rect
        x={58}
        y={42}
        width={324}
        height={580}
        rx={44}
        fill="#F8FAFC"
        stroke="#0F172A"
        strokeWidth={4}
      />

      {/* Isla superior */}
      <rect x={165} y={58} width={110} height={22} rx={11} fill="#1E293B" />

      {/* Bloques de manzanas del mapa */}
      <rect x={80} y={108} width={116} height={110} rx={20} fill="#E2E8F0" />
      <rect x={224} y={108} width={136} height={82} rx={20} fill="#DCFCE7" />
      <rect x={80} y={244} width={96} height={138} rx={20} fill="#E2E8F0" />
      <rect x={256} y={286} width={104} height={140} rx={20} fill="#E2E8F0" />
      <rect x={80} y={408} width={120} height={106} rx={20} fill="#DBEAFE" />
      <rect x={226} y={452} width={134} height={62} rx={18} fill="#E2E8F0" />

      {/* Calles secundarias limpias */}
      <path
        d="M 80 230 H 360 M 210 108 V 514"
        stroke="#CBD5E1"
        strokeWidth={18}
        strokeLinecap="round"
      />

      {/* Ruta base verde menta */}
      <path
        d="M 140 500 C 145 410 238 400 238 330 C 238 258 286 242 292 162"
        stroke={FRIENDLY_COLORS.mint}
        strokeWidth={22}
        strokeLinecap="round"
        fill="none"
      />

      {/* Tramo que se tiñe de coral/rojo al aparecer el tráfico */}
      <path
        d="M 140 500 C 145 410 238 400 238 330 C 238 258 286 242 292 162"
        stroke={FRIENDLY_COLORS.coral}
        strokeWidth={22}
        strokeLinecap="round"
        fill="none"
        strokeDasharray="430"
        strokeDashoffset={interpolate(redProgress, [0, 1], [430, 65])}
      />

      {/* Línea punteada central de dirección */}
      <path
        d="M 140 500 C 145 410 238 400 238 330 C 238 258 286 242 292 162"
        stroke="#FFFFFF"
        strokeWidth={4}
        strokeDasharray="10 14"
        strokeLinecap="round"
        opacity={0.75}
      />

      {/* Pin de destino */}
      <g transform="translate(292, 134)">
        <path
          d="M 0 32 C -14 18 -20 8 -20 -4 C -20 -16 -11 -25 0 -25 C 11 -25 20 -16 20 -4 C 20 8 14 18 0 32 Z"
          fill={routeColor}
          stroke="#1E293B"
          strokeWidth={4}
        />
        <circle cx={0} cy={-4} r={7} fill="#FFFFFF" />
      </g>

      {/* Marcador de ubicación del usuario */}
      <g transform={`translate(${markerX}, ${markerY})`}>
        <circle cx={0} cy={0} r={22} fill="rgba(59, 130, 246, 0.25)" />
        <circle
          cx={0}
          cy={0}
          r={13}
          fill={FRIENDLY_COLORS.skyBlue}
          stroke="#FFFFFF"
          strokeWidth={4}
        />
      </g>

      {/* Barra inferior de navegación dentro de la app */}
      <rect
        x={78}
        y={534}
        width={284}
        height={64}
        rx={22}
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth={3}
      />
      <circle cx={114} cy={566} r={14} fill={routeColor} />
      <rect x={142} y={553} width={120} height={11} rx={5.5} fill="#1E293B" />
      <rect x={142} y={572} width={82} height={9} rx={4.5} fill="#94A3B8" />
    </svg>
  );
};

/**
 * 2. Ícono amigable de cámara de seguridad tachada ("Sin cámaras ❌") para Escena 1.
 */
export const CrossedSecurityCameraSvg: React.FC<{
  size?: number;
}> = ({ size = 156 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 160 160"
    fill="none"
    style={{ overflow: "visible" }}
  >
    <circle
      cx={80}
      cy={80}
      r={70}
      fill={FRIENDLY_COLORS.surfaceNightCard}
      stroke={FRIENDLY_COLORS.borderNight}
      strokeWidth={5}
    />
    {/* Soporte de cámara */}
    <path
      d="M 42 104 H 66 L 74 86"
      stroke="#CBD5E1"
      strokeWidth={7}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Cuerpo de cámara redondeado */}
    <g transform="rotate(-18 82 72)">
      <rect
        x={44}
        y={54}
        width={72}
        height={38}
        rx={12}
        fill="#E2E8F0"
        stroke="#0F172A"
        strokeWidth={4}
      />
      <rect
        x={114}
        y={60}
        width={14}
        height={26}
        rx={5}
        fill="#94A3B8"
        stroke="#0F172A"
        strokeWidth={4}
      />
      <circle cx={68} cy={73} r={7} fill={FRIENDLY_COLORS.skyBlue} />
    </g>
    {/* Tachado coral */}
    <line
      x1={32}
      y1={128}
      x2={128}
      y2={32}
      stroke={FRIENDLY_COLORS.coral}
      strokeWidth={12}
      strokeLinecap="round"
    />
  </svg>
);

/**
 * 3. Autito geométrico redondeado en vista aérea + mini celular con ondas (Escena 2).
 */
export const TopDownCarWithPhoneSvg: React.FC<{
  color: string;
  waveProgress: number; // 0..1 pulso de señal hacia la nube
  width?: number;
}> = ({ color, waveProgress, width = 104 }) => {
  const height = Math.round(width * 1.45);
  const waveOpacity = interpolate(waveProgress, [0, 0.25, 1], [0, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const waveLift = interpolate(waveProgress, [0, 1], [0, -18]);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 110 160"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra del auto */}
      <rect x={19} y={56} width={76} height={96} rx={24} fill="rgba(15, 23, 42, 0.14)" />

      {/* Carrocería redondeada */}
      <rect
        x={16}
        y={50}
        width={78}
        height={98}
        rx={26}
        fill={color}
        stroke="#1E293B"
        strokeWidth={5}
      />

      {/* Parabrisas delantero */}
      <rect x={26} y={66} width={58} height={24} rx={10} fill="#1E293B" opacity={0.85} />
      {/* Luneta trasera */}
      <rect x={28} y={116} width={54} height={18} rx={8} fill="#1E293B" opacity={0.75} />
      {/* Techo */}
      <rect x={30} y={88} width={50} height={30} rx={10} fill="#FFFFFF" opacity={0.32} />

      {/* Luces delanteras */}
      <circle cx={30} cy={55} r={5} fill="#FEF08A" />
      <circle cx={80} cy={55} r={5} fill="#FEF08A" />

      {/* Mini celular flotante arriba del auto */}
      <g transform="translate(37, 6)">
        <rect
          x={0}
          y={0}
          width={36}
          height={54}
          rx={10}
          fill="#1E293B"
          stroke="#FFFFFF"
          strokeWidth={3.5}
        />
        <rect x={5} y={7} width={26} height={38} rx={6} fill={FRIENDLY_COLORS.skyBlue} />
        <circle cx={18} cy={26} r={5} fill="#FFFFFF" />
      </g>

      {/* Ondas suaves hacia arriba */}
      <g transform={`translate(55, ${4 + waveLift})`} opacity={waveOpacity}>
        <path
          d="M -14 -4 Q 0 -16 14 -4"
          stroke={FRIENDLY_COLORS.skyBlue}
          strokeWidth={4.5}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M -24 -14 Q 0 -30 24 -14"
          stroke={FRIENDLY_COLORS.skyBlue}
          strokeWidth={4.5}
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
};

/**
 * 4. Nube central de datos anónimos con candado (Escena 2).
 */
export const AnonymousCloudSvg: React.FC<{
  pulse?: number;
  width?: number;
}> = ({ pulse = 1, width = 540 }) => {
  const height = Math.round(width * 0.46);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 560 258"
      fill="none"
      style={{ overflow: "visible", transform: `scale(${pulse})` }}
    >
      {/* Nube geométrica amigable bien amplia para alojar el texto con aire */}
      <path
        d="M 108 214 H 452 C 498 214 532 182 532 140 C 532 102 503 72 465 67 C 451 31 415 10 370 10 C 330 10 296 29 280 59 C 266 50 248 45 228 45 C 181 45 144 77 140 118 C 102 120 74 144 74 174 C 74 198 88 214 108 214 Z"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth={6}
        strokeLinejoin="round"
      />

      {/* Sombra interior sutil */}
      <path
        d="M 118 199 H 462"
        stroke="#DBEAFE"
        strokeWidth={10}
        strokeLinecap="round"
      />

      {/* Candado menta arriba/centro */}
      <g transform="translate(296, 84)">
        <path
          d="M -16 0 V -14 C -16 -24 -9 -31 0 -31 C 9 -31 16 -24 16 -14 V 0"
          stroke="#1E293B"
          strokeWidth={6}
          strokeLinecap="round"
          fill="none"
        />
        <rect
          x={-24}
          y={-2}
          width={48}
          height={38}
          rx={12}
          fill={FRIENDLY_COLORS.mint}
          stroke="#1E293B"
          strokeWidth={5}
        />
        <circle cx={0} cy={16} r={5} fill="#FFFFFF" />
      </g>

      {/* Etiqueta interior centrada con margen holgado */}
      <text
        x={302}
        y={166}
        textAnchor="middle"
        fill={FRIENDLY_COLORS.textNavy}
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={29}
        fontWeight={900}
      >
        Datos 100% anónimos 🔒
      </text>
    </svg>
  );
};
