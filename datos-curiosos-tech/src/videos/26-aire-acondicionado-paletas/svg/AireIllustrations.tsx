import React from "react";
import { AIRE_PALETTE } from "../components/CrossSectionStage";

export type RoomSeason = "summer" | "winter" | "dry";

/**
 * Habitación moderna en corte transversal (living/dormitorio):
 * - Techo y pared en corte con iluminación ambiental según estación (verano/invierno/húmedo)
 * - Ventana a la derecha, sillón cómodo, lámpara de pie y piso de madera en corte
 */
export const LivingRoomCrossSection: React.FC<{
  season?: RoomSeason;
}> = ({ season = "summer" }) => {
  const wallTop =
    season === "winter"
      ? "#15192B"
      : season === "dry"
        ? "#152534"
        : "#1C2742";
  const wallBottom =
    season === "winter"
      ? "#241E30"
      : season === "dry"
        ? "#1B2E3B"
        : "#24304B";
  const windowSky =
    season === "winter"
      ? "#0B1120"
      : season === "dry"
        ? "#1E3A5F"
        : "#2563EB";

  return (
    <svg
      viewBox="0 0 992 1100"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id={`roomWall-${season}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={wallTop} />
          <stop offset="100%" stopColor={wallBottom} />
        </linearGradient>
        <radialGradient id={`roomAmbient-${season}`} cx="0.78" cy="0.26" r="0.6">
          <stop
            offset="0%"
            stopColor={
              season === "winter"
                ? "#FF6B4A"
                : season === "dry"
                  ? "#34D399"
                  : "#FBBF24"
            }
            stopOpacity={season === "winter" ? 0.16 : 0.18}
          />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Techo en corte transversal */}
      <rect x="0" y="0" width="992" height="58" fill="#0D1425" />
      <line
        x1="0"
        y1="58"
        x2="992"
        y2="58"
        stroke="rgba(255, 255, 255, 0.16)"
        strokeWidth="3"
      />

      {/* Pared de la pieza */}
      <rect x="0" y="58" width="992" height="822" fill={`url(#roomWall-${season})`} />
      <rect x="0" y="58" width="992" height="822" fill={`url(#roomAmbient-${season})`} />

      {/* Pared izquierda estructural en corte */}
      <rect x="0" y="58" width="44" height="822" fill="#0F172A" />
      <line
        x1="44"
        y1="58"
        x2="44"
        y2="880"
        stroke="rgba(255, 255, 255, 0.14)"
        strokeWidth="3"
      />

      {/* Zócalo y piso de madera en corte */}
      <rect x="44" y="862" width="948" height="18" fill="#3B2B27" />
      <rect x="0" y="880" width="992" height="220" fill="#291F24" />
      <line
        x1="0"
        y1="880"
        x2="992"
        y2="880"
        stroke="rgba(255, 249, 240, 0.16)"
        strokeWidth="3"
      />
      <line x1="200" y1="880" x2="170" y2="1100" stroke="rgba(0,0,0,0.28)" strokeWidth="3" />
      <line x1="490" y1="880" x2="480" y2="1100" stroke="rgba(0,0,0,0.28)" strokeWidth="3" />
      <line x1="760" y1="880" x2="785" y2="1100" stroke="rgba(0,0,0,0.28)" strokeWidth="3" />

      {/* Ventana a la derecha */}
      <g transform="translate(690, 145)">
        <rect
          x="0"
          y="0"
          width="230"
          height="280"
          rx="20"
          fill={windowSky}
          stroke="#475569"
          strokeWidth="8"
        />
        {season === "summer" && (
          <>
            <circle cx="170" cy="64" r="30" fill="#FBBF24" />
            <circle cx="170" cy="64" r="44" fill="#FBBF24" opacity="0.22" />
            <ellipse cx="75" cy="115" rx="34" ry="16" fill="#E0F2FE" opacity="0.85" />
            <ellipse cx="95" cy="108" rx="22" ry="14" fill="#E0F2FE" opacity="0.85" />
          </>
        )}
        {season === "winter" && (
          <>
            <circle cx="165" cy="62" r="24" fill="#FDE68A" opacity="0.92" />
            <circle cx="175" cy="56" r="21" fill={windowSky} />
            <circle cx="62" cy="74" r="3" fill="#E2E8F0" opacity="0.8" />
            <circle cx="110" cy="52" r="2.5" fill="#E2E8F0" opacity="0.7" />
            <circle cx="84" cy="150" r="2.5" fill="#E2E8F0" opacity="0.6" />
            {/* Copitos sutiles */}
            <circle cx="52" cy="195" r="3.5" fill="#BAE6FD" opacity="0.65" />
            <circle cx="145" cy="215" r="3" fill="#BAE6FD" opacity="0.6" />
          </>
        )}
        {season === "dry" && (
          <>
            <ellipse cx="82" cy="84" rx="44" ry="20" fill="#94A3B8" opacity="0.75" />
            <ellipse cx="148" cy="96" rx="48" ry="22" fill="#64748B" opacity="0.75" />
            <path d="M 75 135 L 70 155" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
            <path d="M 122 145 L 117 165" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
            <path d="M 164 138 L 159 158" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          </>
        )}
        <line x1="115" y1="0" x2="115" y2="280" stroke="#475569" strokeWidth="6" />
        <line x1="0" y1="140" x2="230" y2="140" stroke="#475569" strokeWidth="6" />
      </g>

      {/* Lámpara de pie cálida a la derecha */}
      <g transform="translate(835, 515)">
        <rect x="44" y="65" width="10" height="290" rx="5" fill="#64748B" />
        <ellipse cx="49" cy="358" rx="38" ry="10" fill="#475569" />
        <path d="M 18 0 L 80 0 L 96 68 L 2 68 Z" fill="#FBBF24" opacity={season === "winter" ? 0.95 : 0.72} />
      </g>

      {/* Maceta minimalista izquierda */}
      <g transform="translate(92, 742)">
        <path d="M 16 58 L 76 58 L 66 138 L 26 138 Z" fill="#9A5B41" />
        <ellipse cx="46" cy="58" rx="31" ry="8" fill="#7C4732" />
        <path d="M 46 56 C 28 24, 16 20, 26 4 C 38 14, 46 32, 46 56 Z" fill="#10B981" />
        <path d="M 46 56 C 64 20, 78 24, 68 6 C 54 14, 46 32, 46 56 Z" fill="#34D399" />
      </g>

      {/* Sillón moderno en el centro-derecha */}
      <g transform="translate(360, 625)">
        {/* Respaldo */}
        <rect x="40" y="0" width="330" height="145" rx="34" fill="#334155" stroke="#475569" strokeWidth="4" />
        {/* Asiento */}
        <rect x="24" y="112" width="362" height="92" rx="28" fill="#3B4963" stroke="#475569" strokeWidth="4" />
        {/* Apoyabrazos */}
        <rect x="0" y="76" width="52" height="132" rx="22" fill="#2A364B" stroke="#475569" strokeWidth="3" />
        <rect x="358" y="76" width="52" height="132" rx="22" fill="#2A364B" stroke="#475569" strokeWidth="3" />
        {/* Patas */}
        <rect x="38" y="204" width="20" height="48" rx="8" fill="#5C4033" />
        <rect x="352" y="204" width="20" height="48" rx="8" fill="#5C4033" />
      </g>
    </svg>
  );
};

/**
 * Equipo Split colgado en la pared alta izquierda (x: 44, y: 120)
 * con paletas (louver) que rotan con precisión y LED según modo
 */
export const SplitACUnit: React.FC<{
  mode: "cool" | "heat" | "dry";
  louverAngle: number; // grados: 58 = bien hacia abajo, 0 = horizontal, -14 = hacia arriba
  tempLabel?: string;
}> = ({ mode, louverAngle, tempLabel }) => {
  const accentColor =
    mode === "heat"
      ? AIRE_PALETTE.coralHeat
      : mode === "dry"
        ? AIRE_PALETTE.mintDry
        : AIRE_PALETTE.cyanCool;

  const display =
    tempLabel ?? (mode === "heat" ? "22°" : mode === "dry" ? "DRY" : "24°");

  return (
    <g transform="translate(46, 128)">
      {/* Sombra del equipo en la pared */}
      <rect
        x="4"
        y="12"
        width="255"
        height="108"
        rx="24"
        fill="rgba(0, 0, 0, 0.35)"
        style={{ filter: "blur(10px)" }}
      />

      {/* Carcasa del Split */}
      <rect
        x="0"
        y="0"
        width="254"
        height="106"
        rx="24"
        fill="#F8FAFC"
        stroke="#CBD5E1"
        strokeWidth="4"
      />
      {/* Línea superior sutil */}
      <line x1="22" y1="24" x2="232" y2="24" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />

      {/* Display LED con modo */}
      <rect x="166" y="34" width="66" height="30" rx="8" fill="#0F172A" />
      <text
        x="199"
        y="55"
        textAnchor="middle"
        fill={accentColor}
        fontSize="18"
        fontWeight="900"
        fontFamily="monospace"
        style={{ filter: `drop-shadow(0 0 6px ${accentColor})` }}
      >
        {display}
      </text>
      {/* Indicador LED circular */}
      <circle
        cx="148"
        cy="49"
        r="5.5"
        fill={accentColor}
        style={{ filter: `drop-shadow(0 0 8px ${accentColor})` }}
      />

      {/* Boca de salida inferior del aire */}
      <rect x="28" y="84" width="206" height="18" rx="6" fill="#1E293B" />

      {/* Paleta (deflector) giratoria articulada desde el borde */}
      <g transform={`translate(226, 94) rotate(${louverAngle})`}>
        <rect
          x="-64"
          y="-5"
          width="66"
          height="11"
          rx="5.5"
          fill={accentColor}
          stroke="#FFFFFF"
          strokeWidth="2"
          style={{ filter: `drop-shadow(0 0 10px ${accentColor})` }}
        />
        <circle cx="0" cy="0" r="5" fill="#E2E8F0" />
      </g>
    </g>
  );
};

/**
 * Personaje minimalista redondeado sentado en el sillón
 * con rostro detallado y expresivo
 */
export const SeatedCharacter: React.FC<{
  mood?: "freezing" | "neutral" | "happy" | "coldWinter" | "cozy" | "fresh";
  animFrame?: number;
}> = ({ mood = "neutral", animFrame = 0 }) => {
  const skin = "#F6C39E";
  const skinShade = "#E3A67C";
  const shirt =
    mood === "cozy"
      ? "#FB923C"
      : mood === "fresh"
        ? "#2DD4BF"
        : mood === "coldWinter"
          ? "#818CF8"
          : "#60A5FA";

  const shiverX =
    mood === "freezing" || mood === "coldWinter"
      ? Math.sin(animFrame * 0.75) * 2.5
      : 0;
  const breathY = Math.sin(animFrame * 0.08) * 2;

  return (
    <g transform={`translate(${545 + shiverX}, ${610 + breathY})`}>
      {/* Piernas sentadas */}
      <path
        d="M -25 145 L 30 145 Q 58 145 58 175 L 58 242"
        fill="none"
        stroke="#1E293B"
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M -60 145 L -5 145 Q 20 145 20 175 L 20 242"
        fill="none"
        stroke="#334155"
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Torso */}
      <rect x="-56" y="42" width="112" height="122" rx="46" fill={shirt} />

      {/* Brazos (cruzados si tiene frío, relajados si está cómodo) */}
      {mood === "freezing" || mood === "coldWinter" ? (
        <>
          <path
            d="M -46 78 C -58 112, -16 122, 22 104"
            fill="none"
            stroke={skin}
            strokeWidth="24"
            strokeLinecap="round"
          />
          <path
            d="M 46 78 C 58 112, 16 122, -22 104"
            fill="none"
            stroke={skinShade}
            strokeWidth="24"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <path
            d="M -46 76 C -64 106, -54 134, -22 136"
            fill="none"
            stroke={skin}
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M 46 76 C 64 106, 54 134, 22 136"
            fill="none"
            stroke={skin}
            strokeWidth="22"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Cabeza con rostro detallado */}
      <g transform="translate(0, -14)">
        <rect x="-14" y="42" width="28" height="24" rx="10" fill={skinShade} />
        <circle cx="0" cy="0" r="56" fill={skin} />
        <path
          d="M -52 14 A 56 56 0 0 0 52 14 A 56 44 0 0 1 -52 14 Z"
          fill={skinShade}
          opacity="0.3"
        />

        {/* Orejas */}
        <circle cx="-54" cy="4" r="11" fill={skin} stroke={skinShade} strokeWidth="2.5" />
        <circle cx="54" cy="4" r="11" fill={skin} stroke={skinShade} strokeWidth="2.5" />

        {/* Cabello redondeado */}
        <path
          d="M -54 -14
             C -54 -62, 38 -66, 54 -14
             C 36 -28, 12 -32, -8 -24
             C -24 -18, -42 -26, -54 -14 Z"
          fill="#334155"
        />
        <path
          d="M -28 -44 Q 6 -52 34 -32"
          fill="none"
          stroke="#475569"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Mejillas */}
        <ellipse
          cx="-28"
          cy="14"
          rx="10"
          ry="6"
          fill={mood === "freezing" || mood === "coldWinter" ? "#38BDF8" : "#FB7185"}
          opacity={mood === "freezing" ? 0.48 : 0.35}
        />
        <ellipse
          cx="28"
          cy="14"
          rx="10"
          ry="6"
          fill={mood === "freezing" || mood === "coldWinter" ? "#38BDF8" : "#FB7185"}
          opacity={mood === "freezing" ? 0.48 : 0.35}
        />

        {/* Nariz */}
        <path
          d="M -2 6 Q 2 12 -2 15"
          fill="none"
          stroke={skinShade}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Expresiones */}
        {(mood === "freezing" || mood === "coldWinter") && (
          <>
            <path d="M -28 -14 L -12 -9" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            <path d="M 28 -14 L 12 -9" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            <path d="M -26 -2 L -13 3 L -26 8" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 26 -2 L 13 3 L 26 8" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            {/* Boca tiritando */}
            <path d="M -16 27 Q -8 22 0 27 Q 8 32 16 27" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          </>
        )}

        {mood === "neutral" && (
          <>
            <circle cx="-18" cy="0" r="6" fill="#1E293B" />
            <circle cx="-19.5" cy="-1.8" r="2" fill="#FFFFFF" />
            <circle cx="18" cy="0" r="6" fill="#1E293B" />
            <circle cx="16.5" cy="-1.8" r="2" fill="#FFFFFF" />
            <path d="M -10 24 Q 0 28 10 24" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          </>
        )}

        {(mood === "happy" || mood === "cozy" || mood === "fresh") && (
          <>
            <path d="M -28 -11 Q -19 -16 -10 -11" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 10 -11 Q 19 -16 28 -11" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M -26 2 Q -18 10 -10 2" fill="none" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M 10 2 Q 18 10 26 2" fill="none" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M -14 22 Q 0 34 14 22" fill="none" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
          </>
        )}
      </g>
    </g>
  );
};
