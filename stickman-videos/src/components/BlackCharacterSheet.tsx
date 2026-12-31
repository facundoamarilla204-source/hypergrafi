import React from "react";
import { AbsoluteFill } from "remotion";

const INK = "#0b0b10";
const HEAD_FILL = "#DFDFDF";
const BAND_RED = "#E52B2B";

interface LimbPoint {
  x: number;
  y: number;
}

const Limb: React.FC<{
  p0: LimbPoint;
  p1: LimbPoint;
  p2: LimbPoint;
  width?: number;
}> = ({ p0, p1, p2, width = 14 }) => (
  <path
    d={`M ${p0.x} ${p0.y} Q ${p1.x} ${p1.y} ${p2.x} ${p2.y}`}
    fill="none"
    stroke={INK}
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

/**
 * Banda rectangular roja (#E52B2B) con leve highlight, SIEMPRE en la muñeca izquierda anatómica.
 */
const RedWristband: React.FC<{ elbow: LimbPoint; hand: LimbPoint }> = ({
  elbow,
  hand,
}) => {
  const t = 0.82;
  const wx = elbow.x + (hand.x - elbow.x) * t;
  const wy = elbow.y + (hand.y - elbow.y) * t;
  const deg = (Math.atan2(hand.y - elbow.y, hand.x - elbow.x) * 180) / Math.PI;
  return (
    <g transform={`translate(${wx} ${wy}) rotate(${deg})`}>
      <rect
        x={-7}
        y={-10}
        width={14}
        height={20}
        rx={3.5}
        fill={BAND_RED}
        stroke={INK}
        strokeWidth={2.8}
      />
      <rect
        x={-3}
        y={-6.5}
        width={4.5}
        height={5}
        rx={1}
        fill="rgba(255,255,255,0.42)"
      />
    </g>
  );
};

type ExprKind =
  | "neutral"
  | "curioso"
  | "asombrado"
  | "panico"
  | "mareado"
  | "decidido"
  | "torcida";

const BlackHead: React.FC<{
  cx: number;
  cy: number;
  r?: number;
  view?: "front" | "threeQuarter" | "profileLeft" | "back";
  expr?: ExprKind;
  tiltDeg?: number;
  rimSide?: "none" | "right" | "left";
}> = ({
  cx,
  cy,
  r = 58,
  view = "front",
  expr = "neutral",
  tiltDeg = 0,
  rimSide = "right",
}) => {
  const clipId = `head-clip-${Math.round(cx)}-${Math.round(cy)}-${view}-${expr}`;

  const renderFace = () => {
    if (view === "back") return null;

    if (view === "profileLeft") {
      // Perfil mirando a la izquierda: un ojo visible cerca del borde izquierdo
      return (
        <g>
          <circle
            cx={-r * 0.48}
            cy={-4}
            r={12}
            fill="#ffffff"
            stroke={INK}
            strokeWidth={4}
          />
          <circle cx={-r * 0.53} cy={-4} r={4.8} fill={INK} />
          <path
            d={`M ${-r * 0.68} -22 Q ${-r * 0.48} -26 ${-r * 0.30} -21`}
            fill="none"
            stroke={INK}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <path
            d={`M ${-r * 0.64} 22 Q ${-r * 0.48} 27 ${-r * 0.34} 21`}
            fill="none"
            stroke={INK}
            strokeWidth={4.2}
            strokeLinecap="round"
          />
        </g>
      );
    }

    const shiftX = view === "threeQuarter" ? 13 : 0;
    const eyeSep = view === "threeQuarter" ? 19 : 21;
    const lx = shiftX - eyeSep;
    const rx = shiftX + eyeSep;
    const ey = -4;

    let eyeR = 12.5;
    let pupilR = 4.8;
    let lPupilOff = { x: 0, y: 0 };
    let rPupilOff = { x: 0, y: 0 };
    let lBrow = `M ${lx - 11} ${ey - 19} Q ${lx} ${ey - 23} ${lx + 11} ${ey - 19}`;
    let rBrow = `M ${rx - 11} ${ey - 19} Q ${rx} ${ey - 23} ${rx + 11} ${ey - 19}`;
    let mouth: React.ReactNode = (
      <path
        d={`M ${shiftX - 11} 23 Q ${shiftX} 30 ${shiftX + 11} 23`}
        fill="none"
        stroke={INK}
        strokeWidth={4.4}
        strokeLinecap="round"
      />
    );

    switch (expr) {
      case "curioso":
        eyeR = 14;
        pupilR = 5;
        lPupilOff = { x: 3.5, y: -1 };
        rPupilOff = { x: 3.5, y: -1 };
        lBrow = `M ${lx - 11} ${ey - 22} Q ${lx} ${ey - 27} ${lx + 11} ${ey - 21}`;
        rBrow = `M ${rx - 11} ${ey - 26} Q ${rx} ${ey - 33} ${rx + 11} ${ey - 25}`;
        mouth = (
          <ellipse cx={shiftX + 2} cy={25} rx={5.5} ry={6.5} fill={INK} />
        );
        break;
      case "asombrado":
        eyeR = 17.5;
        pupilR = 5.2;
        lBrow = `M ${lx - 12} ${ey - 27} Q ${lx} ${ey - 36} ${lx + 12} ${ey - 27}`;
        rBrow = `M ${rx - 12} ${ey - 27} Q ${rx} ${ey - 36} ${rx + 12} ${ey - 27}`;
        mouth = <ellipse cx={shiftX} cy={27} rx={9.5} ry={12} fill={INK} />;
        break;
      case "panico":
        eyeR = 18.5;
        pupilR = 3.0;
        lBrow = `M ${lx - 13} ${ey - 25} Q ${lx} ${ey - 36} ${lx + 12} ${ey - 29}`;
        rBrow = `M ${rx - 12} ${ey - 29} Q ${rx} ${ey - 36} ${rx + 13} ${ey - 25}`;
        mouth = (
          <ellipse
            cx={shiftX}
            cy={28}
            rx={13}
            ry={16}
            fill={INK}
          />
        );
        break;
      case "mareado":
        eyeR = 14.5;
        pupilR = 4.6;
        lPupilOff = { x: -4.5, y: -4.5 };
        rPupilOff = { x: 4.5, y: 4.5 };
        lBrow = `M ${lx - 12} ${ey - 21} Q ${lx} ${ey - 28} ${lx + 12} ${ey - 18}`;
        rBrow = `M ${rx - 12} ${ey - 18} Q ${rx} ${ey - 28} ${rx + 12} ${ey - 23}`;
        mouth = (
          <path
            d={`M ${shiftX - 15} 26 Q ${shiftX - 7.5} 19 ${shiftX} 26 Q ${shiftX + 7.5} 33 ${shiftX + 15} 26`}
            fill="none"
            stroke={INK}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
        );
        break;
      case "decidido":
        eyeR = 12.5;
        pupilR = 5.2;
        lBrow = `M ${lx - 12} ${ey - 22} L ${lx + 12} ${ey - 14}`;
        rBrow = `M ${rx - 12} ${ey - 14} L ${rx + 12} ${ey - 22}`;
        mouth = (
          <path
            d={`M ${shiftX - 12} 25 Q ${shiftX} 24 ${shiftX + 12} 23`}
            fill="none"
            stroke={INK}
            strokeWidth={4.8}
            strokeLinecap="round"
          />
        );
        break;
      case "torcida":
        eyeR = 13;
        pupilR = 4.8;
        lPupilOff = { x: 2, y: 0 };
        rPupilOff = { x: 2, y: 0 };
        lBrow = `M ${lx - 11} ${ey - 18} L ${lx + 11} ${ey - 18}`;
        rBrow = `M ${rx - 11} ${ey - 22} Q ${rx} ${ey - 31} ${rx + 11} ${ey - 21}`;
        mouth = (
          <path
            d={`M ${shiftX - 12} 26 Q ${shiftX + 2} 28 ${shiftX + 14} 19`}
            fill="none"
            stroke={INK}
            strokeWidth={4.6}
            strokeLinecap="round"
          />
        );
        break;
      default:
        break;
    }

    return (
      <g>
        {/* Ojos circulares blancos con pupilas negras centradas (sin brillos extra) */}
        <circle cx={lx} cy={ey} r={eyeR} fill="#ffffff" stroke={INK} strokeWidth={4} />
        <circle cx={lx + lPupilOff.x} cy={ey + lPupilOff.y} r={pupilR} fill={INK} />

        <circle cx={rx} cy={ey} r={eyeR} fill="#ffffff" stroke={INK} strokeWidth={4} />
        <circle cx={rx + rPupilOff.x} cy={ey + rPupilOff.y} r={pupilR} fill={INK} />

        {/* Cejas negras finas y arqueadas */}
        <path d={lBrow} fill="none" stroke={INK} strokeWidth={4.6} strokeLinecap="round" />
        <path d={rBrow} fill="none" stroke={INK} strokeWidth={4.6} strokeLinecap="round" />

        {/* Boca simple de trazo negro */}
        {mouth}
      </g>
    );
  };

  return (
    <g transform={`translate(${cx} ${cy}) rotate(${tiltDeg})`}>
      <defs>
        <clipPath id={clipId}>
          <circle cx={0} cy={0} r={r - 3} />
        </clipPath>
      </defs>
      <circle cx={0} cy={0} r={r} fill={HEAD_FILL} />
      {/* Rim light sutil coherente con el entorno oscuro 3D */}
      {rimSide !== "none" && (
        <g clipPath={`url(#${clipId})`}>
          <circle
            cx={rimSide === "right" ? r * 0.14 : -r * 0.14}
            cy={0}
            r={r}
            fill="none"
            stroke="rgba(186, 230, 253, 0.22)"
            strokeWidth={10}
          />
        </g>
      )}
      <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={9.5} />
      {renderFace()}
    </g>
  );
};

/**
 * Figura de cuerpo completo de BLACK (pies en y = 0)
 */
const BlackFullFigure: React.FC<{
  x: number;
  y: number;
  mode:
    | "front"
    | "threeQuarter"
    | "profileLeft"
    | "back"
    | "anticipation"
    | "squash"
    | "stretch";
}> = ({ x, y, mode }) => {
  let sx = 1;
  let sy = 1;
  let shadowRx = 52;
  let shadowOp = 0.55;
  let hip: LimbPoint = { x: 0, y: -128 };
  let sh: LimbPoint = { x: 0, y: -236 };
  let spineMid: LimbPoint = { x: 0, y: -182 };
  let head: LimbPoint = { x: 0, y: -302 };
  let headView: "front" | "threeQuarter" | "profileLeft" | "back" = "front";
  let expr: ExprKind = "neutral";
  let headTilt = 0;

  // Extremidades anatómicas: L = izquierda anatómica (SIEMPRE lleva la banda roja #E52B2B)
  let rKnee: LimbPoint = { x: -18, y: -64 };
  let rFoot: LimbPoint = { x: -24, y: 0 };
  let lKnee: LimbPoint = { x: 18, y: -64 };
  let lFoot: LimbPoint = { x: 24, y: 0 };

  let rElbow: LimbPoint = { x: -34, y: -178 };
  let rHand: LimbPoint = { x: -42, y: -116 };
  let lElbow: LimbPoint = { x: 34, y: -178 };
  let lHand: LimbPoint = { x: 42, y: -116 };

  let leftArmOnTop = true;

  switch (mode) {
    case "front":
      // De frente: muñeca izquierda anatómica está a la DERECHA del espectador (+x)
      headView = "front";
      break;

    case "threeQuarter":
      // 3/4 mirando a la derecha (idéntico a la referencia)
      headView = "threeQuarter";
      spineMid = { x: 4, y: -182 };
      rKnee = { x: -16, y: -64 };
      rFoot = { x: -32, y: 0 };
      lKnee = { x: 22, y: -64 };
      lFoot = { x: 34, y: 0 };
      // Brazo izquierdo anatómico (con banda roja) ligeramente hacia atrás/izquierda visible en caminata natural
      lElbow = { x: -26, y: -178 };
      lHand = { x: -42, y: -118 };
      rElbow = { x: 22, y: -178 };
      rHand = { x: 44, y: -124 };
      leftArmOnTop = true;
      break;

    case "profileLeft":
      // Perfil mirando a la izquierda: el lado izquierdo anatómico mira hacia la cámara
      headView = "profileLeft";
      spineMid = { x: -4, y: -182 };
      rKnee = { x: 12, y: -64 };
      rFoot = { x: 24, y: 0 };
      lKnee = { x: -12, y: -64 };
      lFoot = { x: -20, y: 0 };
      rElbow = { x: -18, y: -178 };
      rHand = { x: -34, y: -120 };
      lElbow = { x: 14, y: -176 };
      lHand = { x: 18, y: -114 };
      leftArmOnTop = true;
      break;

    case "back":
      // De espaldas: cabeza lisa sin rostro; muñeca izquierda anatómica está a la IZQUIERDA del espectador (-x)
      headView = "back";
      lElbow = { x: -34, y: -178 };
      lHand = { x: -42, y: -116 };
      rElbow = { x: 34, y: -178 };
      rHand = { x: 42, y: -116 };
      leftArmOnTop = true;
      break;

    case "anticipation":
      // Agachado en espiral listo para saltar hacia adelante
      headView = "threeQuarter";
      expr = "decidido";
      headTilt = -8;
      sx = 1.08;
      sy = 0.92;
      shadowRx = 62;
      hip = { x: -14, y: -96 };
      spineMid = { x: -6, y: -152 };
      sh = { x: 14, y: -202 };
      head = { x: 28, y: -264 };
      rKnee = { x: -34, y: -48 };
      rFoot = { x: -44, y: 0 };
      lKnee = { x: 34, y: -48 };
      lFoot = { x: 22, y: 0 };
      // Brazos echados hacia atrás en anticipación
      lElbow = { x: -28, y: -172 };
      lHand = { x: -66, y: -146 };
      rElbow = { x: -10, y: -162 };
      rHand = { x: -46, y: -128 };
      leftArmOnTop = true;
      break;

    case "squash":
      // Aplastado tras impacto (preservando volumen)
      headView = "front";
      expr = "asombrado";
      sx = 1.24;
      sy = 0.74;
      shadowRx = 76;
      shadowOp = 0.72;
      hip = { x: 0, y: -88 };
      spineMid = { x: 0, y: -142 };
      sh = { x: 0, y: -196 };
      head = { x: 0, y: -262 };
      rKnee = { x: -44, y: -42 };
      rFoot = { x: -48, y: 0 };
      lKnee = { x: 44, y: -42 };
      lFoot = { x: 48, y: 0 };
      rElbow = { x: -48, y: -156 };
      rHand = { x: -70, y: -108 };
      lElbow = { x: 48, y: -156 };
      lHand = { x: 70, y: -108 };
      leftArmOnTop = true;
      break;

    case "stretch":
      // Estirado en salto ascendente (preservando volumen, brazos abiertos en V para ver muñequera izquierda)
      headView = "front";
      expr = "curioso";
      sx = 0.82;
      sy = 1.18;
      shadowRx = 34;
      shadowOp = 0.28;
      hip = { x: 0, y: -146 };
      spineMid = { x: 0, y: -200 };
      sh = { x: 0, y: -254 };
      head = { x: 0, y: -320 };
      rKnee = { x: -14, y: -88 };
      rFoot = { x: -20, y: -32 };
      lKnee = { x: 14, y: -88 };
      lFoot = { x: 20, y: -32 };
      rElbow = { x: -58, y: -286 };
      rHand = { x: -96, y: -348 };
      lElbow = { x: 58, y: -286 };
      lHand = { x: 96, y: -348 };
      leftArmOnTop = true;
      break;
  }

  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Sombra de contacto en el suelo */}
      <ellipse
        cx={0}
        cy={6}
        rx={shadowRx}
        ry={13}
        fill={`rgba(3, 5, 12, ${shadowOp})`}
      />
      <g transform={`scale(${sx} ${sy})`}>
        {!leftArmOnTop && (
          <>
            <Limb p0={sh} p1={lElbow} p2={lHand} width={13} />
            <RedWristband elbow={lElbow} hand={lHand} />
          </>
        )}
        <Limb p0={hip} p1={rKnee} p2={rFoot} width={14} />
        <Limb p0={hip} p1={spineMid} p2={sh} width={16} />
        <Limb p0={hip} p1={lKnee} p2={lFoot} width={14} />
        <Limb p0={sh} p1={rElbow} p2={rHand} width={13} />
        {leftArmOnTop && (
          <>
            <Limb p0={sh} p1={lElbow} p2={lHand} width={13} />
            <RedWristband elbow={lElbow} hand={lHand} />
          </>
        )}
        <BlackHead
          cx={head.x}
          cy={head.y}
          r={58}
          view={headView}
          expr={expr}
          tiltDeg={headTilt}
          rimSide={mode === "profileLeft" ? "left" : "right"}
        />
      </g>
    </g>
  );
};

