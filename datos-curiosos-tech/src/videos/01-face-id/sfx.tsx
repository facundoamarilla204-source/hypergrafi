import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export const SFX_CONFIG = {
  enableSfx: true,
  masterVolume: 0.68, // Mezcla balanceada para dejar espacio limpio a la voz en off
  sounds: {
    transitionWhoosh: {
      src: "sfx/tech/transition-whoosh.wav",
      volume: 0.22,
    },
    uiTick: {
      src: "sfx/tech/ui-tick.wav",
      volume: 0.26,
    },
    errorLock: {
      src: "sfx/tech/error-lock.wav",
      volume: 0.32,
    },
    irHum: {
      src: "sfx/tech/ir-hum.wav",
      volume: 0.24,
    },
    scanSweep: {
      src: "sfx/tech/scan-sweep.wav",
      volume: 0.24,
    },
    dataSync: {
      src: "sfx/tech/data-sync.wav",
      volume: 0.3,
    },
    unlockChime: {
      src: "sfx/tech/unlock-chime.wav",
      volume: 0.38,
    },
  },
} as const;

export type SfxName = keyof typeof SFX_CONFIG.sounds;

type SfxCueProps = {
  sound: SfxName;
  from: number;
  volume?: number;
  durationInFrames?: number;
};

export const SfxCue: React.FC<SfxCueProps> = ({
  sound,
  from,
  volume,
  durationInFrames = 90,
}) => {
  if (!SFX_CONFIG.enableSfx) {
    return null;
  }

  const entry = SFX_CONFIG.sounds[sound];
  const finalVolume = (volume ?? entry.volume) * SFX_CONFIG.masterVolume;

  return (
    <Sequence from={from} durationInFrames={durationInFrames} name={`sfx-${sound}-${from}`}>
      <Audio src={staticFile(entry.src)} volume={finalVolume} />
    </Sequence>
  );
};
