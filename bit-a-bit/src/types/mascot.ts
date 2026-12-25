import { Easing, interpolate } from "remotion";

export type MascotMood = "normal" | "talking" | "thinking" | "success";
export type MascotAction =
  | "idle"
  | "typing"
  | "pointLeft"
  | "pointRight"
  | "celebrate";
export type MascotPoseMode = "full" | "bust";
export type MascotFacing = "left" | "right";
export type MascotSide = "left" | "right" | "center";
export type MascotStance = "grounded" | "walk";

export type MascotCueEffect = "errorPulse" | "highlightSnap" | "consolePop";

export type MascotCue = {
  id?: string;
  /** Inicio del evento contextual en segundos */
  fromSec: number;
  /** Fin del evento contextual en segundos */
  toSec: number;
  side?: MascotSide;
  facing?: MascotFacing;
  mood?: MascotMood;
  action?: MascotAction;
  effect?: MascotCueEffect;
  highlightTargetY?: number;
  /** Ajuste vertical fino dentro de la zona segura */
  offsetY?: number;
};

export type MascotBaseTimelineConfig = {
  thumbnailDurationSec: number;
  hookEndSec: number;
  explainAlternationSec: number;
  outroLeadSec: number;
  transitionDurationSec: number;
  safePositions: {
    centerThumb: { x: number; y: number; size: number };
    right: { x: number; y: number; size: number };
    left: { x: number; y: number; size: number };
  };
};

/**
 * Capa base fija de Bit a Bit:
 * - 0.0–0.5s: portada centrada debajo del título (frame 0 limpio, idle + normal)
 * - 0.5–6.0s: entra desde la derecha a esquina inferior derecha (typing + talking)
 * - Explicación: alterna bordes suavemente en arco respetando safe zones de TikTok
 * - Cierre: vuelve a idle + normal y sale limpio hacia la derecha
 */
export const DEFAULT_BIT_A_BIT_TIMELINE: MascotBaseTimelineConfig = {
  thumbnailDurationSec: 0.5,
  hookEndSec: 6.0,
  explainAlternationSec: 9.0,
  outroLeadSec: 3.5,
  transitionDurationSec: 1.2,
  safePositions: {
    centerThumb: { x: 540, y: 1120, size: 210 },
    right: { x: 825, y: 1520, size: 160 },
    left: { x: 185, y: 1520, size: 160 },
  },
};

export type MascotResolvedState = {
  x: number;
  y: number;
  size: number;
  opacity: number;
  side: MascotSide;
  facing: MascotFacing;
  mood: MascotMood;
  action: MascotAction;
  floating: boolean;
  moodStartFrame: number;
  actionStartFrame: number;
  highlightTargetY: number;
  effect?: MascotCueEffect;
  effectStartFrame?: number;
};

type ResolveParams = {
  frame: number;
  fps: number;
  durationInFrames: number;
  baseTimeline?: MascotBaseTimelineConfig;
  cues?: readonly MascotCue[];
};

function sideToX(side: MascotSide, cfg: MascotBaseTimelineConfig): number {
  if (side === "left") return cfg.safePositions.left.x;
  if (side === "right") return cfg.safePositions.right.x;
  return cfg.safePositions.centerThumb.x;
}

function getBaseExplainSide(
  timeSec: number,
  cfg: MascotBaseTimelineConfig
): MascotSide {
  if (timeSec < cfg.hookEndSec) return "right";
  const blockIdx = Math.floor(
    (timeSec - cfg.hookEndSec) / cfg.explainAlternationSec
  );
  return blockIdx % 2 === 0 ? "left" : "right";
}