/**
 * Ficha visual (Character Sheet) oficial de BLACK — 2400x1600, fondo oscuro neutro, cero texto.
 * Fila 1: 4 vistas (frontal, 3/4, perfil, espalda)
 * Fila 2: 6 expresiones faciales (curioso, asombrado, pánico, mareado, decidido, sonrisa torcida)
 * Fila 3: 3 poses clave de animación (anticipation, squash, stretch)
 */
export const BlackCharacterSheet: React.FC = () => {
  const expressions: { expr: ExprKind; tilt: number }[] = [
    { expr: "curioso", tilt: 10 },
    { expr: "asombrado", tilt: 0 },
    { expr: "panico", tilt: -4 },
    { expr: "mareado", tilt: 7 },
    { expr: "decidido", tilt: 0 },
    { expr: "torcida", tilt: -5 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#141824" }}>
      <svg width={2400} height={1600} viewBox="0 0 2400 1600">
        <defs>
          <radialGradient id="studioBg" cx="50%" cy="35%" r="72%">
            <stop offset="0%" stopColor="#21293f" />
            <stop offset="65%" stopColor="#151a28" />
            <stop offset="100%" stopColor="#0d101a" />
          </radialGradient>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(186, 230, 253, 0.08)" />
            <stop offset="100%" stopColor="rgba(186, 230, 253, 0.0)" />
          </linearGradient>
        </defs>

        {/* Fondo neutro oscuro estilizado con iluminación volumétrica suave */}
        <rect x={0} y={0} width={2400} height={1600} fill="url(#studioBg)" />
        <polygon points="340,0 820,0 1020,1600 140,1600" fill="url(#beamGrad)" />
        <polygon points="1540,0 2020,0 2240,1600 1320,1600" fill="url(#beamGrad)" />

        {/* Panel Fila 1: 4 vistas turnaround */}
        <rect
          x={64}
          y={54}
          width={2272}
          height={520}
          rx={24}
          fill="rgba(12, 16, 28, 0.42)"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth={2}
        />
        <line
          x1={110}
          y1={515}
          x2={2290}
          y2={515}
          stroke="rgba(56, 189, 248, 0.22)"
          strokeWidth={2}
        />
        <BlackFullFigure x={380} y={506} mode="front" />
        <BlackFullFigure x={930} y={506} mode="threeQuarter" />
        <BlackFullFigure x={1480} y={506} mode="profileLeft" />
        <BlackFullFigure x={2020} y={506} mode="back" />

        {/* Panel Fila 2: 6 expresiones faciales */}
        <rect
          x={64}
          y={612}
          width={2272}
          height={330}
          rx={24}
          fill="rgba(12, 16, 28, 0.42)"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth={2}
        />
        {expressions.map((item, idx) => {
          const cx = 258 + idx * 376;
          return (
            <g key={item.expr}>
              <circle
                cx={cx}
                cy={777}
                r={122}
                fill="rgba(255, 255, 255, 0.025)"
                stroke="rgba(148, 163, 184, 0.08)"
                strokeWidth={2}
              />
              <BlackHead
                cx={cx}
                cy={777}
                r={82}
                view="front"
                expr={item.expr}
                tiltDeg={item.tilt}
                rimSide="right"
              />
            </g>
          );
        })}

        {/* Panel Fila 3: 3 poses clave de animación (Anticipation, Squash, Stretch) */}
        <rect
          x={64}
          y={980}
          width={2272}
          height={566}
          rx={24}
          fill="rgba(12, 16, 28, 0.42)"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth={2}
        />
        <line
          x1={110}
          y1={1488}
          x2={2290}
          y2={1488}
          stroke="rgba(56, 189, 248, 0.22)"
          strokeWidth={2}
        />
        <BlackFullFigure x={490} y={1478} mode="anticipation" />
        <BlackFullFigure x={1200} y={1478} mode="squash" />
        <BlackFullFigure x={1910} y={1478} mode="stretch" />
      </svg>
    </AbsoluteFill>
  );
};
