import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { IDE_COLORS } from "../theme/tokens";
import type {
  MascotAction,
  MascotCueEffect,
  MascotFacing,
  MascotMood,
  MascotPoseMode,
  MascotStance,
} from "../types/mascot";

export type {
  MascotAction,
  MascotCueEffect,
  MascotFacing,
  MascotMood,
  MascotPoseMode,
  MascotStance,
};

export type MascotBotProps = {
  /** Ancho base del personaje en px (el alto se ajusta según poseMode) */
  size?: number;
  mood?: MascotMood;
  action?: MascotAction;
  poseMode?: MascotPoseMode;
  facing?: MascotFacing;
  /** Prop opcional conservada por compatibilidad */
  stance?: MascotStance;
  /** Efecto contextual de micro-animación (errorPulse | highlightSnap | consolePop) */
  effect?: MascotCueEffect;
  /** Frame local en que se disparó el efecto contextual */
  effectStartFrame?: number;
  /**
   * Coordenada Y objetivo en pantalla (0..1920) o valor normalizado (-1..1)
   * para orientar sutilmente la mirada/cabeza y el brazo señalador.
   */
  highlightTargetY?: number;
  /** Frame local en que se activó el mood actual (para spring en `success`) */
  moodStartFrame?: number;
  /** Frame local en que se activó la acción actual (para spring en `celebrate`) */
  actionStartFrame?: number;
  /** Permite desactivar la flotación vertical */
  floating?: boolean;
  style?: React.CSSProperties;
};

function normalizeTargetY(targetY?: number): number {
  if (targetY === undefined) return 0;
  if (Math.abs(targetY) > 1.5) {
    return Math.max(-1, Math.min(1, (targetY - 960) / 700));
  }
  return Math.max(-1, Math.min(1, targetY));
}

