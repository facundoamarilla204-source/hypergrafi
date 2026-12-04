import React from "react";
import { BLUEPRINT_FONTS, FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * Helper matemático para generar una onda de pulso óptico (picos limpios tipo latido)
 * para la Escena 4.
 */
export const buildPulseWavePath = ({
  startX,
  endX,
  baseY,
  peakHeight,
  peaks = 4,
  progress = 1,
}: {
  startX: number;
  endX: number;
  baseY: number;
  peakHeight: number;
  peaks?: number;
  progress?: number;
}): { d: string; peakCoords: Array<{ x: number; y: number; t: number }> } => {
  const totalWidth = endX - startX;
  const segmentWidth = totalWidth / peaks;
  const steps = 160;
  const maxStep = Math.max(1, Math.floor(steps * Math.min(1, Math.max(0, progress))));
  const points: string[] = [];
  const peakCoords: Array<{ x: number; y: number; t: number }> = [];

  for (let p = 0; p < peaks; p++) {
    const peakT = (p + 0.5) / peaks;
    peakCoords.push({
      x: startX + peakT * totalWidth,
      y: baseY - peakHeight,
      t: peakT,
    });
  }

  for (let i = 0; i <= maxStep; i++) {
    const globalT = i / steps;
    const x = startX + globalT * totalWidth;
    const localPhase = ((globalT * totalWidth) % segmentWidth) / segmentWidth;

    // Forma amigable de pulso óptico: leve valle, pico principal limpio, pequeña onda dicrota
    let offset = 0;
    if (localPhase > 0.34 && localPhase < 0.43) {
      const u = (localPhase - 0.34) / 0.09;
      offset = Math.sin(u * Math.PI) * (peakHeight * 0.16);
    } else if (localPhase >= 0.43 && localPhase <= 0.57) {
      const u = (localPhase - 0.43) / 0.14;
      offset = -Math.sin(u * Math.PI) * peakHeight;
    } else if (localPhase > 0.57 && localPhase < 0.68) {
      const u = (localPhase - 0.57) / 0.11;
      offset = Math.sin(u * Math.PI) * (peakHeight * 0.22);
    } else if (localPhase >= 0.68 && localPhase < 0.82) {
      const u = (localPhase - 0.68) / 0.14;
      offset = -Math.sin(u * Math.PI) * (peakHeight * 0.24);
    }

    const y = baseY + offset;
    points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return { d: points.join(" "), peakCoords };
};

/**
 * 1. Corazón coral amigable y redondeado (reutilizable en pantalla y badges).
 */
export const FriendlyHeartSvg: React.FC<{
  size?: number;
  color?: string;
  scale?: number;
}> = ({ size = 96, color = FRIENDLY_COLORS.coral, scale = 1 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={{
      overflow: "visible",
      transform: `scale(${scale})`,
      transformOrigin: "center center",
    }}
  >
    <path
      d="M 50 86 C 47 86 14 64 14 38 C 14 23 25 14 37 14 C 44 14 48 18 50 22 C 52 18 56 14 63 14 C 75 14 86 23 86 38 C 86 64 53 86 50 86 Z"
      fill={color}
      stroke="#1E293B"
      strokeWidth={5.5}
      strokeLinejoin="round"
    />
    {/* Brillo simpático */}
    <path
      d="M 28 34 C 29 27 34 24 40 24"
      stroke="rgba(255, 255, 255, 0.55)"
      strokeWidth={5.5}
      strokeLinecap="round"
    />
  </svg>
);

/**
 * 2. Smartwatch redondeado sobre muñeca ilustrada limpia (Escena 1).
 */
export const SmartwatchOnWristSvg: React.FC<{
  bpm: number;
  heartScale: number;
  pulseGlow?: number;
  width?: number;
}> = ({ bpm, heartScale, pulseGlow = 0.25, width = 820 }) => {
  const height = width * 0.68;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 820 558"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra suave general */}
      <ellipse cx={410} cy={520} rx={270} ry={22} fill="rgba(15, 23, 42, 0.28)" />

      {/* Antebrazo / muñeca ilustrada limpia entrando desde la izquierda y derecha */}
      <g>
        {/* Muñeca base */}
        <rect
          x={20}
          y={204}
          width={780}
          height={162}
          rx={81}
          fill={FRIENDLY_COLORS.skinBase}
          stroke="#0F172A"
          strokeWidth={7}
        />
        {/* Sombra cálida inferior de la muñeca */}
        <path
          d="M 76 334 H 744 C 770 334 786 320 792 302 C 792 342 764 362 720 362 H 100 C 56 362 28 342 28 302 C 34 320 50 334 76 334 Z"
          fill={FRIENDLY_COLORS.skinShadow}
        />
        {/* Detalle amigable de puño / manga en el extremo izquierdo */}
        <rect
          x={-16}
          y={192}
          width={148}
          height={186}
          rx={38}
          fill={FRIENDLY_COLORS.skyBlue}
          stroke="#0F172A"
          strokeWidth={7}
        />
        <line
          x1={104}
          y1={216}
          x2={104}
          y2={354}
          stroke="rgba(255,255,255,0.38)"
          strokeWidth={6}
          strokeLinecap="round"
        />
      </g>

      {/* Correa superior e inferior del reloj abrazando la muñeca */}
      <rect
        x={338}
        y={144}
        width={144}
        height={282}
        rx={34}
        fill="#334155"
        stroke="#0F172A"
        strokeWidth={7}
      />
      {/* Rayitas sutiles en la correa */}
      <rect x={360} y={162} width={100} height={12} rx={6} fill="#475569" />
      <rect x={360} y={396} width={100} height={12} rx={6} fill="#475569" />

      {/* Corona / botón lateral derecho del reloj */}
      <rect
        x={556}
        y={224}
        width={26}
        height={64}
        rx={12}
        fill={FRIENDLY_COLORS.coral}
        stroke="#0F172A"
        strokeWidth={6}
      />
      <rect
        x={556}
        y={306}
        width={20}
        height={42}
        rx={10}
        fill="#64748B"
        stroke="#0F172A"
        strokeWidth={5.5}
      />

      {/* Caja principal redondeada del smartwatch */}
      <rect
        x={256}
        y={114}
        width={308}
        height={342}
        rx={76}
        fill="#475569"
        stroke="#0F172A"
        strokeWidth={8}
      />
      {/* Bisel interior */}
      <rect
        x={276}
        y={134}
        width={268}
        height={302}
        rx={58}
        fill="#0F172A"
      />
      {/* Reflejo sutil en la esquina de la pantalla */}
      <path
        d="M 308 166 C 322 152 346 150 368 150"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth={7}
        strokeLinecap="round"
      />

      {/* Halo coral suave detrás del corazón al latir */}
      <circle
        cx={410}
        cy={236}
        r={72 * heartScale}
        fill={FRIENDLY_COLORS.coral}
        opacity={pulseGlow}
      />

      {/* Corazón latiendo en pantalla */}
      <g transform={`translate(410, 236) scale(${heartScale}) translate(-46, -46)`}>
        <path
          d="M 46 80 C 43 80 12 60 12 36 C 12 22 22 13 34 13 C 40 13 44 17 46 21 C 48 17 52 13 58 13 C 70 13 80 22 80 36 C 80 60 49 80 46 80 Z"
          fill={FRIENDLY_COLORS.coral}
          stroke="#FFF9F0"
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path
          d="M 26 32 C 27 26 32 23 37 23"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      </g>

      {/* Número BPM grande y legible */}
      <text
        x={410}
        y={356}
        textAnchor="middle"
        fill={FRIENDLY_COLORS.textCream}
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={62}
        fontWeight={900}
      >
        {bpm}
      </text>
      <text
        x={410}
        y={394}
        textAnchor="middle"
        fill={FRIENDLY_COLORS.coral}
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={28}
        fontWeight={900}
        letterSpacing="0.08em"
      >
        BPM
      </text>
    </svg>
  );
};

/**
 * 3. Parte trasera del reloj con 2 emisores LED verdes encendidos proyectando haz sobre la piel (Escena 2).
 */
export const SmartwatchBackLedsSvg: React.FC<{
  ledPower: number; // 0..1
  beamPulse: number; // 0..1
  width?: number;
}> = ({ ledPower, beamPulse, width = 860 }) => {
  const height = width * 0.88;
  const beamOpacity = ledPower * (0.52 + beamPulse * 0.28);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 860 756"
      fill="none"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="greenLedBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={FRIENDLY_COLORS.mint} stopOpacity={0.85} />
          <stop offset="60%" stopColor={FRIENDLY_COLORS.mint} stopOpacity={0.36} />
          <stop offset="100%" stopColor={FRIENDLY_COLORS.mint} stopOpacity={0.05} />
        </linearGradient>
      </defs>

      {/* Parte trasera redondeada del smartwatch vista en perfil/ángulo amigable */}
      <g>
        {/* Correas laterales */}
        <rect
          x={132}
          y={114}
          width={140}
          height={92}
          rx={28}
          fill="#334155"
          stroke="#1E293B"
          strokeWidth={7}
        />
        <rect
          x={588}
          y={114}
          width={140}
          height={92}
          rx={28}
          fill="#334155"
          stroke="#1E293B"
          strokeWidth={7}
        />

        {/* Cuerpo principal trasero redondeado */}
        <rect
          x={224}
          y={46}
          width={412}
          height={224}
          rx={68}
          fill="#475569"
          stroke="#1E293B"
          strokeWidth={8}
        />

        {/* Placa trasera cerámica suave */}
        <rect
          x={268}
          y={74}
          width={324}
          height={168}
          rx={52}
          fill="#1E293B"
          stroke="#334155"
          strokeWidth={5}
        />

        {/* Domo inferior sobresaliente del módulo óptico */}
        <path
          d="M 318 268 H 542 C 534 304 494 318 430 318 C 366 318 326 304 318 268 Z"
          fill="#0F172A"
          stroke="#1E293B"
          strokeWidth={7}
          strokeLinejoin="round"
        />

        {/* 2 Emisores LED verdes brillantes */}
        {[364, 496].map((cx, idx) => (
          <g key={idx}>
            {ledPower > 0.05 ? (
              <circle
                cx={cx}
                cy={286}
                r={36 + beamPulse * 10}
                fill={FRIENDLY_COLORS.mint}
                opacity={ledPower * 0.32}
              />
            ) : null}
            <circle
              cx={cx}
              cy={286}
              r={21}
              fill={ledPower > 0.1 ? FRIENDLY_COLORS.mint : "#334155"}
              stroke="#FFF9F0"
              strokeWidth={4}
            />
            {ledPower > 0.1 ? (
              <circle cx={cx} cy={286} r={9} fill="#D1FAE5" opacity={ledPower} />
            ) : null}
          </g>
        ))}

        {/* Sensor óptico central entre los dos LEDs */}
        <rect
          x={412}
          y={268}
          width={36}
          height={34}
          rx={10}
          fill="#334155"
          stroke="#94A3B8"
          strokeWidth={3.5}
        />
        <circle cx={430} cy={285} r={8} fill={FRIENDLY_COLORS.skyBlue} opacity={0.85} />

        {/* Etiqueta limpia superior sobre el dorso */}
        <rect x={338} y={120} width={184} height={46} rx={23} fill="#334155" />
        <text
          x={430}
          y={151}
          textAnchor="middle"
          fill="#D1FAE5"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={24}
          fontWeight={900}
        >
          LED VERDE
        </text>
      </g>

      {/* Haces de luz verde proyectados sobre la piel */}
      {ledPower > 0.02 ? (
        <g opacity={beamOpacity}>
          <path
            d="M 346 302 L 222 570 L 452 570 L 382 302 Z"
            fill="url(#greenLedBeam)"
          />
          <path
            d="M 478 302 L 408 570 L 638 570 L 514 302 Z"
            fill="url(#greenLedBeam)"
          />
          {/* Rayitos punteados suaves bajando hacia los vasos */}
          <line
            x1={364}
            y1={322}
            x2={334}
            y2={562}
            stroke={FRIENDLY_COLORS.mint}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray="14 14"
          />
          <line
            x1={496}
            y1={322}
            x2={526}
            y2={562}
            stroke={FRIENDLY_COLORS.mint}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray="14 14"
          />
        </g>
      ) : null}

      {/* Piel de la muñeca abajo con vasos sanguíneos estilizados y amigables */}
      <g>
        {/* Capa de piel redondeada */}
        <rect
          x={84}
          y={492}
          width={692}
          height={216}
          rx={56}
          fill={FRIENDLY_COLORS.skinBase}
          stroke="#1E293B"
          strokeWidth={7}
        />
        {/* Capa subcutánea más cálida */}
        <rect
          x={106}
          y={558}
          width={648}
          height={128}
          rx={38}
          fill={FRIENDLY_COLORS.skinShadow}
        />

        {/* Halo verde sobre la superficie de la piel donde pega la luz */}
        {ledPower > 0.05 ? (
          <ellipse
            cx={430}
            cy={508}
            rx={186}
            ry={24}
            fill={FRIENDLY_COLORS.mint}
            opacity={ledPower * (0.4 + beamPulse * 0.2)}
          />
        ) : null}

        {/* Vaso sanguíneo limpio y amigable dentro de la piel */}
        <rect
          x={140}
          y={590}
          width={580}
          height={64}
          rx={32}
          fill={FRIENDLY_COLORS.coral}
          stroke="#1E293B"
          strokeWidth={6}
        />
        {/* Gotitas / ondas amigables dentro del vaso */}
        {[220, 340, 460, 580].map((x, idx) => (
          <ellipse
            key={idx}
            cx={x}
            cy={622}
            rx={26}
            ry={13}
            fill="#FFF9F0"
            opacity={0.35}
          />
        ))}

        {/* Etiquetas educativas limpias */}
        <rect x={122} y={504} width={114} height={38} rx={19} fill="#FFF9F0" stroke="#1E293B" strokeWidth={3.5} />
        <text
          x={179}
          y={530}
          textAnchor="middle"
          fill="#1E293B"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={21}
          fontWeight={900}
        >
          PIEL
        </text>
      </g>
    </svg>
  );
};

/**
 * 4. Ícono limpio de zapatilla deportiva corriendo (Escena 5: "135 BPM • Entrenando").
 */
export const RunningShoeIconSvg: React.FC<{ size?: number }> = ({ size = 92 }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none">
    {/* Líneas de velocidad */}
    <line x1={8} y1={46} x2={26} y2={46} stroke={FRIENDLY_COLORS.coral} strokeWidth={5.5} strokeLinecap="round" />
    <line x1={14} y1={62} x2={30} y2={62} stroke={FRIENDLY_COLORS.yellow} strokeWidth={5.5} strokeLinecap="round" />
    {/* Suela blanca gruesa */}
    <path
      d="M 28 74 H 96 C 102 74 104 84 96 86 H 26 C 20 86 20 74 28 74 Z"
      fill="#FFF9F0"
      stroke="#1E293B"
      strokeWidth={5}
      strokeLinejoin="round"
    />
    {/* Cuerpo de la zapatilla */}
    <path
      d="M 28 74 L 34 38 C 35 32 42 30 46 35 C 52 42 60 44 68 42 L 88 56 C 95 60 98 67 96 74 Z"
      fill={FRIENDLY_COLORS.coral}
      stroke="#1E293B"
      strokeWidth={5}
      strokeLinejoin="round"
    />
    {/* Detalle amarillo lateral */}
    <path
      d="M 44 62 L 66 54 L 74 64 L 46 68 Z"
      fill={FRIENDLY_COLORS.yellow}
    />
  </svg>
);

/**
 * 5. Pantalla frontal grande del smartwatch para Escena 5 (Reposo -> Entrenando).
 */
export const SmartwatchFrontCardSvg: React.FC<{
  bpm: number;
  heartScale: number;
  isTraining: boolean;
  width?: number;
}> = ({ bpm, heartScale, isTraining, width = 460 }) => {
  const height = width * 1.15;
  const accentColor = isTraining ? FRIENDLY_COLORS.coral : FRIENDLY_COLORS.mint;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 460 530"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Correa superior e inferior */}
      <rect x={144} y={6} width={172} height={74} rx={26} fill="#334155" stroke="#1E293B" strokeWidth={7} />
      <rect x={144} y={450} width={172} height={74} rx={26} fill="#334155" stroke="#1E293B" strokeWidth={7} />

      {/* Corona lateral */}
      <rect x={410} y={168} width={28} height={76} rx={12} fill={accentColor} stroke="#1E293B" strokeWidth={6} />
      <rect x={410} y={266} width={22} height={48} rx={10} fill="#64748B" stroke="#1E293B" strokeWidth={5.5} />

      {/* Caja del reloj */}
      <rect
        x={44}
        y={56}
        width={372}
        height={418}
        rx={88}
        fill="#475569"
        stroke="#1E293B"
        strokeWidth={8}
      />
      {/* Pantalla oscura */}
      <rect
        x={68}
        y={80}
        width={324}
        height={370}
        rx={68}
        fill="#0F172A"
      />

      {/* Anillo de progreso/energía en la pantalla */}
      <circle
        cx={230}
        cy={218}
        r={96}
        stroke="rgba(255,255,255,0.12)"
        strokeWidth={12}
      />
      <circle
        cx={230}
        cy={218}
        r={96}
        stroke={accentColor}
        strokeWidth={12}
        strokeLinecap="round"
        strokeDasharray={isTraining ? "490 120" : "320 290"}
        transform="rotate(-90 230 218)"
      />

      {/* Halo del corazón */}
      <circle
        cx={230}
        cy={218}
        r={64 * heartScale}
        fill={FRIENDLY_COLORS.coral}
        opacity={isTraining ? 0.34 : 0.22}
      />

      {/* Corazón central */}
      <g transform={`translate(230, 218) scale(${heartScale}) translate(-46, -46)`}>
        <path
          d="M 46 80 C 43 80 12 60 12 36 C 12 22 22 13 34 13 C 40 13 44 17 46 21 C 48 17 52 13 58 13 C 70 13 80 22 80 36 C 80 60 49 80 46 80 Z"
          fill={FRIENDLY_COLORS.coral}
          stroke="#FFF9F0"
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path
          d="M 26 32 C 27 26 32 23 37 23"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      </g>

      {/* Valor BPM en pantalla */}
      <text
        x={230}
        y={382}
        textAnchor="middle"
        fill={FRIENDLY_COLORS.textCream}
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={74}
        fontWeight={900}
      >
        {bpm}
      </text>
      <text
        x={230}
        y={420}
        textAnchor="middle"
        fill={accentColor}
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={28}
        fontWeight={900}
        letterSpacing="0.08em"
      >
        BPM
      </text>
    </svg>
  );
};
