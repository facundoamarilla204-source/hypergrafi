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
import { Scene1TrappedShore } from "./components/Scene1TrappedShore";
import { Scene2MosesCalm } from "./components/Scene2MosesCalm";
import { Scene3SeaParting } from "./components/Scene3SeaParting";
import { Scene4DryCrossing } from "./components/Scene4DryCrossing";
import { Scene5DawnClosing } from "./components/Scene5DawnClosing";
import { VIDEO4_SFX_PATHS } from "./config";

/**
 * Video 4 — Moisés abre el Mar Rojo (Éxodo 14:13)
 * 100% animated 2D vector SVG composition at 60fps across 5 distinct scenes,
 * designed for ElevenLabs TTS + 3 subtle custom SFX tracks.
 */
export const Video4: React.FC<BaseVideoProps> = ({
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

  // Exact scene anchors synced with public/videos/video4/audio.mp3 (55.28s)
  const S2 = 17.4;
  const S3 = 25.7;
  const S4 = 34.8;
  const S5 = 41.35;

  const s1Opacity = interpolate(t, [S2 - 0.4, S2 + 0.2], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const s2Opacity = interpolate(
    t,
    [S2 - 0.4, S2 + 0.2, S3 - 0.4, S3 + 0.2],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const s3Opacity = interpolate(
    t,
    [S3 - 0.4, S3 + 0.2, S4 - 0.45, S4 + 0.2],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const s4Opacity = interpolate(
    t,
    [S4 - 0.45, S4 + 0.2, S5 - 0.45, S5 + 0.2],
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

  const sfx = availableAssets?.sfx;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.nightDeep }}>
      {/* Scene 1 (0s - 12s): Trapped at the Red Sea Shore */}
      {s1Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s1Opacity }}>
          <Scene1TrappedShore localFrame={frame} />
        </AbsoluteFill>
      ) : null}

      {/* Scene 2 (12s - 22s): Moses' Calm Resolve in the Wind */}
      {s2Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s2Opacity }}>
          <Scene2MosesCalm localFrame={s2LocalFrame} />
        </AbsoluteFill>
      ) : null}

      {/* Scene 3 (22s - 34s): Staff Raised & The Red Sea Parting */}
      {s3Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s3Opacity }}>
          <Scene3SeaParting localFrame={s3LocalFrame} />
        </AbsoluteFill>
      ) : null}

      {/* Scene 4 (34s - 43s): Crossing Inside the Dry Seabed Corridor */}
      {s4Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s4Opacity }}>
          <Scene4DryCrossing localFrame={s4LocalFrame} />
        </AbsoluteFill>
      ) : null}

      {/* Scene 5 (43s - 50s): Sunlit Opposite Shore & "Éxodo 14:13" */}
      {s5Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: s5Opacity }}>
          <Scene5DawnClosing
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

      {/* Shared Series UI Frame ("UN MINUTO CON DIOS" + Subtitles + Waveform) */}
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

      {/* Subtle ElevenLabs Sound Effects synced to key audio beats */}
      {sfx?.vientoNoche ? (
        <Audio
          src={staticFile(VIDEO4_SFX_PATHS.vientoNoche)}
          from={Math.round(28.2 * fps)}
          volume={0.28}
        />
      ) : null}
      {sfx?.aguaAbriendose ? (
        <Audio
          src={staticFile(VIDEO4_SFX_PATHS.aguaAbriendose)}
          from={Math.round(31.2 * fps)}
          volume={0.38}
        />
      ) : null}
      {sfx?.luzAmanecer ? (
        <Audio
          src={staticFile(VIDEO4_SFX_PATHS.luzAmanecer)}
          from={Math.round(41.4 * fps)}
          volume={0.34}
        />
      ) : null}
    </AbsoluteFill>
  );
};