export const MascotBot: React.FC<MascotBotProps> = ({
  size = 180,
  mood = "normal",
  action = "idle",
  poseMode = "full",
  facing = "right",
  effect,
  effectStartFrame = 0,
  highlightTargetY,
  moodStartFrame = 0,
  actionStartFrame,
  floating = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const effectiveActionStart = actionStartFrame ?? moodStartFrame;
  const framesInMood = Math.max(0, frame - moodStartFrame);
  const framesInAction = Math.max(0, frame - effectiveActionStart);
  const framesInEffect = Math.max(0, frame - effectStartFrame);

  // Micro-efectos contextuales (errorPulse, highlightSnap, consolePop)
  const effectSpring = effect
    ? spring({
        frame: framesInEffect,
        fps,
        config: { damping: 10, stiffness: 240, mass: 0.6 },
      })
    : 0;

  const errorShakeX =
    effect === "errorPulse" && framesInEffect < 28
      ? Math.sin(framesInEffect * 1.45) *
        interpolate(framesInEffect, [0, 28], [7, 0], {
          extrapolateRight: "clamp",
        })
      : 0;

  const snapScale =
    effect === "highlightSnap"
      ? interpolate(effectSpring, [0, 0.45, 1], [1, 1.1, 1])
      : effect === "consolePop"
        ? interpolate(effectSpring, [0, 0.5, 1], [0.92, 1.08, 1])
        : 1;

  const activeAccentColor =
    effect === "errorPulse" && framesInEffect < 45
      ? IDE_COLORS.error
      : IDE_COLORS.accent;

  const targetBias = normalizeTargetY(highlightTargetY);
  const facingSign = facing === "left" ? -1 : 1;

  // 1. Flotación continua sincronizada con Math.sin(frame / 15)
  const floatWave = Math.sin(frame / 15);

  const celebrateSpring =
    action === "celebrate"
      ? spring({
          frame: framesInAction,
          fps,
          config: { damping: 9, stiffness: 210, mass: 0.65 },
        })
      : 0;

  const celebrateLiftY =
    action === "celebrate"
      ? interpolate(celebrateSpring, [0, 0.35, 0.75, 1], [0, -14, -3, 0])
      : 0;

  const bodyFloatY = (floating ? floatWave * 6.5 : 0) + celebrateLiftY;

  // Sombra elíptica sutil anclada al plano inferior: se achica y aclara al subir
  const liftFactor = interpolate(bodyFloatY, [-18, 0, 7], [0, 0.65, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shadowRx = interpolate(liftFactor, [0, 1], [28, 44]);
  const shadowRy = interpolate(liftFactor, [0, 1], [4.5, 7]);
  const shadowOpacity = interpolate(liftFactor, [0, 1], [0.16, 0.38]);

  // 2. Parpadeo natural cada 105 frames (~1.75s @ 60fps)
  const blinkCycle = frame % 105;
  const eyeScaleY = interpolate(
    blinkCycle,
    [0, 95, 99, 102, 105],
    [1, 1, 0.12, 1, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // 3. Animación de cabeza y expresión (mood)
  const talkWave =
    mood === "talking"
      ? 0.5 + 0.5 * Math.sin(frame * 0.45) * Math.cos(frame * 0.19)
      : 0;
  const mouthScaleY = mood === "talking" ? 1 + talkWave * 0.65 : 1;
  const mouthScaleX = mood === "talking" ? 1 + talkWave * 0.12 : 1;

  const successSpring =
    mood === "success"
      ? spring({
          frame: framesInMood,
          fps,
          config: { damping: 8, stiffness: 220, mass: 0.6 },
        })
      : 0;

  const headTargetTilt = targetBias * 5 * facingSign;
  const headMoodTilt =
    mood === "thinking"
      ? interpolate(Math.sin(frame * 0.08), [-1, 1], [-5, 1.5])
      : mood === "success"
        ? interpolate(successSpring, [0, 0.45, 1], [0, -4, 0])
        : action === "typing"
          ? 2.2 * facingSign + Math.sin(frame * 0.25) * 1.1
          : floatWave * 1.4;

  const headRotate = headMoodTilt + headTargetTilt;
  const headBobY =
    action === "typing" ? Math.sin(frame * 0.5) * 1.5 : floatWave * 1.4;

  const eyeShiftX =
    (mood === "thinking" ? 3 : 0) +
    (facing === "left" ? -3.5 : 3.5) * (action === "idle" ? 0.5 : 1);
  const eyeShiftY = (mood === "thinking" ? -3 : 0) + targetBias * 4;

  const antennaBounceY =
    mood === "success"
      ? interpolate(successSpring, [0, 0.45, 1], [0, -11, 0])
      : 0;

  const orbScale =
    mood === "success"
      ? interpolate(successSpring, [0, 0.5, 1], [1, 1.34, 1.12])
      : mood === "thinking"
        ? 1 + Math.sin(frame * 0.16) * 0.09
        : 1;

  const orbGlowOpacity =
    mood === "success"
      ? interpolate(successSpring, [0, 0.5, 1], [0.22, 0.82, 0.54])
      : mood === "thinking"
        ? 0.35 + Math.sin(frame * 0.16) * 0.2
        : 0.24;

  const mouthPath =
    mood === "success"
      ? "M 105 168 Q 120 183 135 168"
      : mood === "thinking"
        ? "M 111 172 Q 120 171 129 170"
        : "M 110 170 Q 120 178 130 170";

  // 4. Brazos flotantes articulados desde el hombro (pivotes: izq (60,224), der (180,224))
  let leftArmRotate = 8 + floatWave * 4;
  let rightArmRotate = -8 - floatWave * 4;
  let leftArmOffsetY = floatWave * 1.2;
  let rightArmOffsetY = floatWave * 1.2;

  if (action === "typing") {
    const leftTap = Math.sin(frame * 0.65);
    const rightTap = Math.sin(frame * 0.65 + Math.PI);
    leftArmRotate = -32 + leftTap * 9;
    rightArmRotate = 32 + rightTap * 9;
    leftArmOffsetY = leftTap * 2.8;
    rightArmOffsetY = rightTap * 2.8;
  } else if (action === "pointLeft") {
    leftArmRotate = 68 + targetBias * 18 + Math.sin(frame * 0.12) * 3;
    rightArmRotate = -10 - floatWave * 3;
  } else if (action === "pointRight") {
    rightArmRotate = -68 - targetBias * 18 - Math.sin(frame * 0.12) * 3;
    leftArmRotate = 10 + floatWave * 3;
  } else if (action === "celebrate") {
    const cheerLift = interpolate(celebrateSpring, [0, 1], [0, 1]);
    const wave = Math.sin(frame * 0.24) * 7;
    leftArmRotate = interpolate(cheerLift, [0, 1], [8, 108]) + wave;
    rightArmRotate = interpolate(cheerLift, [0, 1], [-8, -108]) - wave;
  }

  // ViewBox y proporción según poseMode ("full" vs "bust")
  const viewBox = poseMode === "bust" ? "-24 18 288 240" : "-24 18 288 314";
  const aspectRatio = poseMode === "bust" ? 240 / 288 : 314 / 288;
  const computedHeight = Math.round(size * aspectRatio);

  const typingPulse = action === "typing" ? 0.55 + 0.45 * Math.sin(frame * 0.7) : 0;

  return (
    <div
      style={{
        width: size,
        height: computedHeight,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateX(${errorShakeX}px) scale(${snapScale})`,
        ...style,
      }}
    >
      <svg
        width={size}
        height={computedHeight}
        viewBox={viewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="mascotCyanGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={activeAccentColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor={activeAccentColor} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="mascotFloorShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#000000" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sombra elíptica sutil fija en el plano inferior, sincronizada con la flotación */}
        {poseMode === "full" ? (
          <ellipse
            cx={120}
            cy={316}
            rx={shadowRx}
            ry={shadowRy}
            fill="url(#mascotFloorShadow)"
            opacity={shadowOpacity}
          />
        ) : null}

        {/* Contenedor flotante completo (torso + brazos + cabeza) */}
        <g transform={`translate(0 ${bodyFloatY})`}>
          {/* ============================================================= */}
          {/* CAPA: LEFT ARM (extremidad redondeada flotante, pivote 60,224) */}
          {/* ============================================================= */}
          <g
            id="leftArm"
            transform={`translate(60 ${224 + leftArmOffsetY}) rotate(${leftArmRotate}) translate(-60 -224)`}
          >
            <rect
              x={44}
              y={220}
              width={20}
              height={54}
              rx={10}
              fill={IDE_COLORS.surface}
              stroke="#FFFFFF"
              strokeWidth={7.5}
              strokeLinejoin="round"
            />
          </g>

          {/* ============================================================= */}
          {/* CAPA: RIGHT ARM (extremidad redondeada flotante, pivote 180,224) */}
          {/* ============================================================= */}
          <g
            id="rightArm"
            transform={`translate(180 ${224 + rightArmOffsetY}) rotate(${rightArmRotate}) translate(-180 -224)`}
          >
            <rect
              x={176}
              y={220}
              width={20}
              height={54}
              rx={10}
              fill={IDE_COLORS.surface}
              stroke="#FFFFFF"
              strokeWidth={7.5}
              strokeLinejoin="round"
            />
          </g>

          {/* ============================================================= */}
          {/* CAPA: TORSO (cápsula/busto flotante que se estrecha abajo)    */}
          {/* ============================================================= */}
          <g id="torso">
            {/* Cuerpo cápsula redondeado con estrechamiento suave hacia abajo */}
            <path
              d="M 84 214 H 156 C 165 214 169 222 167 234 C 162 262 146 288 120 290 C 94 288 78 262 73 234 C 71 222 75 214 84 214 Z"
              fill={IDE_COLORS.surface}
              stroke="#FFFFFF"
              strokeWidth={9}
              strokeLinejoin="round"
            />

            {/* Contorno técnico interior muy sutil */}
            <path
              d="M 89 225 H 151"
              stroke={IDE_COLORS.border}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.85}
            />

            {/* Acento geométrico cian #38BDF8: franja horizontal con quiebre central */}
            <path
              d="M 87 244 L 107 244 L 120 253 L 133 244 L 153 244"
              stroke={activeAccentColor}
              strokeWidth={5.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={mood === "success" ? 1 : 0.92}
            />

            {/* Punto núcleo sutil debajo del quiebre */}
            <circle
              cx={120}
              cy={270}
              r={3.5}
              fill={activeAccentColor}
              opacity={mood === "success" ? 1 : 0.65}
            />
          </g>

          {/* Mini barra holográfica de tipeo cuando action === "typing" */}
          {action === "typing" ? (
            <g id="typingDeck" opacity={0.92}>
              <rect
                x={84}
                y={264}
                width={72}
                height={12}
                rx={6}
                fill={IDE_COLORS.bg}
                stroke={IDE_COLORS.accent}
                strokeWidth={2.5}
              />
              <circle
                cx={100}
                cy={270}
                r={2.2}
                fill={IDE_COLORS.accent}
                opacity={typingPulse}
              />
              <circle
                cx={113}
                cy={270}
                r={2.2}
                fill={IDE_COLORS.accent}
                opacity={1 - typingPulse * 0.5}
              />
              <circle
                cx={127}
                cy={270}
                r={2.2}
                fill={IDE_COLORS.accent}
                opacity={typingPulse}
              />
              <circle
                cx={140}
                cy={270}
                r={2.2}
                fill={IDE_COLORS.accent}
                opacity={1 - typingPulse * 0.5}
              />
            </g>
          ) : null}

          {/* ============================================================= */}
          {/* CAPA: HEAD (100% fiel al logo original, pivote en 120,204)    */}
          {/* ============================================================= */}
          <g
            id="head"
            transform={`translate(0 ${headBobY}) rotate(${headRotate} 120 204)`}
          >
            {/* Antena + círculo cian sólido (#38BDF8) */}
            <g transform={`translate(0 ${antennaBounceY})`}>
              <circle
                cx={120}
                cy={50}
                r={28 * orbScale}
                fill="url(#mascotCyanGlow)"
                opacity={orbGlowOpacity}
              />

              <line
                x1={120}
                y1={82}
                x2={120}
                y2={61}
                stroke="#FFFFFF"
                strokeWidth={10}
                strokeLinecap="round"
              />

              <g
                transform={`translate(120 50) scale(${orbScale}) translate(-120 -50)`}
              >
                <circle cx={120} cy={50} r={14} fill={activeAccentColor} />
              </g>
            </g>

            {/* Oreja izquierda */}
            <path
              d="M 54 123 H 49 C 38 123 34 131 34 143 C 34 155 38 163 49 163 H 54"
              stroke="#FFFFFF"
              strokeWidth={10}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Oreja derecha */}
            <path
              d="M 186 123 H 191 C 202 123 206 131 206 143 C 206 155 202 163 191 163 H 186"
              stroke="#FFFFFF"
              strokeWidth={10}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Cabeza cuadrada redondeada */}
            <rect
              x={54}
              y={82}
              width={132}
              height={122}
              rx={26}
              ry={26}
              fill={IDE_COLORS.bg}
              stroke="#FFFFFF"
              strokeWidth={10}
              strokeLinejoin="round"
            />

            {/* Ojos en forma de corchetes < > con parpadeo natural */}
            <g
              transform={`translate(${eyeShiftX} ${eyeShiftY}) translate(120 140) scale(1 ${eyeScaleY}) translate(-120 -140)`}
            >
              <path
                d="M 97 126 L 81 140 L 97 154"
                stroke="#FFFFFF"
                strokeWidth={10}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 143 126 L 159 140 L 143 154"
                stroke="#FFFFFF"
                strokeWidth={10}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Sonrisa curva con animación de habla / éxito */}
            <g
              transform={`translate(120 172) scale(${mouthScaleX} ${mouthScaleY}) translate(-120 -172)`}
            >
              <path
                d={mouthPath}
                stroke="#FFFFFF"
                strokeWidth={9.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
};
