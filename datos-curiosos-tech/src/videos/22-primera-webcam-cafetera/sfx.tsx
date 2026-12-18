import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export const PRIMERA_WEBCAM_SFX_CONFIG = {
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
    stairsSteps: {
      src: "sfx/primera-webcam/stairs-steps.wav",
      volume: 0.4,
    },
    emptyBuzz: {
      src: "sfx/primera-webcam/empty-buzz.wav",
      volume: 0.36,
    },
    cameraShutter: {
      src: "sfx/primera-webcam/camera-shutter.wav",
      volume: 0.44,
    },
    globalConnect: {
      src: "sfx/primera-webcam/global-connect.wav",
      volume: 0.38,
    },
  },
} as const;

export type PrimeraWebcamSfxName = keyof typeof PRIMERA_WEBCAM_SFX_CONFIG.sounds;

type PrimeraWebcamSfxCueProps = {
  sound: PrimeraWebcamSfxName;
  from: number;
  volume?: number;
  durationInFrames?: number;
};

export const PrimeraWebcamSfxCue: React.FC<PrimeraWebcamSfxCueProps> = ({
  sound,
  from,
  volume,
  durationInFrames = 90,
}) => {
  if (!PRIMERA_WEBCAM_SFX_CONFIG.enableSfx) {
    return null;
  }

  const entry = PRIMERA_WEBCAM_SFX_CONFIG.sounds[sound];
  const finalVolume =
    (volume ?? entry.volume) * PRIMERA_WEBCAM_SFX_CONFIG.masterVolume;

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
