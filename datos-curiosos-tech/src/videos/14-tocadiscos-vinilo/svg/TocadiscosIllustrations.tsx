import React from "react";
import { BLUEPRINT_FONTS, FRIENDLY_COLORS } from "../../../theme/tokens";

const INK = FRIENDLY_COLORS.textNavy;

/**
 * Tocadiscos minimalista y redondeado con plato giratorio, etiqueta coral,
 * brazo móvil y notas musicales / ondas amarillas cuando apoya la aguja.
 */
export const FriendlyTurntableSvg: React.FC<{
  width?: number;
  spinDeg: number;
  armAngleDeg: number; // ~ -18 en reposo, ~ 16 apoyado en el disco
  playingProgress: number; // 0 a 1 cuando la aguja ya tocó el disco
  pulsePhase: number;
}> = ({ width = 620, spinDeg, armAngleDeg, playingProgress, pulsePhase }) => {
  const height = Math.round((width * 480) / 620);
  const noteFloat1 = Math.sin(pulsePhase * 1.1) * 10;
  const noteFloat2 = Math.cos(pulsePhase * 0.9 + 1) * 12;
  const waveScale = 0.92 + 0.14 * Math.sin(pulsePhase * 1.6);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 620 480"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra base suave */}
      <ellipse cx="310" cy="442" rx="258" ry="22" fill="rgba(15, 23, 42, 0.34)" />

      {/* Base redondeada del tocadiscos */}
      <rect
        x="48"
        y="86"
        width="524"
        height="346"
        rx="44"
        fill={FRIENDLY_COLORS.bgCream}
        stroke={INK}
        strokeWidth="8"
      />
      {/* Borde inferior de volumen 3D sutil */}
      <path
        d="M 56 392 C 56 416 74 428 96 428 H 524 C 546 428 564 416 564 392 V 378 H 56 V 392 Z"
        fill="#F3E8D8"
      />

      {/* Patitas de goma */}
      <rect x="92" y="426" width="52" height="16" rx="8" fill={INK} />
      <rect x="476" y="426" width="52" height="16" rx="8" fill={INK} />

      {/* Plato metálico base */}
      <circle
        cx="256"
        cy="256"
        r="146"
        fill="#CBD5E1"
        stroke={INK}
        strokeWidth="7"
      />

      {/* Disco de vinilo giratorio */}
      <g transform={`rotate(${spinDeg} 256 256)`}>
        <circle
          cx="256"
          cy="256"
          r="136"
          fill="#0F172A"
          stroke={INK}
          strokeWidth="6"
        />
        {/* Surcos sutiles */}
        <circle
          cx="256"
          cy="256"
          r="120"
          stroke="#334155"
          strokeWidth="2.5"
          strokeDasharray="18 10"
        />
        <circle
          cx="256"
          cy="256"
          r="102"
          stroke="#334155"
          strokeWidth="2.5"
          strokeDasharray="24 14"
        />
        <circle
          cx="256"
          cy="256"
          r="84"
          stroke="#334155"
          strokeWidth="2.5"
          strokeDasharray="14 10"
        />
        <circle cx="256" cy="256" r="68" stroke="#334155" strokeWidth="2" />

        {/* Brillo diagonal del vinilo */}
        <path
          d="M 162 178 A 118 118 0 0 1 244 138"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 278 372 A 118 118 0 0 0 350 328"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Etiqueta central en coral (#FF6B4A) */}
        <circle
          cx="256"
          cy="256"
          r="50"
          fill={FRIENDLY_COLORS.coral}
          stroke={INK}
          strokeWidth="6"
        />
        <circle
          cx="256"
          cy="256"
          r="34"
          stroke="#FFF9F0"
          strokeWidth="3"
          strokeDasharray="10 7"
          opacity="0.7"
        />
        {/* Marca visual para percibir bien el giro */}
        <circle cx="256" cy="224" r="5" fill="#FFF9F0" />
        {/* Eje metálico central */}
        <circle
          cx="256"
          cy="256"
          r="10"
          fill={FRIENDLY_COLORS.bgCream}
          stroke={INK}
          strokeWidth="5"
        />
      </g>

      {/* Controles minimalistas del costado derecho */}
      <circle
        cx="512"
        cy="366"
        r="22"
        fill={playingProgress > 0.1 ? FRIENDLY_COLORS.mint : "#CBD5E1"}
        stroke={INK}
        strokeWidth="6"
      />
      <circle cx="512" cy="366" r="7" fill="#FFF9F0" />

      <rect
        x="434"
        y="348"
        width="46"
        height="34"
        rx="12"
        fill={FRIENDLY_COLORS.yellow}
        stroke={INK}
        strokeWidth="5"
      />
      <text
        x="457"
        y="371"
        textAnchor="middle"
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize="16"
        fontWeight="900"
        fill={INK}
      >
        33
      </text>

      {/* Base giratoria del brazo (pivote) */}
      <circle
        cx="496"
        cy="152"
        r="34"
        fill="#E2E8F0"
        stroke={INK}
        strokeWidth="7"
      />
      <circle cx="496" cy="152" r="15" fill={INK} />

      {/* Brazo del tocadiscos rotando desde su pivote (496, 152) */}
      <g transform={`rotate(${armAngleDeg} 496 152)`}>
        {/* Contrapeso trasero */}
        <rect
          x="484"
          y="108"
          width="24"
          height="24"
          rx="8"
          fill="#64748B"
          stroke={INK}
          strokeWidth="5"
        />
        {/* Tubo metálico del brazo */}
        <path
          d="M 496 152 L 496 276 Q 496 300 472 316 L 444 334"
          stroke="#94A3B8"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 496 152 L 496 276 Q 496 300 472 316 L 444 334"
          stroke={INK}
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.18"
        />
        <path
          d="M 496 152 L 496 276 Q 496 300 472 316 L 444 334"
          stroke="#E2E8F0"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Cápsula / cabezal del brazo */}
        <g transform="translate(432, 336) rotate(32)">
          <rect
            x="-18"
            y="-12"
            width="36"
            height="42"
            rx="10"
            fill={FRIENDLY_COLORS.coral}
            stroke={INK}
            strokeWidth="5"
          />
          <circle cx="0" cy="24" r="5" fill={FRIENDLY_COLORS.yellow} />
        </g>
      </g>

      {/* Ondas y notas musicales amarillas al apoyar la aguja */}
      {playingProgress > 0.02 ? (
        <g opacity={playingProgress}>
          {/* Ondas concéntricas cerca del punto de apoyo */}
          <g transform={`translate(358, 294) scale(${waveScale})`}>
            <path
              d="M -16 -36 A 40 40 0 0 1 28 -18"
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M -28 -58 A 66 66 0 0 1 48 -28"
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.75"
            />
          </g>

          {/* Nota musical 1 (corchea doble) */}
          <g transform={`translate(110, ${52 + noteFloat1}) rotate(-10)`}>
            <circle
              cx="14"
              cy="44"
              r="12"
              fill={FRIENDLY_COLORS.yellow}
              stroke={INK}
              strokeWidth="4.5"
            />
            <circle
              cx="50"
              cy="36"
              r="12"
              fill={FRIENDLY_COLORS.yellow}
              stroke={INK}
              strokeWidth="4.5"
            />
            <path
              d="M 24 42 V 8 L 60 0 V 34"
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Nota musical 2 */}
          <g transform={`translate(356, ${30 + noteFloat2}) rotate(12)`}>
            <circle
              cx="14"
              cy="44"
              r="12"
              fill={FRIENDLY_COLORS.yellow}
              stroke={INK}
              strokeWidth="4.5"
            />
            <path
              d="M 24 42 V 6 C 38 6 48 16 48 26"
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Destellos amarillos */}
          <circle cx="298" cy="48" r="7" fill={FRIENDLY_COLORS.yellow} />
          <circle cx="436" cy="64" r="6" fill={FRIENDLY_COLORS.yellow} />
        </g>
      ) : null}
    </svg>
  );
};

