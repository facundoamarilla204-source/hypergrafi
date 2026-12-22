import React from "react";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CTRL_ALT_PALETTE } from "../components/CrossSectionStage";

/**
 * Fondo arquitectónico en corte transversal de oficina/laboratorio nocturno:
 * - Ventana nocturna con luna y estrellas
 * - Lámpara de escritorio con halo cálido ámbar
 * - Escritorio en corte transversal + canaleta subterránea de cables
 */
export const LabCrossSectionBackdrop: React.FC<{
  variant?: "modern" | "ibm1981";
  lampIntensity?: number;
  ambientTint?: string;
}> = ({ variant = "ibm1981", lampIntensity = 1, ambientTint }) => {
  const isVintage = variant === "ibm1981";

  return (
    <svg
      width={992}
      height={1100}
      viewBox="0 0 992 1100"
      fill="none"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <radialGradient id={`deskLampGlow-${variant}`} cx="78%" cy="32%" r="54%">
          <stop
            offset="0%"
            stopColor="#FBBF24"
            stopOpacity={0.34 * lampIntensity}
          />
          <stop
            offset="55%"
            stopColor="#F59E0B"
            stopOpacity={0.11 * lampIntensity}
          />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`nightSky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#091121" />
          <stop offset="100%" stopColor="#162847" />
        </linearGradient>
        <linearGradient id={`labWall-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isVintage ? "#2A2639" : "#1E2538"} />
          <stop offset="100%" stopColor={isVintage ? "#211E30" : "#171D2E"} />
        </linearGradient>
        <linearGradient id={`labFloor-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isVintage ? "#3A2C2B" : "#252A3B"} />
          <stop offset="100%" stopColor={isVintage ? "#22191C" : "#161925"} />
        </linearGradient>
      </defs>

      {/* Marco exterior de corte arquitectónico */}
      <rect x={0} y={0} width={992} height={1100} fill="#111727" />

      {/* Interior del cuarto */}
      <rect
        x={36}
        y={36}
        width={920}
        height={824}
        rx={18}
        fill={`url(#labWall-${variant})`}
      />

      {/* Panelado cálido sutil de laboratorio 1981 */}
      {isVintage ? (
        <g opacity={0.18}>
          <rect x={36} y={540} width={920} height={320} fill="#5C4033" />
          {[140, 260, 380, 500, 620, 740, 860].map((x) => (
            <line
              key={x}
              x1={x}
              y1={540}
              x2={x}
              y2={860}
              stroke="#1E161A"
              strokeWidth={3}
            />
          ))}
        </g>
      ) : null}

      {/* Zócalo y losa del piso en corte transversal */}
      <rect x={36} y={842} width={920} height={20} fill="#44353C" />
      <rect
        x={36}
        y={862}
        width={920}
        height={202}
        fill={`url(#labFloor-${variant})`}
      />

      {/* Capas del suelo / ducto técnico en corte transversal */}
      <line x1={36} y1={918} x2={956} y2={918} stroke="#475569" strokeWidth={2} opacity={0.35} />
      <line x1={36} y1={984} x2={956} y2={984} stroke="#475569" strokeWidth={2} opacity={0.28} />

      {/* Detalles de corte arquitectónico en muros laterales */}
      {[120, 210, 610, 700].map((y) => (
        <React.Fragment key={y}>
          <rect x={10} y={y} width={16} height={58} rx={4} fill="#2A344B" />
          <rect x={966} y={y} width={16} height={58} rx={4} fill="#2A344B" />
        </React.Fragment>
      ))}

      {/* Ventana nocturna a la izquierda */}
      <g transform="translate(82, 118)">
        <rect
          x={0}
          y={0}
          width={220}
          height={270}
          rx={16}
          fill={`url(#nightSky-${variant})`}
          stroke="#475569"
          strokeWidth={10}
        />
        <circle cx={64} cy={66} r={22} fill="#FDE68A" opacity={0.92} />
        <circle cx={74} cy={60} r={18} fill="#0B152A" />
        <circle cx={148} cy={52} r={3.5} fill="#E2E8F0" opacity={0.85} />
        <circle cx={176} cy={98} r={2.5} fill="#E2E8F0" opacity={0.75} />
        <circle cx={126} cy={118} r={2.5} fill="#BAE6FD" opacity={0.85} />
        <line x1={110} y1={0} x2={110} y2={270} stroke="#475569" strokeWidth={7} />
        <line x1={0} y1={135} x2={220} y2={135} stroke="#475569" strokeWidth={7} />
      </g>

      {/* Estante con manuales IBM / carpetas técnicas (solo variante 1981) */}
      {isVintage ? (
        <g transform="translate(350, 152)">
          <rect x={0} y={76} width={235} height={14} rx={6} fill="#5B4138" stroke="#1E293B" strokeWidth={4} />
          <rect x={16} y={14} width={28} height={62} rx={4} fill="#3B82F6" stroke="#1E293B" strokeWidth={3} />
          <rect x={48} y={22} width={24} height={54} rx={4} fill="#F59E0B" stroke="#1E293B" strokeWidth={3} />
          <rect x={76} y={10} width={30} height={66} rx={4} fill="#10B981" stroke="#1E293B" strokeWidth={3} />
          <rect x={112} y={26} width={24} height={50} rx={4} fill="#E2E8F0" stroke="#1E293B" strokeWidth={3} />
          <rect x={144} y={18} width={34} height={58} rx={4} fill="#64748B" stroke="#1E293B" strokeWidth={3} />
          <text
            x={186}
            y={64}
            fill="#94A3B8"
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={16}
            fontWeight={800}
          >
            BIOS
          </text>
        </g>
      ) : null}

      {/* Halo cálido de lámpara de escritorio */}
      <rect x={36} y={36} width={920} height={824} fill={`url(#deskLampGlow-${variant})`} />

      {/* Lámpara de escritorio clásica articulada a la derecha */}
      <g transform="translate(720, 210)">
        {/* Brazo */}
        <path
          d="M 145 450 L 168 235 L 92 140"
          stroke="#64748B"
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={168} cy={235} r={12} fill="#94A3B8" stroke="#1E293B" strokeWidth={4} />
        {/* Pantalla de la lámpara */}
        <path
          d="M 38 168 L 118 112 L 146 152 L 58 206 Z"
          fill={isVintage ? "#D97706" : "#334155"}
          stroke="#1E293B"
          strokeWidth={5}
          strokeLinejoin="round"
        />
        {/* Foco cálido */}
        <circle cx={68} cy={186} r={16} fill="#FEF08A" />
        {/* Cono de luz sutil */}
        <polygon
          points="52,196 140,150 20,450 -140,450"
          fill="#FDE68A"
          opacity={0.07 * lampIntensity}
        />
        {/* Base de lámpara sobre el escritorio */}
        <rect x={108} y={442} width={78} height={22} rx={10} fill="#475569" stroke="#1E293B" strokeWidth={4} />
      </g>

      {/* Escritorio en corte transversal */}
      <g transform="translate(80, 662)">
        {/* Tapa del escritorio */}
        <rect
          x={0}
          y={0}
          width={832}
          height={34}
          rx={10}
          fill={isVintage ? "#7C523E" : "#334155"}
          stroke="#1E293B"
          strokeWidth={5}
        />
        {/* Patas */}
        <rect
          x={28}
          y={34}
          width={26}
          height={166}
          rx={6}
          fill={isVintage ? "#5A3B2D" : "#1E293B"}
          stroke="#0F172A"
          strokeWidth={4}
        />
        <rect
          x={778}
          y={34}
          width={26}
          height={166}
          rx={6}
          fill={isVintage ? "#5A3B2D" : "#1E293B"}
          stroke="#0F172A"
          strokeWidth={4}
        />
      </g>

      {ambientTint ? (
        <rect x={36} y={36} width={920} height={1028} fill={ambientTint} opacity={0.14} />
      ) : null}
    </svg>
  );
};

/**
 * Personaje minimalista redondeado representando a David Bradley (IBM 1981)
 */
export const DavidBradleySvg: React.FC<{
  mood?: "coding" | "frustrated" | "eureka";
  scale?: number;
}> = ({ mood = "coding", scale = 1 }) => {
  return (
    <svg
      width={290 * scale}
      height={380 * scale}
      viewBox="0 0 290 380"
      fill="none"
    >
      {/* Silla de oficina vintage detrás */}
      <rect x={54} y={208} width={150} height={126} rx={26} fill="#334155" stroke="#0F172A" strokeWidth={6} />
      <rect x={118} y={334} width={22} height={38} rx={6} fill="#475569" stroke="#0F172A" strokeWidth={5} />

      {/* Torso con camisa celeste de ingeniero 1981 y corbata */}
      <path
        d="M 68 232 C 68 188 102 168 145 168 C 188 168 222 188 222 232 L 228 330 L 62 330 Z"
        fill="#BAE6FD"
        stroke="#0F172A"
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* Cuello de camisa y corbata oscura */}
      <path d="M 122 172 L 145 198 L 168 172" fill="#E0F2FE" stroke="#0F172A" strokeWidth={5} strokeLinejoin="round" />
      <path d="M 145 194 L 135 280 L 145 296 L 155 280 Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth={4} strokeLinejoin="round" />
      {/* Bolsillo con lapiceras (pocket protector 1981) */}
      <rect x={168} y={222} width={32} height={34} rx={6} fill="#E0F2FE" stroke="#0F172A" strokeWidth={4} />
      <line x1={176} y1={210} x2={176} y2={224} stroke="#EF4444" strokeWidth={4} strokeLinecap="round" />
      <line x1={186} y1={208} x2={186} y2={224} stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />

      {/* Cabeza redondeada */}
      <circle cx={145} cy={116} r={54} fill="#FBD5B5" stroke="#0F172A" strokeWidth={6} />

      {/* Pelo estilo 1981 (raya al costado castaño) */}
      <path
        d="M 92 108 C 90 66 118 52 152 54 C 184 56 202 74 198 106 C 184 88 164 84 140 86 C 118 88 104 94 92 108 Z"
        fill="#4A3528"
        stroke="#0F172A"
        strokeWidth={5}
        strokeLinejoin="round"
      />

      {/* Bigote suave estilo 1981 */}
      <path
        d="M 130 134 Q 145 128 160 134"
        stroke="#4A3528"
        strokeWidth={6}
        strokeLinecap="round"
      />

      {/* Lentes clásicos cuadrados de los 80 */}
      <rect x={108} y={102} width={30} height={22} rx={6} fill="rgba(224,242,254,0.35)" stroke="#1E293B" strokeWidth={4.5} />
      <rect x={152} y={102} width={30} height={22} rx={6} fill="rgba(224,242,254,0.35)" stroke="#1E293B" strokeWidth={4.5} />
      <line x1={138} y1={112} x2={152} y2={112} stroke="#1E293B" strokeWidth={4.5} />

      {/* Ojos según estado */}
      {mood === "frustrated" ? (
        <>
          <path d="M 116 110 L 130 116 M 130 110 L 116 116" stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M 160 110 L 174 116 M 174 110 L 160 116" stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
          {/* Boca frustrada */}
          <path d="M 134 148 Q 145 140 156 148" stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={123} cy={113} r={4} fill="#0F172A" />
          <circle cx={167} cy={113} r={4} fill="#0F172A" />
          {/* Sonrisa / concentración */}
          {mood === "eureka" ? (
            <path d="M 132 143 Q 145 156 158 143" stroke="#0F172A" strokeWidth={4.5} strokeLinecap="round" />
          ) : (
            <path d="M 135 145 Q 145 150 155 145" stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />
          )}
        </>
      )}

      {/* Brazos según estado */}
      {mood === "frustrated" ? (
        <>
          {/* Ambas manos agarrándose la cabeza */}
          <path
            d="M 74 218 C 44 185 48 124 88 106"
            stroke="#BAE6FD"
            strokeWidth={26}
            strokeLinecap="round"
          />
          <path
            d="M 74 218 C 44 185 48 124 88 106"
            stroke="#0F172A"
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={90} cy={104} r={16} fill="#FBD5B5" stroke="#0F172A" strokeWidth={5} />

          <path
            d="M 216 218 C 246 185 242 124 202 106"
            stroke="#BAE6FD"
            strokeWidth={26}
            strokeLinecap="round"
          />
          <path
            d="M 216 218 C 246 185 242 124 202 106"
            stroke="#0F172A"
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={200} cy={104} r={16} fill="#FBD5B5" stroke="#0F172A" strokeWidth={5} />
        </>
      ) : (
        <>
          {/* Brazos hacia adelante tecleando */}
          <path
            d="M 80 226 C 64 268 96 292 126 286"
            stroke="#BAE6FD"
            strokeWidth={24}
            strokeLinecap="round"
          />
          <circle cx={130} cy={286} r={15} fill="#FBD5B5" stroke="#0F172A" strokeWidth={5} />

          <path
            d="M 210 226 C 234 262 248 282 268 278"
            stroke="#BAE6FD"
            strokeWidth={24}
            strokeLinecap="round"
          />
          <circle cx={270} cy={278} r={15} fill="#FBD5B5" stroke="#0F172A" strokeWidth={5} />
        </>
      )}
    </svg>
  );
};

