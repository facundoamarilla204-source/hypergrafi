import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export const PRIMERA_WEB_SFX_CONFIG = {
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
    crtPowerOn: {
      src: "sfx/primera-web/crt-poweron.wav",
      volume: 0.36,
    },
    mouseClick: {
      src: "sfx/primera-web/mouse-click.wav",
      volume: 0.42,
    },
    serverHum: {
      src: "sfx/primera-web/server-hum.wav",
      volume: 0.3,
    },
    netConnect: {
      src: "sfx/primera-web/net-connect.wav",
      volume: 0.36,
    },
  },
} as const;

export type PrimeraWebSfxName = keyof typeof PRIMERA_WEB_SFX_CONFIG.sounds;

type PrimeraWebSfxCueProps = {
  sound: PrimeraWebSfxName;
  from: number;
  volume?: number;
  durationInFrames?: number;
};

export const PrimeraWebSfxCue: React.FC<PrimeraWebSfxCueProps> = ({
  sound,
  from,
  volume,
  durationInFrames = 90,
}) => {
  if (!PRIMERA_WEB_SFX_CONFIG.enableSfx) {
    return null;
  }

  const entry = PRIMERA_WEB_SFX_CONFIG.sounds[sound];
  const finalVolume =
    (volume ?? entry.volume) * PRIMERA_WEB_SFX_CONFIG.masterVolume;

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
