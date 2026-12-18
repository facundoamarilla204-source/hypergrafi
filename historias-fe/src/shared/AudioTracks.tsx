import React from "react";
import { Audio } from "@remotion/media";
import {
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface AudioTracksProps {
  voiceoverSrc: string;
  musicSrc: string;
  musicVolume: number;
  musicFadeInSec: number;
  musicFadeOutSec: number;
  hasVoiceover?: boolean;
  hasMusic?: boolean;
}

const BackgroundMusic: React.FC<{
  src: string;
  baseVolume: number;
  fadeInSec: number;
  fadeOutSec: number;
}> = ({ src, baseVolume, fadeInSec, fadeOutSec }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fadeInFrames = Math.max(1, Math.round(fadeInSec * fps));
  const fadeOutFrames = Math.max(1, Math.round(fadeOutSec * fps));
  const fadeOutStart = Math.max(
    fadeInFrames + 1,
    durationInFrames - fadeOutFrames,
  );

  const volume = interpolate(
    frame,
    [0, fadeInFrames, fadeOutStart, durationInFrames],
    [0, baseVolume, baseVolume, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return <Audio src={staticFile(src)} loop volume={volume} />;
};

/**
 * Shared audio layer:
 * - Main narration at 100% volume
 * - Background music at 12% volume with smooth fade-in and fade-out
 * Safely skips missing files so Remotion Studio always previews cleanly.
 */
export const AudioTracks: React.FC<AudioTracksProps> = ({
  voiceoverSrc,
  musicSrc,
  musicVolume,
  musicFadeInSec,
  musicFadeOutSec,
  hasVoiceover = false,
  hasMusic = false,
}) => {
  return (
    <>
      {hasVoiceover ? (
        <Audio src={staticFile(voiceoverSrc)} volume={1} />
      ) : null}
      {hasMusic ? (
        <BackgroundMusic
          src={musicSrc}
          baseVolume={musicVolume}
          fadeInSec={musicFadeInSec}
          fadeOutSec={musicFadeOutSec}
        />
      ) : null}
    </>
  );
};