/**
 * Tecla mecánica iluminada (Ctrl / Alt / Supr) con profundidad 3D y glow menta/cian
 */
export const GlowingKeycapSvg: React.FC<{
  label: string;
  width?: number;
  active?: boolean;
  pressDepth?: number; // 0..1
  accentColor?: string;
}> = ({
  label,
  width = 176,
  active = false,
  pressDepth = 0,
  accentColor = CTRL_ALT_PALETTE.mint,
}) => {
  const shiftY = pressDepth * 10;

  return (
    <div
      style={{
        width,
        height: 126,
        position: "relative",
        filter: active
          ? `drop-shadow(0 0 26px ${accentColor}99) drop-shadow(0 12px 24px rgba(0,0,0,0.45))`
          : "drop-shadow(0 12px 20px rgba(0,0,0,0.45))",
      }}
    >
      <svg width={width} height={126} viewBox={`0 0 ${width} 126`} fill="none">
        {/* Base mecánica fija */}
        <rect
          x={4}
          y={22}
          width={width - 8}
          height={98}
          rx={22}
          fill={active ? "#0D3B2E" : "#1E293B"}
          stroke={active ? accentColor : "#475569"}
          strokeWidth={5}
        />

        {/* Tapa superior de la tecla (se hunde con pressDepth) */}
        <g transform={`translate(0, ${shiftY})`}>
          <rect
            x={8}
            y={8}
            width={width - 16}
            height={92}
            rx={18}
            fill={active ? "#134E4A" : "#334155"}
            stroke={active ? accentColor : "#64748B"}
            strokeWidth={5}
          />
          {/* Superficie interior cóncava */}
          <rect
            x={20}
            y={18}
            width={width - 40}
            height={70}
            rx={12}
            fill={active ? "rgba(52, 211, 153, 0.18)" : "rgba(15, 23, 42, 0.45)"}
            stroke={active ? `${accentColor}AA` : "rgba(255,255,255,0.08)"}
            strokeWidth={2.5}
          />
          <text
            x={width / 2}
            y={64}
            textAnchor="middle"
            fill={active ? "#ECFDF5" : "#E2E8F0"}
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={36}
            fontWeight={900}
            letterSpacing="0.02em"
          >
            {label}
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * IBM 5150 PC clásica de 1981 con monitor CRT fosforescente verde/negro
 */
export const IbmPcCrtSvg: React.FC<{
  screenState?: "booting" | "coding" | "frozen" | "rebooted";
  frame: number;
  width?: number;
}> = ({ screenState = "coding", frame, width = 390 }) => {
  const height = Math.round(width * 0.96);
  const blink = Math.floor(frame / 18) % 2 === 0;
  const isFrozen = screenState === "frozen";
  const isRebooted = screenState === "rebooted";

  return (
    <svg width={width} height={height} viewBox="0 0 390 375" fill="none">
      {/* Monitor CRT superior */}
      <rect
        x={38}
        y={14}
        width={314}
        height={230}
        rx={24}
        fill={CTRL_ALT_PALETTE.beigeCase}
        stroke="#0F172A"
        strokeWidth={6}
      />
      {/* Bisel interior del monitor */}
      <rect
        x={58}
        y={32}
        width={274}
        height={180}
        rx={16}
        fill="#2C2E33"
        stroke="#0F172A"
        strokeWidth={4}
      />
      {/* Pantalla CRT */}
      <rect
        x={70}
        y={44}
        width={250}
        height={156}
        rx={12}
        fill={isFrozen ? "#2A0F12" : CTRL_ALT_PALETTE.crtBg}
        stroke={isFrozen ? CTRL_ALT_PALETTE.coral : CTRL_ALT_PALETTE.mint}
        strokeWidth={3}
        strokeOpacity={0.65}
      />

      {/* Líneas de scanline CRT */}
      {[62, 82, 102, 122, 142, 162, 182].map((y) => (
        <line
          key={y}
          x1={74}
          y1={y}
          x2={316}
          y2={y}
          stroke={isFrozen ? CTRL_ALT_PALETTE.coral : CTRL_ALT_PALETTE.crtGreen}
          strokeWidth={1}
          opacity={0.14}
        />
      ))}

      {/* Contenido de pantalla CRT */}
      {isFrozen ? (
        <g>
          <text x={86} y={78} fill={CTRL_ALT_PALETTE.coral} fontFamily={BLUEPRINT_FONTS.mono} fontSize={16} fontWeight={800}>
            SYS HALT • ERR 0x4F
          </text>
          <text x={86} y={104} fill="#FCA5A5" fontFamily={BLUEPRINT_FONTS.mono} fontSize={14} fontWeight={700}>
            MEMORY LOCKED...
          </text>
          <rect x={86} y={122} width={218} height={36} rx={8} fill="rgba(255,107,74,0.22)" stroke={CTRL_ALT_PALETTE.coral} strokeWidth={2.5} />
          <text x={195} y={145} textAnchor="middle" fill="#FFF1F2" fontFamily={BLUEPRINT_FONTS.mono} fontSize={16} fontWeight={900}>
            CRASHEADO ⚠️
          </text>
        </g>
      ) : isRebooted ? (
        <g>
          <text x={86} y={84} fill={CTRL_ALT_PALETTE.mint} fontFamily={BLUEPRINT_FONTS.mono} fontSize={18} fontWeight={900}>
            IBM PC BIOS 1981
          </text>
          <text x={86} y={114} fill="#A7F3D0" fontFamily={BLUEPRINT_FONTS.mono} fontSize={16} fontWeight={800}>
            REINICIO: 1.0s ⚡
          </text>
          <text x={86} y={148} fill={CTRL_ALT_PALETTE.crtGreen} fontFamily={BLUEPRINT_FONTS.mono} fontSize={18} fontWeight={900}>
            {blink ? "READY > _" : "READY >"}
          </text>
        </g>
      ) : (
        <g>
          <text x={86} y={76} fill={CTRL_ALT_PALETTE.crtGreen} fontFamily={BLUEPRINT_FONTS.mono} fontSize={16} fontWeight={800}>
            IBM PC-DOS v1.0
          </text>
          <text x={86} y={102} fill="#86EFAC" fontFamily={BLUEPRINT_FONTS.mono} fontSize={14} fontWeight={700}>
            MOV AX, 0x1981
          </text>
          <text x={86} y={124} fill="#86EFAC" fontFamily={BLUEPRINT_FONTS.mono} fontSize={14} fontWeight={700}>
            INT 09h ; KEYBOARD
          </text>
          <text x={86} y={148} fill="#86EFAC" fontFamily={BLUEPRINT_FONTS.mono} fontSize={14} fontWeight={700}>
            CALL BIOS_BOOT
          </text>
          <text x={86} y={176} fill={CTRL_ALT_PALETTE.crtGreen} fontFamily={BLUEPRINT_FONTS.mono} fontSize={16} fontWeight={900}>
            {blink ? "A:\\> _" : "A:\\>"}
          </text>
        </g>
      )}

      {/* Logo IBM pequeño y LED encendido del CRT */}
      <rect x={82} y={221} width={44} height={12} rx={3} fill="#3B82F6" />
      <circle
        cx={298}
        cy={227}
        r={5}
        fill={isFrozen ? CTRL_ALT_PALETTE.coral : CTRL_ALT_PALETTE.mint}
      />

      {/* Base / Unidad central horizontal IBM 5150 */}
      <rect
        x={14}
        y={254}
        width={362}
        height={108}
        rx={16}
        fill={CTRL_ALT_PALETTE.beigeCase}
        stroke="#0F172A"
        strokeWidth={6}
      />
      {/* Rejillas de ventilación izquierda */}
      {[34, 48, 62, 76, 90, 104, 118].map((x) => (
        <rect key={x} x={x} y={278} width={6} height={60} rx={3} fill={CTRL_ALT_PALETTE.beigeShadow} />
      ))}

      {/* Dos disqueteras 5.25" clásicas */}
      <rect x={152} y={274} width={92} height={68} rx={8} fill="#1F2937" stroke="#0F172A" strokeWidth={4} />
      <rect x={162} y={302} width={72} height={10} rx={4} fill="#0F172A" />
      <rect x={186} y={298} width={24} height={18} rx={4} fill="#475569" />

      <rect x={256} y={274} width={92} height={68} rx={8} fill="#1F2937" stroke="#0F172A" strokeWidth={4} />
      <rect x={266} y={302} width={72} height={10} rx={4} fill="#0F172A" />
      <rect x={290} y={298} width={24} height={18} rx={4} fill="#475569" />

      {/* Interruptor rojo clásico al costado derecho */}
      <rect x={372} y={290} width={10} height={32} rx={4} fill="#EF4444" stroke="#0F172A" strokeWidth={3} />
    </svg>
  );
};
