import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export const BUG_SFX_CONFIG = {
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
      volume: 0.24,
    },
    unlockChime: {
      src: "sfx/tech/unlock-chime.wav",
      volume: 0.36,
    },
    relayClatter: {
      src: "sfx/primer-bug/relay-clatter.wav",
      volume: 0.32,
    },
    sparkError: {
      src: "sfx/primer-bug/spark-error.wav",
      volume: 0.38,
    },
    discoveryChime: {
      src: "sfx/primer-bug/discovery-chime.wav",
      volume: 0.38,
    },
    tapePaper: {
      src: "sfx/primer-bug/tape-paper.wav",
      volume: 0.38,
    },
  },
} as const;

export type BugSfxName = keyof typeof BUG_SFX_CONFIG.sounds;

type BugSfxCueProps = {
  sound: BugSfxName;
  from: number;
  volume?: number;
  durationInFrames?: number;
};

export const BugSfxCue: React.FC<BugSfxCueProps> = ({
  sound,
  from,
  volume,
  durationInFrames = 90,
}) => {
  if (!BUG_SFX_CONFIG.enableSfx) {
    return null;
  }

  const entry = BUG_SFX_CONFIG.sounds[sound];
  const finalVolume = (volume ?? entry.volume) * BUG_SFX_CONFIG.masterVolume;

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
