import React from "react";
import { PIE_SEIS_PALETTE } from "../components/FullBleedStage";

/**
 * Fondo Full-Bleed 1080×1920 de living moderno nocturno con perspectiva suave y partículas
 */
export const FullBleedLivingRoom: React.FC<{
  parallaxX?: number;
  parallaxY?: number;
  animFrame?: number;
}> = ({ parallaxX = 0, parallaxY = 0, animFrame = 0 }) => {
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="fbWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D1528" />
          <stop offset="55%" stopColor="#1A223B" />
          <stop offset="100%" stopColor="#14182B" />
        </linearGradient>
        <radialGradient id="fbWarmLamp" cx="0.18" cy="0.38" r="0.58">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fbFloorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#261E2A" />
          <stop offset="100%" stopColor="#110E17" />
        </linearGradient>
      </defs>

      {/* Pared profunda */}
      <rect x="0" y="0" width="1080" height="1420" fill="url(#fbWallGrad)" />
      <rect x="0" y="0" width="1080" height="1420" fill="url(#fbWarmLamp)" />

      {/* Capa parallax trasera (ventana + estante + lámpara) */}
      <g transform={`translate(${parallaxX * 0.45}, ${parallaxY * 0.45})`}>
        {/* Ventana nocturna moderna */}
        <g transform="translate(650, 420)">
          <rect
            x="0"
            y="0"
            width="340"
            height="430"
            rx="26"
            fill="#091020"
            stroke="#334155"
            strokeWidth="10"
          />
          <circle cx="255" cy="96" r="34" fill="#FDE68A" opacity="0.88" />
          <circle cx="270" cy="88" r="30" fill="#091020" />
          <circle cx="85" cy="110" r="3.5" fill="#E2E8F0" opacity="0.8" />
          <circle cx="155" cy="70" r="3" fill="#E2E8F0" opacity="0.65" />
          <circle cx="110" cy="215" r="2.5" fill="#E2E8F0" opacity="0.6" />
          {/* Edificios lejanos */}
          <rect x="24" y="290" width="66" height="135" fill="#131D33" />
          <rect x="112" y="245" width="84" height="180" fill="#17233D" />
          <rect x="218" y="310" width="96" height="115" fill="#131D33" />
          <line x1="170" y1="0" x2="170" y2="430" stroke="#334155" strokeWidth="8" />
          <line x1="0" y1="215" x2="340" y2="215" stroke="#334155" strokeWidth="8" />
        </g>

        {/* Lámpara de pie cálida izquierda */}
        <g transform="translate(80, 620)">
          <path d="M 38 0 L 130 0 L 156 90 L 12 90 Z" fill="#FBBF24" />
          <rect x="78" y="90" width="12" height="680" rx="6" fill="#475569" />
          <ellipse cx="84" cy="774" rx="54" ry="14" fill="#334155" />
        </g>

        {/* Partículas ambientales flotando suavemente */}
        {[
          { x: 220, y: 520, r: 4 },
          { x: 480, y: 460, r: 3.5 },
          { x: 820, y: 690, r: 4 },
          { x: 340, y: 890, r: 3 },
          { x: 910, y: 1080, r: 4.5 },
        ].map((p, idx) => (
          <circle
            key={idx}
            cx={p.x + Math.sin(animFrame * 0.03 + idx) * 18}
            cy={p.y + Math.cos(animFrame * 0.025 + idx * 1.4) * 18}
            r={p.r}
            fill="#FDE68A"
            opacity={0.22 + Math.sin(animFrame * 0.05 + idx) * 0.12}
          />
        ))}
      </g>

      {/* Piso en perspectiva */}
      <rect x="0" y="1390" width="1080" height="530" fill="url(#fbFloorGrad)" />
      <line
        x1="0"
        y1="1390"
        x2="1080"
        y2="1390"
        stroke="rgba(255, 249, 240, 0.14)"
        strokeWidth="4"
      />
      {/* Alfombra moderna debajo del sillón */}
      <ellipse cx="540" cy="1580" rx="440" ry="86" fill="#1E293B" opacity="0.65" />

      {/* Sillón moderno */}
      <g transform={`translate(${180 + parallaxX * 0.8}, ${980 + parallaxY * 0.8})`}>
        <rect x="60" y="0" width="520" height="240" rx="54" fill="#2A364B" stroke="#475569" strokeWidth="5" />
        <rect x="30" y="190" width="580" height="145" rx="44" fill="#334155" stroke="#475569" strokeWidth="5" />
        <rect x="0" y="128" width="76" height="215" rx="34" fill="#1E293B" stroke="#475569" strokeWidth="4" />
        <rect x="564" y="128" width="76" height="215" rx="34" fill="#1E293B" stroke="#475569" strokeWidth="4" />
        <rect x="55" y="335" width="28" height="75" rx="10" fill="#5C4033" />
        <rect x="557" y="335" width="28" height="75" rx="10" fill="#5C4033" />
      </g>
    </svg>
  );
};

