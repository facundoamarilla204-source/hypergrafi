import React from "react";

export type StickmanExpression =
  | "neutral"
  | "happy"
  | "laugh"
  | "surprised"
  | "angry"
  | "sad"
  | "suspicious"
  | "shock"
  | "smug"
  | "dizzy"
  | "sleepy"
  | "love";

export type StickmanPose =
  | "idle"
  | "walk"
  | "run"
  | "jump"
  | "celebrate"
  | "shrug"
  | "point"
  | "facepalm"
  | "think"
  | "panic"
  | "fall";

export type StickmanHat =
  | "none"
  | "crown"
  | "cap"
  | "topHat"
  | "headband"
  | "halo";

export type StickmanReaction =
  | "none"
  | "!"
  | "?"
  | "sweat"
  | "spark"
  | "heart"
  | "anger"
  | "zzz"
  | "lightbulb";

export interface Stickman2DProps {
  /** Posición X en el lienzo (en px, opcional si se posiciona por padre) */
  x?: number;
  /** Posición Y de los pies en el lienzo */
  y?: number;
  /** Escala general (1 = ~260px de alto) */
  scale?: number;
  /** Dirección a la que mira: 1 derecha, -1 izquierda */
  facing?: 1 | -1;
  /** Fase temporal en segundos para ciclos determinísticos (caminar, correr, respirar) */
  timeSec?: number;
  /** Expresión facial */
  expression?: StickmanExpression;
  /** Pose corporal */
  pose?: StickmanPose;
  /** Dirección de mirada (-1 a 1) */
  lookX?: number;
  lookY?: number;
  /** Parpadeo (0 abierto, 1 cerrado) */
  blink?: number;
  /** Inclinación del cuerpo en grados */
  tiltDeg?: number;
  /** Color de trazo (tinta) */
  inkColor?: string;
  /** Relleno de cabeza (blanco cartoon por defecto, o "transparent" para stickman clásico) */
  headFill?: string;
  /** Color de acento (sombrero, cinta, bufanda, etc.) */
  accentColor?: string;
  /** Accesorio en la cabeza */
  hat?: StickmanHat;
  /** Reacción flotante tipo cómic */
  reaction?: StickmanReaction;
  /** Mostrar sombra elíptica en el suelo */
  shadow?: boolean;
}

/**
 * Personaje Stickman 2D determinístico en SVG para Remotion Studio.
 * Inspirado en la expresividad y trazo grueso de /anim-cartoon, sin voces ni diálogos.
 */
