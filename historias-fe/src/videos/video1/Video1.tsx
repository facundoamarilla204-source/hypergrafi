import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AudioTracks } from "../../shared/AudioTracks";
import { COLORS } from "../../shared/theme";
import type { BaseVideoProps } from "../../shared/types";
import { UIFrame } from "../../shared/UIFrame";
import { BoatIllustration } from "./components/BoatIllustration";
import { GoldenLight } from "./components/GoldenLight";
import { JesusCharacter } from "./components/JesusCharacter";
import { OceanWaves } from "./components/OceanWaves";
import { StormSky } from "./components/StormSky";

/**
 * Video 1 — Jesús calma la tormenta (Marcos 4:39)
 * 100% animated vector SVG composition at 60fps across 5 continuous scenes:
 * - Scene 1 (0s - 12s): Stormy night sky, parallax clouds, rain, lightning, rocking boat
 * - Scene 2 (12s - 21s): Smooth zoom to stern — Jesus sleeping peacefully, worried disciples, splashes
 * - Scene 3 (21s - 33s): Medium shot — Jesus standing at bow raising hand, "¡Calla, enmudece!" golden waves
 * - Scene 4 (33s - 43s): Mirror-calm golden ocean, parted clouds, sunbeams & floating golden particles
 * - Scene 5 (43s - 50s+): Serene wide closing shot with "Marcos 4:39"
 */
export const Video1: React.FC<BaseVideoProps> = ({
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
  const { durationInFrames, fps } = useVideoConfig();
  const t = frame / fps;
  const totalSec = durationInFrames / fps;

  // Timeline anchors synchronized with public/videos/video1/audio.mp3 (~67.7s)
  const SCENE2_START = 18.9;
  const SCENE3_START = 32.0;
  const COMMAND_TIME = 38.1; // "¡Calla, enmudece!"
  const SCENE4_START = 41.0;
  const SCENE5_START = 54.0;

  // Environmental transitions driven smoothly across scenes
  const cloudOpenProgress = interpolate(t, [COMMAND_TIME, 46.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const calmProgress = interpolate(t, [COMMAND_TIME + 0.5, 47.0], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const rainIntensity = interpolate(t, [COMMAND_TIME, COMMAND_TIME + 4.0], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lightningEnabled = t < COMMAND_TIME + 0.25;

  // Scene 2 camera zoom toward the stern (12s - 21s)
  const sternZoom = interpolate(
    t,
    [SCENE2_START - 0.5, SCENE2_START + 2.2, SCENE3_START - 0.6, SCENE3_START],
    [1, 1.46, 1.5, 1.5],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );
  const sternPanX = interpolate(
    t,
    [SCENE2_START - 0.5, SCENE2_START + 2.2],
    [0, 185],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );
  const sternPanY = interpolate(
    t,
    [SCENE2_START - 0.5, SCENE2_START + 2.2],
    [0, -90],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const splashIntensity = interpolate(
    t,
    [SCENE2_START, SCENE2_START + 1.2, SCENE3_START - 0.8, SCENE3_START],
    [0, 0.9, 0.9, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Scene 3 medium shot crossfade (21s - 33s)
  const scene3Opacity = interpolate(
    t,
    [SCENE3_START - 0.6, SCENE3_START + 0.5, SCENE4_START - 0.8, SCENE4_START + 0.6],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    },
  );

  // Wide boat layer opacity (visible in Scenes 1, 2, 4, 5; softly fades out behind Scene 3 medium shot)
  const wideBoatOpacity = 1 - scene3Opacity;

  // Camera Framing for the wide boat scene (Scenes 1-2 vs Scenes 4-5)
  const isPostScene3 = t >= SCENE4_START - 0.8;
  const cameraScale = isPostScene3
    ? interpolate(t, [SCENE4_START, SCENE5_START, totalSec], [1.04, 0.96, 0.92], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.sin),
      })
    : sternZoom;

  const cameraTranslateX = isPostScene3 ? 0 : sternPanX;
  const cameraTranslateY = isPostScene3
    ? interpolate(t, [SCENE4_START, SCENE5_START], [0, 32], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : sternPanY;

  // Golden sunbeams & particles (Scenes 4 & 5)
  const beamsIntensity = interpolate(t, [40.5, 45.5], [0, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const particlesIntensity = interpolate(t, [41.5, 45.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Closing verse card ("Marcos 4:39") in Scene 5
  const verseOpacity = interpolate(
    t,
    [SCENE5_START, SCENE5_START + 1.8],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const scene3LocalFrame = Math.max(0, frame - Math.round(SCENE3_START * fps));
  const commandLocalFrame = Math.round((COMMAND_TIME - SCENE3_START) * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.stormSkyTop }}>
      {/* Layer 1: Sky, Parallax Clouds, Rain, Lightning, Parting Dawn */}
      <StormSky
        calmProgress={calmProgress}
        cloudOpenProgress={cloudOpenProgress}
        rainIntensity={rainIntensity}
        lightningEnabled={lightningEnabled}
      />

      {/* Layer 2: Wide Boat & Ocean World (Scenes 1, 2, 4, 5) */}
      {wideBoatOpacity > 0.01 ? (
        <AbsoluteFill
          style={{
            opacity: wideBoatOpacity,
            scale: cameraScale,
            translate: `${cameraTranslateX}px ${cameraTranslateY}px`,
            transformOrigin: "50% 60%",
          }}
        >
          <OceanWaves calmProgress={calmProgress} layer="back" />
          <BoatIllustration
            calmProgress={calmProgress}
            showDisciples={t < SCENE3_START}
            showSleepingJesusInStern={t >= SCENE2_START - 1 && t < SCENE3_START + 0.5}
          />
          <OceanWaves
            calmProgress={calmProgress}
            layer="front"
            splashIntensity={splashIntensity}
          />
        </AbsoluteFill>
      ) : null}

      {/* Layer 3: Scene 3 Medium Shot — Jesus standing at bow commanding the storm */}
      {scene3Opacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: scene3Opacity }}>
          <OceanWaves calmProgress={calmProgress} layer="back" />
          <JesusCharacter
            localFrame={scene3LocalFrame}
            commandStartFrame={commandLocalFrame}
          />
          <OceanWaves calmProgress={calmProgress} layer="front" />
        </AbsoluteFill>
      ) : null}

      {/* Layer 4: Golden Sunbeams, Floating Particles & Closing "Marcos 4:39" */}
      <GoldenLight
        beamsIntensity={beamsIntensity}
        particlesIntensity={particlesIntensity}
        verseOpacity={verseOpacity}
        verseReference={verseReference}
        verseQuote={verseQuote}
      />

      {/* Subtle warm-dark edge vignette for editorial depth */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 46%, rgba(11, 13, 18, 0) 52%, rgba(11, 13, 18, 0.52) 100%)",
        }}
      />

      {/* Layer 5: Shared Series UI Frame (Top Pill + Progress Bar + Bottom Subtitles & Waveform) */}
      <UIFrame
        seriesBadge={seriesBadge}
        subtitles={subtitles}
        highlightKeywords={highlightKeywords}
      />

      {/* Layer 6: Audio (100% Voiceover + 12% Background Music with fade-in/fade-out) */}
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