/**
 * Escena 2: Borde del vinilo negro + lupa circular amigable haciendo zoom
 * a los surcos paralelos en espiral con recorrido de ~500 metros.
 */
export const VinylMagnifierSvg: React.FC<{
  width?: number;
  zoomProgress: number; // 0 a 1
  travelProgress: number; // 0 a 1 (recorrido de afuera hacia adentro)
}> = ({ width = 760, zoomProgress, travelProgress }) => {
  const height = Math.round((width * 540) / 760);
  const dotX = 468 - travelProgress * 158;
  const dotY = 232 + Math.sin(travelProgress * Math.PI * 3) * 14;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 760 540"
      fill="none"
      style={{ overflow: "visible" }}
    >
      <defs>
        <clipPath id="vinylLoupeClip">
          <circle cx="438" cy="238" r="158" />
        </clipPath>
      </defs>

      {/* Arco grande del disco de vinilo a la izquierda/abajo */}
      <g>
        <circle
          cx="118"
          cy="345"
          r="280"
          fill="#0F172A"
          stroke={INK}
          strokeWidth="8"
        />
        {[254, 232, 210, 188, 166, 144, 122].map((r, i) => (
          <circle
            key={r}
            cx="118"
            cy="345"
            r={r}
            stroke={i % 2 === 0 ? "#334155" : "#475569"}
            strokeWidth="3"
          />
        ))}
        {/* Etiqueta coral asomando en la esquina inferior izquierda */}
        <circle
          cx="118"
          cy="345"
          r="92"
          fill={FRIENDLY_COLORS.coral}
          stroke={INK}
          strokeWidth="6"
        />
        <circle
          cx="118"
          cy="345"
          r="20"
          fill={FRIENDLY_COLORS.bgCream}
          stroke={INK}
          strokeWidth="5"
        />
      </g>

      {/* Cono suave de aumento desde el borde del vinilo hacia la lupa */}
      <path
        d="M 282 268 L 320 120 L 320 356 Z"
        fill={FRIENDLY_COLORS.skyBlue}
        opacity={0.14 * zoomProgress}
      />

      {/* Mango de la lupa */}
      <g
        transform={`translate(${(1 - zoomProgress) * 30}, ${(1 - zoomProgress) * 24})`}
        opacity={zoomProgress}
      >
        <path
          d="M 548 352 L 648 456"
          stroke={INK}
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M 548 352 L 648 456"
          stroke={FRIENDLY_COLORS.skyBlue}
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M 564 368 L 634 440"
          stroke="#93C5FD"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Lente circular con zoom extremo de los surcos */}
        <circle
          cx="438"
          cy="238"
          r="164"
          fill="#0F172A"
          stroke={INK}
          strokeWidth="12"
        />

        <g clipPath="url(#vinylLoupeClip)">
          {/* Fondo oscuro del vinilo ampliado */}
          <rect x="275" y="75" width="326" height="326" fill="#111827" />

          {/* Líneas paralelas de la espiral vistas de cerca */}
          {[-120, -90, -60, -30, 0, 30, 60, 90, 120].map((offset, idx) => (
            <path
              key={offset}
              d={`M ${345 + offset} 65 Q ${310 + offset} 238 ${360 + offset} 410`}
              stroke={idx === 4 ? FRIENDLY_COLORS.skyBlue : "#334155"}
              strokeWidth={idx === 4 ? 10 : 7}
              strokeLinecap="round"
            />
          ))}

          {/* Flecha de recorrido de afuera hacia adentro */}
          <path
            d="M 540 238 H 334"
            stroke={FRIENDLY_COLORS.yellow}
            strokeWidth="7"
            strokeDasharray="14 10"
            strokeLinecap="round"
          />
          <path
            d="M 352 220 L 328 238 L 352 256"
            stroke={FRIENDLY_COLORS.yellow}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Punto viajero recorriendo la espiral */}
          <circle
            cx={dotX}
            cy={dotY}
            r="14"
            fill={FRIENDLY_COLORS.coral}
            stroke="#FFF9F0"
            strokeWidth="5"
          />

          {/* Brillo del cristal de la lupa */}
          <path
            d="M 332 146 A 126 126 0 0 1 428 106"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="14"
            strokeLinecap="round"
          />
        </g>

        {/* Aro exterior brillante de la lupa */}
        <circle
          cx="438"
          cy="238"
          r="164"
          stroke={FRIENDLY_COLORS.skyBlue}
          strokeWidth="12"
        />
        <circle cx="438" cy="238" r="171" stroke={INK} strokeWidth="6" />
      </g>
    </svg>
  );
};

