import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { BrandOutro } from "./scenes/BrandOutro";
import { EditorialStatement } from "./scenes/EditorialStatement";
import { IdeaHook } from "./scenes/IdeaHook";
import { ServiceApps } from "./scenes/ServiceApps";
import { ServiceSystems } from "./scenes/ServiceSystems";
import { ServiceWebs } from "./scenes/ServiceWebs";
import {
  PLAYCOMUN_REEL_FPS,
  PLAYCOMUN_REEL_HEIGHT,
  PLAYCOMUN_REEL_TOTAL_FRAMES,
  PLAYCOMUN_REEL_WIDTH,
  REEL_COLORS,
  SCENE_TIMINGS,
} from "./tokens";

export {
  PLAYCOMUN_REEL_FPS,
  PLAYCOMUN_REEL_HEIGHT,
  PLAYCOMUN_REEL_TOTAL_FRAMES,
  PLAYCOMUN_REEL_WIDTH,
};

export interface PlaycomunReelProps {
  /**
   * Activar únicamente cuando el video visual esté aprobado por el director
   * y se haya generado el archivo de voz en off (public/voiceover.mp3 o
   * assets/videos/PlaycomunReel/voiceover.mp3).
   */
  enableVoiceover?: boolean;
  /**
   * Ruta relativa al directorio público configurado en remotion.config.ts
   * (por defecto `videos/PlaycomunReel/voiceover.mp3`; también admite `voiceover.mp3`).
   */
  voiceoverFile?: string;
}

export const PlaycomunReel: React.FC<PlaycomunReelProps> = ({
  enableVoiceover = true,
  voiceoverFile = "audio/playcomun-reel-voiceover.mp3",
}) => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: REEL_COLORS.bg }}>
      {/* Pista de voz en off: desactivada hasta aprobación visual del video */}
      {enableVoiceover ? (
        <Audio src={staticFile(voiceoverFile)} volume={1.0} />
      ) : null}

      {/* SFX sutiles de transición entre escenas */}
      <Sequence from={SCENE_TIMINGS.serviceWebs.from - 2} durationInFrames={12} name="SFX Transición 01">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={SCENE_TIMINGS.serviceApps.from - 2} durationInFrames={12} name="SFX Transición 02">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={SCENE_TIMINGS.serviceSystems.from - 2} durationInFrames={12} name="SFX Transición 03">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={SCENE_TIMINGS.editorialStatement.from - 2} durationInFrames={12} name="SFX Transición Statement">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={SCENE_TIMINGS.brandOutro.from} durationInFrames={18} name="SFX Cierre">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.18} />
      </Sequence>

      {/* 1. IdeaHook (00–03 s | frames 0–90) */}
      <Sequence
        from={SCENE_TIMINGS.ideaHook.from}
        durationInFrames={SCENE_TIMINGS.ideaHook.durationInFrames}
        name="01 — IdeaHook"
      >
        <IdeaHook />
      </Sequence>

      {/* 2. ServiceWebs (03–07 s | frames 90–210) */}
      <Sequence
        from={SCENE_TIMINGS.serviceWebs.from}
        durationInFrames={SCENE_TIMINGS.serviceWebs.durationInFrames}
        name="02 — ServiceWebs"
      >
        <ServiceWebs />
      </Sequence>

      {/* 3. ServiceApps (07–11 s | frames 210–330) */}
      <Sequence
        from={SCENE_TIMINGS.serviceApps.from}
        durationInFrames={SCENE_TIMINGS.serviceApps.durationInFrames}
        name="03 — ServiceApps"
      >
        <ServiceApps />
      </Sequence>

      {/* 4. ServiceSystems (11–15 s | frames 330–450) */}
      <Sequence
        from={SCENE_TIMINGS.serviceSystems.from}
        durationInFrames={SCENE_TIMINGS.serviceSystems.durationInFrames}
        name="04 — ServiceSystems"
      >
        <ServiceSystems />
      </Sequence>

      {/* 5. EditorialStatement (15–17.5 s | frames 450–525) */}
      <Sequence
        from={SCENE_TIMINGS.editorialStatement.from}
        durationInFrames={SCENE_TIMINGS.editorialStatement.durationInFrames}
        name="05 — EditorialStatement"
      >
        <EditorialStatement />
      </Sequence>

      {/* 6. BrandOutro (17.5–20 s | frames 525–600) */}
      <Sequence
        from={SCENE_TIMINGS.brandOutro.from}
        durationInFrames={SCENE_TIMINGS.brandOutro.durationInFrames}
        name="06 — BrandOutro"
      >
        <BrandOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