export function resolveMascotTimelineState({
  frame,
  fps,
  durationInFrames,
  baseTimeline = DEFAULT_BIT_A_BIT_TIMELINE,
  cues = [],
}: ResolveParams): MascotResolvedState {
  const cfg = baseTimeline;
  const totalSec = durationInFrames / fps;
  const timeSec = frame / fps;
  const thumbEndFrame = Math.round(cfg.thumbnailDurationSec * fps);
  const hookEndFrame = Math.round(cfg.hookEndSec * fps);
  const outroStartSec = Math.max(cfg.hookEndSec, totalSec - cfg.outroLeadSec);
  const outroStartFrame = Math.round(outroStartSec * fps);

  // 1. PORTADA (0.0–0.5s): centrada y quieta (frame 0 limpio)
  if (frame < thumbEndFrame) {
    return {
      x: cfg.safePositions.centerThumb.x,
      y: cfg.safePositions.centerThumb.y,
      size: cfg.safePositions.centerThumb.size,
      opacity: 1,
      side: "center",
      facing: "right",
      mood: "normal",
      action: "idle",
      floating: false,
      moodStartFrame: 0,
      actionStartFrame: 0,
      highlightTargetY: 960,
    };
  }

  // 2. CAPA BASE: estado por defecto según fase (hook / explicación / cierre)
  let baseState: MascotResolvedState;

  if (frame < hookEndFrame) {
    // Hook: entra desde la derecha a esquina inferior derecha (typing, talking)
    const enterFrames = Math.round(0.85 * fps);
    const enterProgress = interpolate(
      frame,
      [thumbEndFrame, thumbEndFrame + enterFrames],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    );

    baseState = {
      x: interpolate(enterProgress, [0, 1], [1220, cfg.safePositions.right.x]),
      y: cfg.safePositions.right.y,
      size: cfg.safePositions.right.size,
      opacity: interpolate(enterProgress, [0, 0.25, 1], [0, 1, 1]),
      side: "right",
      facing: "left",
      mood: "talking",
      action: "typing",
      floating: true,
      moodStartFrame: thumbEndFrame,
      actionStartFrame: thumbEndFrame,
      highlightTargetY: 820,
    };
  } else if (frame < outroStartFrame) {
    // Explicación: alterna bordes en arco suave
    const blockIdx = Math.floor(
      (timeSec - cfg.hookEndSec) / cfg.explainAlternationSec
    );
    const blockStartSec =
      cfg.hookEndSec + blockIdx * cfg.explainAlternationSec;
    const blockStartFrame = Math.round(blockStartSec * fps);
    const targetSide: MascotSide = blockIdx % 2 === 0 ? "left" : "right";
    const prevSide: MascotSide = targetSide === "left" ? "right" : "left";

    const arcFrames = Math.round(cfg.transitionDurationSec * fps);
    const arcProgress = interpolate(
      frame,
      [blockStartFrame, blockStartFrame + arcFrames],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      }
    );

    const x = interpolate(
      arcProgress,
      [0, 1],
      [sideToX(prevSide, cfg), sideToX(targetSide, cfg)]
    );
    const arcLift = Math.sin(arcProgress * Math.PI) * -78;

    baseState = {
      x,
      y: cfg.safePositions.right.y + arcLift,
      size: cfg.safePositions.right.size,
      opacity: 1,
      side: targetSide,
      facing: targetSide === "left" ? "right" : "left",
      mood: targetSide === "left" ? "thinking" : "talking",
      action: targetSide === "left" ? "pointLeft" : "pointRight",
      floating: true,
      moodStartFrame: blockStartFrame,
      actionStartFrame: blockStartFrame,
      highlightTargetY: 840,
    };
  } else {
    // Cierre: vuelve a idle y sale limpiamente hacia la derecha
    const lastExplainSide = getBaseExplainSide(outroStartSec - 0.1, cfg);
    const lastCueBeforeOutro = [...cues]
      .reverse()
      .find((c) => c.fromSec < outroStartSec && c.side);
    const startSide = lastCueBeforeOutro?.side ?? lastExplainSide;
    const startX = sideToX(startSide, cfg);

    const exitStart = outroStartFrame + Math.round(0.9 * fps);
    const exitEnd = durationInFrames - Math.round(0.25 * fps);
    const exitProgress = interpolate(frame, [exitStart, exitEnd], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    });

    baseState = {
      x: interpolate(exitProgress, [0, 1], [startX, 1240]),
      y: cfg.safePositions.right.y - Math.sin(exitProgress * Math.PI) * 32,
      size: cfg.safePositions.right.size,
      opacity: interpolate(exitProgress, [0, 0.85, 1], [1, 1, 0]),
      side: startSide,
      facing: "right",
      mood: "normal",
      action: "idle",
      floating: true,
      moodStartFrame: outroStartFrame,
      actionStartFrame: outroStartFrame,
      highlightTargetY: 960,
    };
  }

  // 3. CAPA CONTEXTUAL: aplicar MascotCue activo si existe en este frame
  const activeCue = cues.find(
    (c) => timeSec >= c.fromSec && timeSec < c.toSec
  );
  if (!activeCue) {
    return baseState;
  }

  const cueStartFrame = Math.round(activeCue.fromSec * fps);
  const resolved: MascotResolvedState = {
    ...baseState,
    mood: activeCue.mood ?? baseState.mood,
    action: activeCue.action ?? baseState.action,
    facing: activeCue.facing ?? baseState.facing,
    highlightTargetY: activeCue.highlightTargetY ?? baseState.highlightTargetY,
    moodStartFrame: activeCue.mood ? cueStartFrame : baseState.moodStartFrame,
    actionStartFrame: activeCue.action
      ? cueStartFrame
      : baseState.actionStartFrame,
    effect: activeCue.effect,
    effectStartFrame: activeCue.effect ? cueStartFrame : undefined,
  };

  // Transición suave de borde si el cue fuerza un `side`
  if (activeCue.side) {
    const targetX = sideToX(activeCue.side, cfg);
    const prevCue = [...cues]
      .reverse()
      .find((c) => c.toSec <= activeCue.fromSec + 0.05 && c.side);
    const prevSide =
      prevCue?.side ?? getBaseExplainSide(Math.max(0.5, activeCue.fromSec - 0.1), cfg);
    const prevX = sideToX(prevSide, cfg);

    const moveFrames = Math.round(0.95 * fps);
    const moveProgress = interpolate(
      frame,
      [cueStartFrame, cueStartFrame + moveFrames],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      }
    );

    if (activeCue.effect === "consolePop") {
      // Asoma con rebote desde abajo junto a ConsoleBox
      const popProgress = interpolate(
        frame,
        [cueStartFrame, cueStartFrame + Math.round(0.85 * fps)],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.25)),
        }
      );
      resolved.x = targetX;
      resolved.y =
        interpolate(popProgress, [0, 1], [1740, cfg.safePositions.left.y]) +
        (activeCue.offsetY ?? 0);
      resolved.opacity = interpolate(popProgress, [0, 0.25, 1], [0, 1, 1]);
    } else {
      resolved.x = interpolate(moveProgress, [0, 1], [prevX, targetX]);
      const arcLift =
        prevX !== targetX ? Math.sin(moveProgress * Math.PI) * -72 : 0;
      resolved.y =
        cfg.safePositions.right.y + arcLift + (activeCue.offsetY ?? 0);
    }
    resolved.side = activeCue.side;
  } else if (activeCue.offsetY) {
    resolved.y += activeCue.offsetY;
  }

  return resolved;
}