/**
 * Escena 3: Comparación directa entre una onda de sonido azul (arriba)
 * y el relieve microscópico tallado en las paredes del surco (abajo).
 */
export const GrooveWaveComparisonSvg: React.FC<{
  width?: number;
  phase: number;
  carveProgress: number; // 0 a 1
}> = ({ width = 760, phase, carveProgress }) => {
  const pointsCount = 36;
  const startX = 48;
  const endX = 712;
  const stepX = (endX - startX) / (pointsCount - 1);

  const waveY = (i: number) => {
    const t = i / (pointsCount - 1);
    return (
      Math.sin(t * Math.PI * 5 - phase) * 28 +
      Math.sin(t * Math.PI * 11 - phase * 1.4) * 11
    );
  };

  const audioPath = Array.from({ length: pointsCount }, (_, i) => {
    const x = startX + i * stepX;
    const y = 92 + waveY(i);
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  const grooveCenterPath = Array.from({ length: pointsCount }, (_, i) => {
    const x = startX + i * stepX;
    const y = 342 + waveY(i) * carveProgress;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  const grooveTopWall = Array.from({ length: pointsCount }, (_, i) => {
    const x = startX + i * stepX;
    const y = 342 - 34 + waveY(i) * carveProgress;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  const grooveBottomWall = Array.from({ length: pointsCount }, (_, i) => {
    const x = startX + i * stepX;
    const y = 342 + 34 + waveY(i) * carveProgress;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  return (
    <svg
      width={width}
      height={Math.round((width * 450) / 760)}
      viewBox="0 0 760 450"
      fill="none"
    >
      {/* Panel superior: Onda de audio */}
      <rect
        x="14"
        y="12"
        width="732"
        height="160"
        rx="32"
        fill="#EFF6FF"
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth="6"
      />
      <line
        x1="44"
        y1="92"
        x2="716"
        y2="92"
        stroke="#BFDBFE"
        strokeWidth="4"
        strokeDasharray="10 10"
      />
      <path
        d={audioPath}
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Flechas verticales conectando la onda con el surco tallado */}
      {[200, 380, 560].map((cx) => (
        <g key={cx} opacity={0.35 + carveProgress * 0.65}>
          <line
            x1={cx}
            y1="184"
            x2={cx}
            y2="234"
            stroke={FRIENDLY_COLORS.yellow}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d={`M ${cx - 14} 222 L ${cx} 240 L ${cx + 14} 222`}
            stroke={FRIENDLY_COLORS.yellow}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* Panel inferior: Relieve microscópico tallado en el plástico */}
      <rect
        x="14"
        y="252"
        width="732"
        height="182"
        rx="32"
        fill="#0F172A"
        stroke={INK}
        strokeWidth="6"
      />
      {/* Canal oscuro central tallado */}
      <path
        d={grooveCenterPath}
        stroke="#1E293B"
        strokeWidth="68"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Paredes iluminadas del surco */}
      <path
        d={grooveTopWall}
        stroke={FRIENDLY_COLORS.yellow}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={grooveBottomWall}
        stroke={FRIENDLY_COLORS.coral}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Línea central del fondo del canal */}
      <path
        d={grooveCenterPath}
        stroke="#475569"
        strokeWidth="4"
        strokeDasharray="12 10"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Escena 4: Primer plano en corte 3D/isométrico limpio de la aguja cónica de diamante
 * deslizada dentro del canal en V del surco mientras el disco avanza.
 */
export const IsometricDiamondStylusSvg: React.FC<{
  width?: number;
  scrollOffset: number;
  swayX: number;
}> = ({ width = 740, scrollOffset, swayX }) => {
  const height = Math.round((width * 520) / 740);
  const stripePositions = [0, 1, 2, 3, 4, 5].map(
    (i) => ((i * 74 + scrollOffset) % 444) - 40
  );

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 740 520"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Bloque 3D isométrico del vinilo con canal en V */}
      {/* Cara superior izquierda */}
      <polygon
        points="60,295 250,210 340,248 150,335"
        fill="#1E293B"
        stroke={INK}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Cara superior derecha */}
      <polygon
        points="400,248 490,210 680,295 590,335"
        fill="#1E293B"
        stroke={INK}
        strokeWidth="6"
        strokeLinejoin="round"
      />

      {/* Pared interna izquierda del canal en V */}
      <polygon
        points="250,210 340,248 370,395 280,355"
        fill="#334155"
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* Pared interna derecha del canal en V */}
      <polygon
        points="490,210 400,248 370,395 460,355"
        fill="#0F172A"
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* Líneas de movimiento que demuestran que el vinilo avanza */}
      {stripePositions.map((pos, idx) => {
        const t = Math.max(0, Math.min(1, pos / 400));
        const y1 = 230 + t * 140;
        const opacity = Math.sin(t * Math.PI) * 0.55;
        return (
          <g key={idx} opacity={opacity}>
            <line
              x1={298 + t * 44}
              y1={y1}
              x2={334 + t * 24}
              y2={y1 + 20}
              stroke={FRIENDLY_COLORS.skyBlue}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1={442 - t * 44}
              y1={y1}
              x2={406 - t * 24}
              y2={y1 + 20}
              stroke={FRIENDLY_COLORS.coral}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Frente del bloque cortado en V */}
      <polygon
        points="60,295 150,335 370,455 590,335 680,295 680,415 370,500 60,415"
        fill="#0F172A"
        stroke={INK}
        strokeWidth="7"
        strokeLinejoin="round"
      />
      {/* Resalte del perfil en V en el frente */}
      <polyline
        points="150,335 370,455 590,335"
        stroke={FRIENDLY_COLORS.coral}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Varilla (cantilever) + punta cónica de diamante deslizándose */}
      <g transform={`translate(${swayX}, 0)`}>
        {/* Brazo / varilla inclinada que sostiene el diamante */}
        <path
          d="M 520 52 L 370 198"
          stroke="#94A3B8"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M 520 52 L 370 198"
          stroke={INK}
          strokeWidth="26"
          strokeLinecap="round"
          opacity="0.16"
        />
        <path
          d="M 520 52 L 370 198"
          stroke="#E2E8F0"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Collarín metálico coral */}
        <ellipse
          cx="370"
          cy="202"
          rx="42"
          ry="18"
          fill={FRIENDLY_COLORS.coral}
          stroke={INK}
          strokeWidth="6"
        />

        {/* Punta cónica de diamante facetada */}
        <polygon
          points="332,204 408,204 370,388"
          fill="#E0F2FE"
          stroke={INK}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        {/* Facetas brillantes del diamante */}
        <polygon points="332,204 370,204 370,388" fill="#BAE6FD" opacity="0.8" />
        <polygon points="370,204 408,204 370,388" fill="#7DD3FC" opacity="0.65" />
        <line
          x1="370"
          y1="204"
          x2="370"
          y2="388"
          stroke="#FFFFFF"
          strokeWidth="4"
        />

        {/* Destello de contacto en la punta */}
        <circle
          cx="370"
          cy="386"
          r="14"
          fill={FRIENDLY_COLORS.yellow}
          opacity="0.92"
        />
        <circle cx="370" cy="386" r="6" fill="#FFFFFF" />
      </g>
    </svg>
  );
};

/**
 * Escena 5: Vista superior dinámica del surco ondulado pasando rápido mientras la aguja
 * oscila de izquierda a derecha con líneas de movimiento.
 */
export const TopDownGrooveVibrationSvg: React.FC<{
  width?: number;
  phase: number;
  needleX: number;
}> = ({ width = 720, phase, needleX }) => {
  const height = Math.round((width * 410) / 720);
  const steps = 34;

  const grooveX = (yNorm: number) =>
    360 +
    Math.sin(yNorm * Math.PI * 5 + phase) * 48 +
    Math.sin(yNorm * Math.PI * 10 + phase * 1.3) * 14;

  const buildPath = (offsetX: number) =>
    Array.from({ length: steps }, (_, i) => {
      const t = i / (steps - 1);
      const y = 16 + t * 378;
      const x = grooveX(t) + offsetX;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");

  return (
    <svg width={width} height={height} viewBox="0 0 720 410" fill="none">
      {/* Fondo del vinilo visto desde arriba */}
      <rect
        x="16"
        y="12"
        width="688"
        height="386"
        rx="36"
        fill="#0F172A"
        stroke={INK}
        strokeWidth="7"
      />

      {/* Surcos vecinos sutiles */}
      <path d={buildPath(-165)} stroke="#1E293B" strokeWidth="14" strokeLinecap="round" />
      <path d={buildPath(165)} stroke="#1E293B" strokeWidth="14" strokeLinecap="round" />

      {/* Surco principal ondulado */}
      <path
        d={buildPath(0)}
        stroke="#1E293B"
        strokeWidth="92"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={buildPath(-42)}
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={buildPath(42)}
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Líneas de movimiento a los lados de la aguja */}
      <g transform={`translate(${needleX}, 205)`}>
        <path
          d="M -62 -18 Q -76 0 -62 18"
          stroke={FRIENDLY_COLORS.yellow}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M -82 -26 Q -98 0 -82 26"
          stroke={FRIENDLY_COLORS.yellow}
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M 62 -18 Q 76 0 62 18"
          stroke={FRIENDLY_COLORS.yellow}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 82 -26 Q 98 0 82 26"
          stroke={FRIENDLY_COLORS.yellow}
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Punta de la aguja vista desde arriba */}
        <circle
          cx="0"
          cy="0"
          r="30"
          fill={FRIENDLY_COLORS.coral}
          stroke="#FFF9F0"
          strokeWidth="6"
        />
        <circle cx="0" cy="0" r="12" fill="#E0F2FE" stroke={INK} strokeWidth="4" />
      </g>
    </svg>
  );
};

/**
 * Escena 7: Radiografía limpia del interior de la cápsula fonocaptora:
 * aguja -> varilla -> imán N/S moviéndose dentro de bobina de cobre -> señal eléctrica azul.
 */
export const MagnetCoilXraySvg: React.FC<{
  width?: number;
  wobble: number; // -1 a 1
  wavePhase: number;
}> = ({ width = 760, wobble, wavePhase }) => {
  const height = Math.round((width * 460) / 760);
  const tiltDeg = wobble * 11;
  const magnetY = 198 + wobble * 16;

  const electricWave = Array.from({ length: 28 }, (_, i) => {
    const t = i / 27;
    const x = 515 + t * 215;
    const y = 200 + Math.sin(t * Math.PI * 5 - wavePhase) * 32;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 760 460"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Carcasa transparente en radiografía de la cápsula */}
      <rect
        x="170"
        y="52"
        width="345"
        height="292"
        rx="44"
        fill="#F8FAFC"
        stroke={INK}
        strokeWidth="8"
      />
      <rect
        x="190"
        y="72"
        width="305"
        height="252"
        rx="30"
        fill="#EFF6FF"
        stroke="#BFDBFE"
        strokeWidth="4"
        strokeDasharray="12 10"
      />

      {/* Varilla pivotante desde la punta de la aguja hasta el imán */}
      <g transform={`rotate(${tiltDeg} 215 268)`}>
        {/* Punta de diamante abajo a la izquierda */}
        <polygon
          points="74,344 108,344 91,394"
          fill="#BAE6FD"
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Varilla */}
        <line
          x1="92"
          y1="342"
          x2="288"
          y2="210"
          stroke="#64748B"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <line
          x1="92"
          y1="342"
          x2="288"
          y2="210"
          stroke="#CBD5E1"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>

      {/* Punto de pivote de goma */}
      <circle
        cx="215"
        cy="268"
        r="16"
        fill={FRIENDLY_COLORS.yellow}
        stroke={INK}
        strokeWidth="5"
      />

      {/* Imán N / S moviéndose arriba y abajo */}
      <g transform={`translate(274, ${magnetY - 46})`}>
        <rect
          x="0"
          y="0"
          width="54"
          height="92"
          rx="14"
          fill={FRIENDLY_COLORS.coral}
          stroke={INK}
          strokeWidth="6"
        />
        <rect
          x="54"
          y="0"
          width="54"
          height="92"
          rx="14"
          fill={FRIENDLY_COLORS.skyBlue}
          stroke={INK}
          strokeWidth="6"
        />
        <text
          x="27"
          y="56"
          textAnchor="middle"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize="30"
          fontWeight="900"
          fill="#FFFFFF"
        >
          N
        </text>
        <text
          x="81"
          y="56"
          textAnchor="middle"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize="30"
          fontWeight="900"
          fill="#FFFFFF"
        >
          S
        </text>
      </g>

      {/* Líneas de campo magnético alrededor del imán */}
      <ellipse
        cx="328"
        cy={magnetY}
        rx="82"
        ry="72"
        stroke={FRIENDLY_COLORS.yellow}
        strokeWidth="4"
        strokeDasharray="10 8"
        opacity="0.7"
      />

      {/* Bobina de alambre de cobre al lado del imán */}
      <g transform="translate(402, 126)">
        <rect
          x="0"
          y="0"
          width="66"
          height="144"
          rx="16"
          fill="#FED7AA"
          stroke="#C2410C"
          strokeWidth="6"
        />
        {[22, 42, 62, 82, 102, 122].map((cy) => (
          <line
            key={cy}
            x1="4"
            y1={cy}
            x2="62"
            y2={cy}
            stroke="#EA580C"
            strokeWidth="7"
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Cables traseros saliendo de la bobina */}
      <path
        d="M 468 160 H 515 M 468 240 H 515"
        stroke={INK}
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Onda eléctrica azul saliendo por los cables */}
      <path
        d={electricWave}
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="730"
        cy={200 + Math.sin(Math.PI * 5 - wavePhase) * 32}
        r="10"
        fill={FRIENDLY_COLORS.skyBlue}
        stroke="#FFFFFF"
        strokeWidth="4"
      />
    </svg>
  );
};

/**
 * Escena 8: Corte en V del surco a 45° para explicar sonido estéreo real:
 * pared izquierda azul (Canal L) y pared derecha coral (Canal R).
 */
export const StereoVGrooveSvg: React.FC<{
  width?: number;
  leftPulse: number;
  rightPulse: number;
}> = ({ width = 760, leftPulse, rightPulse }) => {
  const height = Math.round((width * 520) / 760);
  const tipOffsetX = (rightPulse - leftPulse) * 14;
  const tipOffsetY = (rightPulse + leftPulse) * 8;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 760 520"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Bloque del vinilo en corte frontal en V (ángulo de 90° total = 45° por pared) */}
      <path
        d="M 48 215 H 196 L 380 400 L 564 215 H 712 V 476 H 48 Z"
        fill="#0F172A"
        stroke={INK}
        strokeWidth="8"
        strokeLinejoin="round"
      />

      {/* Pared izquierda iluminada en azul (#3B82F6) */}
      <line
        x1="196"
        y1="215"
        x2="380"
        y2="400"
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth={16 + leftPulse * 6}
        strokeLinecap="round"
      />

      {/* Pared derecha iluminada en coral (#FF6B4A) */}
      <line
        x1="564"
        y1="215"
        x2="380"
        y2="400"
        stroke={FRIENDLY_COLORS.coral}
        strokeWidth={16 + rightPulse * 6}
        strokeLinecap="round"
      />

      {/* Arco de ángulo 45° / 45° */}
      <line
        x1="380"
        y1="145"
        x2="380"
        y2="438"
        stroke="#64748B"
        strokeWidth="4"
        strokeDasharray="10 10"
      />
      <text
        x="325"
        y="310"
        textAnchor="middle"
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize="26"
        fontWeight="900"
        fill="#93C5FD"
      >
        45°
      </text>
      <text
        x="435"
        y="310"
        textAnchor="middle"
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize="26"
        fontWeight="900"
        fill="#FCA5A5"
      >
        45°
      </text>

      {/* Flechas de vibración perpendiculares a cada pared */}
      {/* Flecha Canal L */}
      <g
        transform={`translate(${244 - leftPulse * 10}, ${336 + leftPulse * 10})`}
      >
        <line
          x1="0"
          y1="0"
          x2="46"
          y2="-46"
          stroke={FRIENDLY_COLORS.skyBlue}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M 24 -46 L 48 -48 L 46 -24"
          stroke={FRIENDLY_COLORS.skyBlue}
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Flecha Canal R */}
      <g
        transform={`translate(${516 + rightPulse * 10}, ${336 + rightPulse * 10})`}
      >
        <line
          x1="0"
          y1="0"
          x2="-46"
          y2="-46"
          stroke={FRIENDLY_COLORS.coral}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M -24 -46 L -48 -48 L -46 -24"
          stroke={FRIENDLY_COLORS.coral}
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Punta de la aguja apoyada sobre ambas paredes a la vez */}
      <g transform={`translate(${tipOffsetX}, ${tipOffsetY})`}>
        <rect
          x="342"
          y="38"
          width="76"
          height="58"
          rx="18"
          fill="#E2E8F0"
          stroke={INK}
          strokeWidth="7"
        />
        <polygon
          points="336,96 424,96 380,368"
          fill="#E0F2FE"
          stroke={INK}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <polygon points="336,96 380,96 380,368" fill="#BAE6FD" opacity="0.8" />
        {/* Puntos de contacto L y R */}
        <circle
          cx="348"
          cy="318"
          r="11"
          fill={FRIENDLY_COLORS.skyBlue}
          stroke="#FFFFFF"
          strokeWidth="4"
        />
        <circle
          cx="412"
          cy="318"
          r="11"
          fill={FRIENDLY_COLORS.coral}
          stroke="#FFFFFF"
          strokeWidth="4"
        />
      </g>
    </svg>
  );
};

/**
 * Escena 9: Parlante redondeado con cono vibrante y ondas sonoras verde menta (#10B981).
 */
export const FriendlySpeakerSvg: React.FC<{
  width?: number;
  pulse: number; // 0 a 1
}> = ({ width = 280, pulse }) => {
  const height = Math.round((width * 240) / 280);
  const coneScale = 1 + pulse * 0.08;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 280 240"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Gabinete del parlante */}
      <rect
        x="16"
        y="24"
        width="160"
        height="192"
        rx="30"
        fill={FRIENDLY_COLORS.bgNight}
        stroke={INK}
        strokeWidth="7"
      />
      {/* Tweeter superior */}
      <circle
        cx="96"
        cy="70"
        r="22"
        fill="#334155"
        stroke="#94A3B8"
        strokeWidth="5"
      />
      <circle cx="96" cy="70" r="8" fill={FRIENDLY_COLORS.mint} />

      {/* Woofer principal vibrante */}
      <g
        transform={`translate(96, 150) scale(${coneScale}) translate(-96, -150)`}
      >
        <circle
          cx="96"
          cy="150"
          r="46"
          fill="#334155"
          stroke={FRIENDLY_COLORS.mint}
          strokeWidth="7"
        />
        <circle cx="96" cy="150" r="24" fill="#1E293B" stroke="#94A3B8" strokeWidth="4" />
        <circle cx="96" cy="150" r="10" fill={FRIENDLY_COLORS.mint} />
      </g>

      {/* Ondas sonoras saliendo al aire en verde menta */}
      <path
        d="M 196 90 A 38 38 0 0 1 196 150"
        stroke={FRIENDLY_COLORS.mint}
        strokeWidth="9"
        strokeLinecap="round"
        opacity={0.55 + pulse * 0.45}
      />
      <path
        d="M 222 68 A 66 66 0 0 1 222 172"
        stroke={FRIENDLY_COLORS.mint}
        strokeWidth="8"
        strokeLinecap="round"
        opacity={0.4 + pulse * 0.5}
      />
      <path
        d="M 248 48 A 94 94 0 0 1 248 192"
        stroke={FRIENDLY_COLORS.mint}
        strokeWidth="7"
        strokeLinecap="round"
        opacity={0.25 + pulse * 0.55}
      />
    </svg>
  );
};
