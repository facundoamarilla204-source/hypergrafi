import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AudioTracks } from "../../shared/AudioTracks";
import { COLORS } from "../../shared/theme";
import type { BaseVideoProps } from "../../shared/types";
import { UIFrame } from "../../shared/UIFrame";
import { Scene1DecreePalace } from "./components/Scene1DecreePalace";
import { Scene2DanielWindow } from "./components/Scene2DanielWindow";
import { Scene3LionsDenSealed } from "./components/Scene3LionsDenSealed";
import { Scene4AngelDawn } from "./components/Scene4AngelDawn";
import { Scene5DanielPeace } from "./components/Scene5DanielPeace";

/**
 * Video 3 — Daniel en el foso de los leones (Daniel 6:22)
 * 100% animated 2D vector SVG composition at 60fps across 5 distinct scenes,
 * synchronized with ElevenLabs TTS (El faraon, v4 Turbo) and 4 custom SFX tracks.
 */
export const Video3: React.FC<BaseVideoProps> = ({
  seriesBadge,
  voiceoverSrc,
  musicSrc,
  musicVolume,
  musicFadeInSec,
  musicFadeOutSec,
  subtitles,
  highlightKeywords,
  verseReference,
  verseQuote,
  availableAssets,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Exact scene anchors synced with public/videos/video3/audio.mp3 (58.32s)
  const S2 = 16.5;
  const S3 = 25.8;
  const S4 = 34.8;
  const S5 = 47.7;

  const s1Opacity = interpolate(t, [S2 - 0.35, S2 + 0.15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const s2Opacity = interpolate(
    t,
    [S2 - 0.35, S2 + 0.15, S3 - 0.35, S3 + 0.15],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const s3Opacity = interpolate(
    t,
    [S3 - 0.35, S3 + 0.15, S4 - 0.35, S4 + 0.2],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const s4Opacity = interpolate(
    t,
    [S4 - 0.35, S4 + 0.2, S5 - 0.45, S5 + 0.2],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const s5Opacity = interpolate(t, [S5 - 0.45, S5 + 0.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const s2LocalFrame = Math.max(0, frame - Math.round(S2 * fps));
  const s3LocalFrame = Math.max(0, frame - Math.round(S3 * fps));
  const s4LocalFrame = Math.max(0, frame - Math.round(S4 * fps));
  const s5LocalFrame = Math.max(0, frame - Math.round(S5 * fps));

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.nightDeep }}>
      {/* Scene 1: Babylonian Palace Decree & Royal Seal */}
      {s1Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s1Opacity }}>
          <Scene1DecreePalace localFrame={frame} stampSec={8.5} />
        </AbsoluteFill>
      ) : null}

      {/* Scene 2: Daniel Opening Shutters & Kneeling Toward Jerusalem */}
      {s2Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s2Opacity }}>
          <Scene2DanielWindow localFrame={s2LocalFrame} />
        </AbsoluteFill>
      ) : null}

      {/* Scene 3: Inside the Dark Lions' Den — Stone Sealing Overhead */}
      {s3Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s3Opacity }}>
          <Scene3LionsDenSealed localFrame={s3LocalFrame} />
        </AbsoluteFill>
      ) : null}

      {/* Scene 4: Golden Dawn, Luminous Angel & Calm Lions */}
      {s4Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s4Opacity }}>
          <Scene4AngelDawn localFrame={s4LocalFrame} />
        </AbsoluteFill>
      ) : null}

      {/* Scene 5: Daniel Peaceful Close-Up & "Daniel 6:22" */}
      {s5Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s5Opacity }}>
          <Scene5DanielPeace
            localFrame={s5LocalFrame}
            verseReference={verseReference}
            verseQuote={verseQuote}
          />
        </AbsoluteFill>
      ) : null}

      {/* Subtle cinematic vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 46%, rgba(11, 13, 18, 0) 52%, rgba(11, 13, 18, 0.52) 100%)",
        }}
      />

      {/* Shared Series UI Frame */}
      <UIFrame
        seriesBadge={seriesBadge}
        subtitles={subtitles}
        highlightKeywords={highlightKeywords}
      />

      {/* Voiceover (100%) + Background Music (12% with fade-in/out) */}
      <AudioTracks
        voiceoverSrc={voiceoverSrc}
        musicSrc={musicSrc}
        musicVolume={musicVolume}
        musicFadeInSec={musicFadeInSec}
        musicFadeOutSec={musicFadeOutSec}
        hasVoiceover={availableAssets?.voiceover ?? false}
        hasMusic={availableAssets?.music ?? false}
      />

      {/* Subtle ElevenLabs Sound Effects synced to key visual beats */}
      <Audio
        src={staticFile("videos/video3/sfx/sello-pergamino.mp3")}
        from={Math.round(8.4 * fps)}
        volume={0.42}
      />
      <Audio
        src={staticFile("videos/video3/sfx/piedra-foso.mp3")}
        from={Math.round(28.5 * fps)}
        volume={0.36}
      />
      <Audio
        src={staticFile("videos/video3/sfx/rugido-calmo.mp3")}
        from={Math.round(31.8 * fps)}
        volume={0.28}
      />
      <Audio
        src={staticFile("videos/video3/sfx/luz-angelical.mp3")}
        from={Math.round(43.2 * fps)}
        volume={0.34}
      />
    </AbsoluteFill>
  );
};