export const Stickman2D: React.FC<Stickman2DProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  facing = 1,
  timeSec = 0,
  expression = "neutral",
  pose = "idle",
  lookX = 0,
  lookY = 0,
  blink = 0,
  tiltDeg = 0,
  inkColor = "#1c1424",
  headFill = "#ffffff",
  accentColor = "#ff4757",
  hat = "none",
  reaction = "none",
  shadow = true,
}) => {
  const breathe = Math.sin(timeSec * 3.2) * 2.5;
  const walkCycle = Math.sin(timeSec * 9.5);
  const runCycle = Math.sin(timeSec * 15);
  const panicShake = pose === "panic" ? Math.sin(timeSec * 42) * 4 : 0;

  // Coordenadas base en espacio local (pies en y = 0, cabeza hacia arriba)
  let hipY = -92;
  let shoulderY = -168 + breathe * 0.4;
  let headY = -218 + breathe;
  let bodyLean = tiltDeg;

  // Extremidades por defecto (idle)
  let lFoot: [number, number] = [-22, 0];
  let rFoot: [number, number] = [22, 0];
  let lKnee: [number, number] = [-16, -46];
  let rKnee: [number, number] = [16, -46];

  let lElbow: [number, number] = [-30, -134];
  let rElbow: [number, number] = [30, -134];
  let lHand: [number, number] = [-34, -96];
  let rHand: [number, number] = [34, -96];

  switch (pose) {
    case "walk": {
      const s = walkCycle;
      const liftL = Math.max(0, s) * 14;
      const liftR = Math.max(0, -s) * 14;
      hipY = -92 - Math.abs(s) * 6;
      shoulderY = -168 - Math.abs(s) * 6;
      headY = -218 - Math.abs(s) * 6;
      bodyLean += 6;
      lFoot = [-s * 34, -liftL];
      rFoot = [s * 34, -liftR];
      lKnee = [-s * 16 + 6, -48 - liftL * 0.6];
      rKnee = [s * 16 + 6, -48 - liftR * 0.6];
      lElbow = [s * 18, -134];
      rElbow = [-s * 18, -134];
      lHand = [s * 34, -104];
      rHand = [-s * 34, -104];
      break;
    }
    case "run": {
      const s = runCycle;
      hipY = -96 - Math.abs(s) * 14;
      shoulderY = -168 - Math.abs(s) * 14;
      headY = -216 - Math.abs(s) * 14;
      bodyLean += 18;
      lFoot = [-s * 48, -Math.max(0, s) * 28 - 4];
      rFoot = [s * 48, -Math.max(0, -s) * 28 - 4];
      lKnee = [-s * 20 + 18, -56 - Math.max(0, s) * 18];
      rKnee = [s * 20 + 18, -56 - Math.max(0, -s) * 18];
      lElbow = [s * 28 - 6, -138];
      rElbow = [-s * 28 - 6, -138];
      lHand = [s * 44 + 14, -148];
      rHand = [-s * 44 + 14, -148];
      break;
    }
    case "jump": {
      hipY = -114;
      shoulderY = -188;
      headY = -238;
      lKnee = [-26, -78];
      rKnee = [28, -72];
      lFoot = [-36, -34];
      rFoot = [16, -24];
      lElbow = [-42, -196];
      rElbow = [44, -198];
      lHand = [-52, -238];
      rHand = [54, -242];
      break;
    }
    case "celebrate": {
      const wave = Math.sin(timeSec * 12) * 10;
      hipY = -94 - Math.abs(Math.sin(timeSec * 6)) * 10;
      shoulderY = hipY - 76;
      headY = shoulderY - 50;
      lElbow = [-38, shoulderY - 24];
      rElbow = [38, shoulderY - 24];
      lHand = [-48 + wave, shoulderY - 68];
      rHand = [48 - wave, shoulderY - 68];
      break;
    }
    case "shrug": {
      lElbow = [-38, -136];
      rElbow = [38, -136];
      lHand = [-58, -158];
      rHand = [58, -158];
      break;
    }
    case "point": {
      lElbow = [-26, -134];
      lHand = [-28, -98];
      rElbow = [38, -162];
      rHand = [82, -170];
      break;
    }
    case "facepalm": {
      lElbow = [-26, -134];
      lHand = [-26, -98];
      rElbow = [38, -158];
      rHand = [12, -214];
      break;
    }
    case "think": {
      lElbow = [-24, -136];
      lHand = [8, -132];
      rElbow = [32, -148];
      rHand = [14, -186];
      break;
    }
    case "panic": {
      const w = Math.sin(timeSec * 28) * 8;
      lElbow = [-42, -176];
      rElbow = [42, -176];
      lHand = [-34 + w, -222];
      rHand = [34 - w, -222];
      lFoot = [-30, 0];
      rFoot = [30, 0];
      break;
    }
    case "fall": {
      bodyLean += 48;
      lKnee = [-34, -56];
      rKnee = [18, -68];
      lFoot = [-56, -22];
      rFoot = [44, -42];
      lElbow = [-46, -174];
      rElbow = [48, -188];
      lHand = [-74, -206];
      rHand = [72, -222];
      break;
    }
    default:
      break;
  }

  const strokeW = 10;
  const eyeOffsetX = lookX * 7;
  const eyeOffsetY = lookY * 5;
  const isBlinking = blink > 0.5;

  const renderFace = () => {
    const cx = eyeOffsetX;
    const cy = headY + eyeOffsetY;
    const lx = cx - 13;
    const rx = cx + 13;
    const ey = cy - 4;

    // Ojos
    let eyes: React.ReactNode = null;
    if (isBlinking || expression === "sleepy") {
      eyes = (
        <>
          <path d={`M ${lx - 6} ${ey} Q ${lx} ${ey + 5} ${lx + 6} ${ey}`} fill="none" stroke={inkColor} strokeWidth={4.5} strokeLinecap="round" />
          <path d={`M ${rx - 6} ${ey} Q ${rx} ${ey + 5} ${rx + 6} ${ey}`} fill="none" stroke={inkColor} strokeWidth={4.5} strokeLinecap="round" />
        </>
      );
    } else if (expression === "laugh" || expression === "happy") {
      eyes = (
        <>
          <path d={`M ${lx - 6} ${ey + 2} Q ${lx} ${ey - 7} ${lx + 6} ${ey + 2}`} fill="none" stroke={inkColor} strokeWidth={4.5} strokeLinecap="round" />
          <path d={`M ${rx - 6} ${ey + 2} Q ${rx} ${ey - 7} ${rx + 6} ${ey + 2}`} fill="none" stroke={inkColor} strokeWidth={4.5} strokeLinecap="round" />
        </>
      );
    } else if (expression === "surprised" || expression === "shock") {
      eyes = (
        <>
          <circle cx={lx} cy={ey} r={7.5} fill="#fff" stroke={inkColor} strokeWidth={4} />
          <circle cx={lx + lookX * 2} cy={ey + lookY * 2} r={2.5} fill={inkColor} />
          <circle cx={rx} cy={ey} r={7.5} fill="#fff" stroke={inkColor} strokeWidth={4} />
          <circle cx={rx + lookX * 2} cy={ey + lookY * 2} r={2.5} fill={inkColor} />
        </>
      );
    } else if (expression === "dizzy") {
      const spin = (timeSec * 240) % 360;
      eyes = (
        <>
          <g transform={`translate(${lx} ${ey}) rotate(${spin})`}>
            <path d="M -5 -5 L 5 5 M 5 -5 L -5 5" stroke={inkColor} strokeWidth={4} strokeLinecap="round" />
          </g>
          <g transform={`translate(${rx} ${ey}) rotate(${-spin})`}>
            <path d="M -5 -5 L 5 5 M 5 -5 L -5 5" stroke={inkColor} strokeWidth={4} strokeLinecap="round" />
          </g>
        </>
      );
    } else if (expression === "love") {
      eyes = (
        <>
          <circle cx={lx} cy={ey} r={6} fill={accentColor} />
          <circle cx={rx} cy={ey} r={6} fill={accentColor} />
        </>
      );
    } else {
      eyes = (
        <>
          <circle cx={lx} cy={ey} r={4.5} fill={inkColor} />
          <circle cx={rx} cy={ey} r={4.5} fill={inkColor} />
        </>
      );
    }

    // Cejas
    let brows: React.ReactNode = null;
    if (expression === "angry") {
      brows = (
        <>
          <line x1={lx - 7} y1={ey - 13} x2={lx + 7} y2={ey - 7} stroke={inkColor} strokeWidth={4.5} strokeLinecap="round" />
          <line x1={rx + 7} y1={ey - 13} x2={rx - 7} y2={ey - 7} stroke={inkColor} strokeWidth={4.5} strokeLinecap="round" />
        </>
      );
    } else if (expression === "sad") {
      brows = (
        <>
          <line x1={lx - 7} y1={ey - 7} x2={lx + 7} y2={ey - 13} stroke={inkColor} strokeWidth={4} strokeLinecap="round" />
          <line x1={rx + 7} y1={ey - 7} x2={rx - 7} y2={ey - 13} stroke={inkColor} strokeWidth={4} strokeLinecap="round" />
        </>
      );
    } else if (expression === "suspicious" || expression === "smug") {
      brows = (
        <>
          <line x1={lx - 7} y1={ey - 9} x2={lx + 7} y2={ey - 9} stroke={inkColor} strokeWidth={4} strokeLinecap="round" />
          <path d={`M ${rx - 7} ${ey - 11} Q ${rx} ${ey - 17} ${rx + 7} ${ey - 11}`} fill="none" stroke={inkColor} strokeWidth={4} strokeLinecap="round" />
        </>
      );
    } else if (expression === "surprised" || expression === "shock") {
      brows = (
        <>
          <path d={`M ${lx - 6} ${ey - 14} Q ${lx} ${ey - 19} ${lx + 6} ${ey - 14}`} fill="none" stroke={inkColor} strokeWidth={4} strokeLinecap="round" />
          <path d={`M ${rx - 6} ${ey - 14} Q ${rx} ${ey - 19} ${rx + 6} ${ey - 14}`} fill="none" stroke={inkColor} strokeWidth={4} strokeLinecap="round" />
        </>
      );
    }

    // Boca (expresiva, sin habla)
    const my = cy + 14;
    let mouth: React.ReactNode = (
      <line x1={cx - 8} y1={my} x2={cx + 8} y2={my} stroke={inkColor} strokeWidth={4} strokeLinecap="round" />
    );

    if (expression === "happy" || expression === "love") {
      mouth = <path d={`M ${cx - 11} ${my - 3} Q ${cx} ${my + 10} ${cx + 11} ${my - 3}`} fill="none" stroke={inkColor} strokeWidth={4.5} strokeLinecap="round" />;
    } else if (expression === "laugh") {
      mouth = <path d={`M ${cx - 13} ${my - 4} Q ${cx} ${my + 15} ${cx + 13} ${my - 4} Z`} fill={inkColor} stroke={inkColor} strokeWidth={3} strokeLinejoin="round" />;
    } else if (expression === "surprised") {
      mouth = <ellipse cx={cx} cy={my + 2} rx={6} ry={8} fill={inkColor} />;
    } else if (expression === "shock") {
      mouth = <ellipse cx={cx} cy={my + 3} rx={9} ry={12} fill={inkColor} />;
    } else if (expression === "angry" || expression === "sad") {
      mouth = <path d={`M ${cx - 10} ${my + 6} Q ${cx} ${my - 6} ${cx + 10} ${my + 6}`} fill="none" stroke={inkColor} strokeWidth={4.5} strokeLinecap="round" />;
    } else if (expression === "smug") {
      mouth = <path d={`M ${cx - 9} ${my + 2} Q ${cx + 2} ${my + 6} ${cx + 12} ${my - 5}`} fill="none" stroke={inkColor} strokeWidth={4.5} strokeLinecap="round" />;
    } else if (expression === "dizzy") {
      mouth = <path d={`M ${cx - 10} ${my} Q ${cx - 5} ${my - 5} ${cx} ${my} T ${cx + 10} ${my}`} fill="none" stroke={inkColor} strokeWidth={4} strokeLinecap="round" />;
    }

    return (
      <g>
        {eyes}
        {brows}
        {mouth}
      </g>
    );
  };

  const renderHat = () => {
    const topY = headY - 36;
    switch (hat) {
      case "crown":
        return (
          <path
            d={`M -22 ${topY + 4} L -26 ${topY - 22} L -9 ${topY - 8} L 0 ${topY - 28} L 9 ${topY - 8} L 26 ${topY - 22} L 22 ${topY + 4} Z`}
            fill="#ffd43b"
            stroke={inkColor}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        );
      case "cap":
        return (
          <g>
            <path d={`M -34 ${topY + 12} Q 0 ${topY - 24} 34 ${topY + 12} Z`} fill={accentColor} stroke={inkColor} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M 10 ${topY + 10} Q 42 ${topY + 6} 54 ${topY + 16} L 14 ${topY + 16} Z`} fill={accentColor} stroke={inkColor} strokeWidth={5} strokeLinejoin="round" />
          </g>
        );
      case "topHat":
        return (
          <g>
            <rect x={-38} y={topY + 2} width={76} height={9} rx={4} fill="#222028" stroke={inkColor} strokeWidth={4.5} />
            <rect x={-24} y={topY - 40} width={48} height={42} rx={4} fill="#222028" stroke={inkColor} strokeWidth={4.5} />
            <rect x={-24} y={topY - 12} width={48} height={10} fill={accentColor} />
          </g>
        );
      case "headband":
        return (
          <g>
            <rect x={-36} y={headY - 24} width={72} height={11} rx={4} fill={accentColor} stroke={inkColor} strokeWidth={4} />
            <path d={`M -36 ${headY - 19} L -56 ${headY - 28} M -36 ${headY - 16} L -54 ${headY - 10}`} stroke={accentColor} strokeWidth={7} strokeLinecap="round" />
          </g>
        );
      case "halo":
        return (
          <ellipse cx={0} cy={topY - 18} rx={28} ry={8} fill="none" stroke="#ffd43b" strokeWidth={6} />
        );
      default:
        return null;
    }
  };

  const renderReaction = () => {
    if (reaction === "none") return null;
    const floatY = Math.sin(timeSec * 8) * 4;
    const rx = 56;
    const ry = headY - 38 + floatY;

    switch (reaction) {
      case "!":
        return (
          <g transform={`translate(${rx} ${ry})`}>
            <text fontFamily="Nunito, sans-serif" fontWeight={900} fontSize={44} fill="#ff4757" stroke={inkColor} strokeWidth={7} paintOrder="stroke">
              !
            </text>
          </g>
        );
      case "?":
        return (
          <g transform={`translate(${rx} ${ry})`}>
            <text fontFamily="Nunito, sans-serif" fontWeight={900} fontSize={44} fill="#38bdf8" stroke={inkColor} strokeWidth={7} paintOrder="stroke">
              ?
            </text>
          </g>
        );
      case "sweat":
        return (
          <path
            d={`M ${rx - 10} ${headY - 22 + floatY} Q ${rx} ${headY - 40 + floatY} ${rx + 10} ${headY - 22 + floatY} A 10 10 0 1 1 ${rx - 10} ${headY - 22 + floatY}`}
            fill="#38bdf8"
            stroke={inkColor}
            strokeWidth={4}
          />
        );
      case "heart":
        return (
          <path
            d={`M ${rx} ${ry + 12} C ${rx - 22} ${ry - 4}, ${rx - 12} ${ry - 24}, ${rx} ${ry - 10} C ${rx + 12} ${ry - 24}, ${rx + 22} ${ry - 4}, ${rx} ${ry + 12} Z`}
            fill="#ff4757"
            stroke={inkColor}
            strokeWidth={4}
          />
        );
      case "anger":
        return (
          <g transform={`translate(${rx - 8} ${ry})`} stroke="#ff4757" strokeWidth={5} strokeLinecap="round" fill="none">
            <path d="M -10 -4 Q -4 -4 -4 -10 M 10 -4 Q 4 -4 4 -10 M -10 4 Q -4 4 -4 10 M 10 4 Q 4 4 4 10" />
          </g>
        );
      case "spark":
        return (
          <path
            d={`M ${rx} ${ry - 18} L ${rx + 5} ${ry - 5} L ${rx + 18} ${ry} L ${rx + 5} ${ry + 5} L ${rx} ${ry + 18} L ${rx - 5} ${ry + 5} L ${rx - 18} ${ry} L ${rx - 5} ${ry - 5} Z`}
            fill="#ffd43b"
            stroke={inkColor}
            strokeWidth={3.5}
          />
        );
      case "zzz":
        return (
          <text x={rx - 6} y={ry} fontFamily="Nunito, sans-serif" fontWeight={900} fontSize={28} fill="#a78bfa" stroke={inkColor} strokeWidth={5} paintOrder="stroke">
            Zzz
          </text>
        );
      case "lightbulb":
        return (
          <g transform={`translate(0 ${headY - 82 + floatY})`}>
            <circle cx={0} cy={0} r={16} fill="#fde047" stroke={inkColor} strokeWidth={4.5} />
            <rect x={-7} y={15} width={14} height={9} rx={3} fill="#94a3b8" stroke={inkColor} strokeWidth={3.5} />
            <path d="M 0 -28 L 0 -22 M -22 -14 L -17 -10 M 22 -14 L 17 -10" stroke="#fde047" strokeWidth={4.5} strokeLinecap="round" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <g transform={`translate(${x + panicShake} ${y}) scale(${scale * facing} ${scale})`}>
      {shadow && (
        <ellipse cx={0} cy={4} rx={42} ry={10} fill="rgba(18, 12, 30, 0.22)" />
      )}
      <g transform={`rotate(${bodyLean} 0 ${hipY})`}>
        {/* Piernas */}
        <path
          d={`M 0 ${hipY} L ${lKnee[0]} ${lKnee[1]} L ${lFoot[0]} ${lFoot[1]}`}
          fill="none"
          stroke={inkColor}
          strokeWidth={strokeW}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M 0 ${hipY} L ${rKnee[0]} ${rKnee[1]} L ${rFoot[0]} ${rFoot[1]}`}
          fill="none"
          stroke={inkColor}
          strokeWidth={strokeW}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Torso */}
        <line
          x1={0}
          y1={hipY}
          x2={0}
          y2={shoulderY}
          stroke={inkColor}
          strokeWidth={strokeW + 2}
          strokeLinecap="round"
        />
        {/* Brazos */}
        <path
          d={`M 0 ${shoulderY + 8} L ${lElbow[0]} ${lElbow[1]} L ${lHand[0]} ${lHand[1]}`}
          fill="none"
          stroke={inkColor}
          strokeWidth={strokeW - 1}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M 0 ${shoulderY + 8} L ${rElbow[0]} ${rElbow[1]} L ${rHand[0]} ${rHand[1]}`}
          fill="none"
          stroke={inkColor}
          strokeWidth={strokeW - 1}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Cabeza */}
        <circle
          cx={0}
          cy={headY}
          r={38}
          fill={headFill}
          stroke={inkColor}
          strokeWidth={strokeW - 1}
        />
        {renderFace()}
        {renderHat()}
        {renderReaction()}
      </g>
    </g>
  );
};
