import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export const MICROONDAS_SFX_CONFIG = {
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
    scanSweep: {
      src: "sfx/tech/scan-sweep.wav",
      volume: 0.25,
    },
    dataSync: {
      src: "sfx/tech/data-sync.wav",
      volume: 0.28,
    },
    unlockChime: {
      src: "sfx/tech/unlock-chime.wav",
      volume: 0.36,
    },
    microwaveHum: {
      src: "sfx/microondas/microwave-hum.wav",
      volume: 0.26,
    },
    microwaveSizzle: {
      src: "sfx/microondas/microwave-sizzle.wav",
      volume: 0.3,
    },
    microwaveDing: {
      src: "sfx/microondas/microwave-ding.wav",
      volume: 0.44,
    },
  },
} as const;

export type MicroondasSfxName = keyof typeof MICROONDAS_SFX_CONFIG.sounds;

type MicroondasSfxCueProps = {
  sound: MicroondasSfxName;
  from: number;
  volume?: number;
  durationInFrames?: number;
};

export const MicroondasSfxCue: React.FC<MicroondasSfxCueProps> = ({
  sound,
  from,
  volume,
  durationInFrames = 90,
}) => {
  if (!MICROONDAS_SFX_CONFIG.enableSfx) {
    return null;
  }

  const entry = MICROONDAS_SFX_CONFIG.sounds[sound];
  const finalVolume = (volume ?? entry.volume) * MICROONDAS_SFX_CONFIG.masterVolume;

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
