import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export const RAMAC_SFX_CONFIG = {
  enableSfx: true,
  masterVolume: 0.68,
  sounds: {
    transitionWhoosh: {
      src: "sfx/tech/transition-whoosh.wav",
      volume: 0.22,
    },
    uiTick: {
      src: "sfx/tech/ui-tick.wav",
      volume: 0.26,
    },
    unlockChime: {
      src: "sfx/tech/unlock-chime.wav",
      volume: 0.36,
    },
    motorSpin: {
      src: "sfx/disco-duro/motor-spin.wav",
      volume: 0.32,
    },
    armSeek: {
      src: "sfx/disco-duro/arm-seek.wav",
      volume: 0.36,
    },
    craneHoist: {
      src: "sfx/disco-duro/crane-hoist.wav",
      volume: 0.38,
    },
    scaleWhoosh: {
      src: "sfx/disco-duro/scale-whoosh.wav",
      volume: 0.34,
    },
  },
} as const;

export type RamacSfxName = keyof typeof RAMAC_SFX_CONFIG.sounds;

type RamacSfxCueProps = {
  sound: RamacSfxName;
  from: number;
  volume?: number;
  durationInFrames?: number;
};

export const RamacSfxCue: React.FC<RamacSfxCueProps> = ({
  sound,
  from,
  volume,
  durationInFrames = 90,
}) => {
  if (!RAMAC_SFX_CONFIG.enableSfx) {
    return null;
  }

  const entry = RAMAC_SFX_CONFIG.sounds[sound];
  const finalVolume = (volume ?? entry.volume) * RAMAC_SFX_CONFIG.masterVolume;

  return (
    <Sequence
      from={from}
      durationInFrames={durationInFrames}
      name={`sfx-${sound}-${from}`}
    >
      <Audio src={staticFile(entry.src)} volume={finalVolume} />
    </Sequence>
  );
};