/**
 * Personaje full-bleed sentado en el sillón con:
 * - Pie derecho levantado y girando en círculo (`footAngle`)
 * - Mano derecha levantada para dibujar en el aire (`handX`, `handY`)
 */
export const FullBleedSeatedCharacter: React.FC<{
  footAngle: number; // radianes del círculo del pie derecho
  handRaised?: boolean;
  handOffsetX?: number;
  handOffsetY?: number;
  mood?: "focused" | "shocked" | "curious";
  animFrame?: number;
}> = ({
  footAngle,
  handRaised = false,
  handOffsetX = 0,
  handOffsetY = 0,
  mood = "focused",
  animFrame = 0,
}) => {
  const skin = "#F6C39E";
  const skinShade = "#E3A67C";
  const breathY = Math.sin(animFrame * 0.08) * 3;

  // Posición orbital del pie derecho levantado
  const footCenterX = 635;
  const footCenterY = 1445;
  const footX = footCenterX + Math.cos(footAngle) * 44;
  const footY = footCenterY + Math.sin(footAngle) * 34;

  // Posición de la mano derecha
  const handBaseX = handRaised ? 705 + handOffsetX : 620;
  const handBaseY = handRaised ? 845 + handOffsetY : 1140;

  return (
    <g transform={`translate(0, ${breathY})`}>
      {/* Pierna izquierda apoyada en el piso */}
      <path
        d="M 455 1245 L 430 1355 L 415 1530"
        fill="none"
        stroke="#1E293B"
        strokeWidth="56"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="398" cy="1548" rx="44" ry="22" fill="#E2E8F0" />

      {/* Pierna derecha levantada con pie girando */}
      <path
        d={`M 555 1235 Q 605 1300 ${footX} ${footY}`}
        fill="none"
        stroke="#334155"
        strokeWidth="56"
        strokeLinecap="round"
      />
      {/* Zapatilla derecha girando */}
      <g transform={`translate(${footX}, ${footY})`}>
        <ellipse
          cx="18"
          cy="6"
          rx="52"
          ry="28"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="4"
        />
        <path d="M -22 18 L 62 18" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Torso */}
      <rect x="410" y="965" width="195" height="275" rx="76" fill="#3B82F6" />

      {/* Brazo izquierdo apoyado */}
      <path
        d="M 426 1045 C 370 1110, 355 1175, 395 1210"
        fill="none"
        stroke={skinShade}
        strokeWidth="38"
        strokeLinecap="round"
      />

      {/* Brazo derecho (bajo o levantado dibujando el 6) */}
      <path
        d={`M 588 1035 Q 665 ${handRaised ? 995 : 1120} ${handBaseX} ${handBaseY}`}
        fill="none"
        stroke={skin}
        strokeWidth="38"
        strokeLinecap="round"
      />
      {/* Mano / dedo índice apuntando */}
      <circle cx={handBaseX} cy={handBaseY} r="24" fill={skin} stroke={skinShade} strokeWidth="3" />
      {handRaised && (
        <circle
          cx={handBaseX}
          cy={handBaseY}
          r="10"
          fill={PIE_SEIS_PALETTE.amberSix}
          style={{ filter: "drop-shadow(0 0 14px #FBBF24)" }}
        />
      )}

      {/* Cabeza expresiva */}
      <g transform="translate(508, 865)">
        <rect x="-24" y="70" width="48" height="44" rx="16" fill={skinShade} />
        <circle cx="0" cy="0" r="96" fill={skin} />
        <path
          d="M -90 22 A 96 96 0 0 0 90 22 A 96 74 0 0 1 -90 22 Z"
          fill={skinShade}
          opacity="0.28"
        />
        <circle cx="-92" cy="8" r="18" fill={skin} stroke={skinShade} strokeWidth="3.5" />
        <circle cx="92" cy="8" r="18" fill={skin} stroke={skinShade} strokeWidth="3.5" />

        {/* Cabello con volumen */}
        <path
          d="M -92 -24 C -92 -106, 66 -112, 92 -24 C 60 -48, 22 -54, -14 -40 C -42 -30, -72 -44, -92 -24 Z"
          fill="#1E293B"
        />
        <path
          d="M -46 -74 Q 10 -88 58 -54"
          fill="none"
          stroke="#334155"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Mejillas */}
        <ellipse cx="-48" cy="24" rx="16" ry="9" fill="#FB7185" opacity="0.34" />
        <ellipse cx="48" cy="24" rx="16" ry="9" fill="#FB7185" opacity="0.34" />
        <path d="M -2 10 Q 4 22 -2 26" fill="none" stroke={skinShade} strokeWidth="4.5" strokeLinecap="round" />

        {mood === "focused" && (
          <>
            <path d="M -46 -22 L -20 -16" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
            <path d="M 46 -22 L 20 -16" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
            <circle cx="-30" cy="2" r="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
            <circle cx="-27" cy="4" r="6" fill="#0F172A" />
            <circle cx="30" cy="2" r="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
            <circle cx="33" cy="4" r="6" fill="#0F172A" />
            <path d="M -16 44 Q 0 50 16 44" fill="none" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" />
          </>
        )}

        {mood === "shocked" && (
          <>
            <path d="M -48 -28 Q -32 -38 -16 -28" fill="none" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
            <path d="M 16 -28 Q 32 -38 48 -28" fill="none" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
            <circle cx="-30" cy="0" r="15" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
            <circle cx="-30" cy="2" r="7" fill="#0F172A" />
            <circle cx="30" cy="0" r="15" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
            <circle cx="30" cy="2" r="7" fill="#0F172A" />
            <ellipse cx="0" cy="48" rx="14" ry="18" fill="#0F172A" />
          </>
        )}

        {mood === "curious" && (
          <>
            <circle cx="-30" cy="0" r="11" fill="#0F172A" />
            <circle cx="-32" cy="-3" r="3.5" fill="#FFFFFF" />
            <circle cx="30" cy="0" r="11" fill="#0F172A" />
            <circle cx="28" cy="-3" r="3.5" fill="#FFFFFF" />
            <path d="M -18 42 Q 0 54 18 42" fill="none" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" />
          </>
        )}
      </g>
    </g>
  );
};

/**
 * Anillo luminoso giratorio con flechas de dirección (horario ↻ o antihorario ↺)
 */
export const RotationRing: React.FC<{
  cx: number;
  cy: number;
  radius: number;
  direction: "cw" | "ccw";
  color: string;
  rotationDeg: number;
}> = ({ cx, cy, radius, direction, color, rotationDeg }) => {
  const dirSign = direction === "cw" ? 1 : -1;
  return (
    <g
      transform={`translate(${cx}, ${cy}) rotate(${rotationDeg * dirSign})`}
      style={{ filter: `drop-shadow(0 0 18px ${color})` }}
    >
      <circle
        cx="0"
        cy="0"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeDasharray="110 45"
        strokeLinecap="round"
        opacity="0.92"
      />
      {/* Dos puntas de flecha marcando el sentido */}
      {[0, 180].map((a) => (
        <g key={a} transform={`rotate(${a}) translate(${radius}, 0)`}>
          <polygon
            points={
              direction === "cw"
                ? "0,18 -14,-10 14,-10"
                : "0,-18 -14,10 14,10"
            }
            fill={color}
          />
        </g>
      ))}
    </g>
  );
};
