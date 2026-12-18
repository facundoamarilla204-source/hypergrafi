import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AudioTracks } from "../../shared/AudioTracks";
import { COLORS } from "../../shared/theme";
import type { BaseVideoProps } from "../../shared/types";
import { UIFrame } from "../../shared/UIFrame";
import { Scene1ValleyGoliath } from "./components/Scene1ValleyGoliath";
import { Scene2DavidStream } from "./components/Scene2DavidStream";
import { Scene3SlingShot } from "./components/Scene3SlingShot";
import { Scene4GoliathFall } from "./components/Scene4GoliathFall";
import { Scene5VictoryHill } from "./components/Scene5VictoryHill";

/**
 * Video 2 — David y Goliat (1 Samuel 17:45)
 * 100% animated 2D vector SVG composition at 60fps across 5 distinct camera shots:
 * - Scene 1 (0s - 13s): Low-angle Valley of Elah, towering Goliath & trembling soldiers
 * - Scene 2 (13s - 23s): Crystalline brook, David crouching to pick 5 smooth stones
 * - Scene 3 (23s - 34s): Fast lateral pan whirling sling + dynamic stone flight close-up
 * - Scene 4 (34s - 42s): Forehead impact flash, shock expression, forward fall & dust cloud
 * - Scene 5 (42s - 50s+): Golden sunset hilltop victory + "1 Samuel 17:45"
 */
export const Video2: React.FC<BaseVideoProps> = ({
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

  // Exact scene start anchors synchronized with public/videos/video2/audio.mp3 (~65.23s)
  const S2 = 19.1;
  const S3 = 34.0;
  const S4 = 43.2;
  const S5 = 49.6;

  const s1Opacity = interpolate(t, [S2 - 0.35, S2 + 0.15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const s2Opacity = interpolate(
    t,
    [S2 - 0.35, S2 + 0.15, S3 - 0.3, S3 + 0.15],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Fast action cut between flying stone (Scene 3) and forehead impact (Scene 4)
  const s3Opacity = interpolate(
    t,
    [S3 - 0.3, S3 + 0.15, S4 - 0.08, S4 + 0.05],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const s4Opacity = interpolate(
    t,
    [S4 - 0.08, S4 + 0.05, S5 - 0.45, S5 + 0.2],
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
      {/* Scene 1: Valley of Elah & Goliath */}
      {s1Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s1Opacity }}>
          <Scene1ValleyGoliath />
        </AbsoluteFill>
      ) : null}

      {/* Scene 2: David at the Crystalline Stream */}
      {s2Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s2Opacity }}>
          <Scene2DavidStream localFrame={s2LocalFrame} />
        </AbsoluteFill>
      ) : null}

      {/* Scene 3: Dynamic Sling Run & Stone Trajectory Close-Up */}
      {s3Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s3Opacity }}>
          <Scene3SlingShot localFrame={s3LocalFrame} />
        </AbsoluteFill>
      ) : null}

      {/* Scene 4: Forehead Impact & Fall of Goliath */}
      {s4Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s4Opacity }}>
          <Scene4GoliathFall localFrame={s4LocalFrame} />
        </AbsoluteFill>
      ) : null}

      {/* Scene 5: Golden Sunset Victory & "1 Samuel 17:45" */}
      {s5Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s5Opacity }}>
          <Scene5VictoryHill
            localFrame={s5LocalFrame}
            verseReference={verseReference}
            verseQuote={verseQuote}
          />
        </AbsoluteFill>
      ) : null}

      {/* Soft cinematic vignette for depth */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 46%, rgba(11, 13, 18, 0) 52%, rgba(11, 13, 18, 0.5) 100%)",
        }}
      />

      {/* Shared Series UI Frame */}
      <UIFrame
        seriesBadge={seriesBadge}
        subtitles={subtitles}
        highlightKeywords={highlightKeywords}
      />

      {/* Audio Tracks: 100% Voiceover + 12% Background Music with fade-in/out */}
      <AudioTracks
        voiceoverSrc={voiceoverSrc}
        musicSrc={musicSrc}
        musicVolume={musicVolume}
        musicFadeInSec={musicFadeInSec}
        musicFadeOutSec={musicFadeOutSec}
        hasVoiceover={availableAssets?.voiceover ?? false}
        hasMusic={availableAssets?.music ?? false}
      />
    </AbsoluteFill>
  );
};
