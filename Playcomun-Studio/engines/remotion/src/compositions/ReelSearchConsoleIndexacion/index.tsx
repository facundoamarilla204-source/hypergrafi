import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../design-system/tokens";
import { GSC_REEL_CAPTIONS } from "./captions";
import { GscKaraokeCaptions } from "./components/GscKaraokeCaptions";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02DomainVerify } from "./scenes/Scene02DomainVerify";
import { Scene03Sitemap } from "./scenes/Scene03Sitemap";
import { Scene04UrlInspect } from "./scenes/Scene04UrlInspect";
import { Scene05BlockingCheck } from "./scenes/Scene05BlockingCheck";
import { Scene06FollowUpOutro } from "./scenes/Scene06FollowUpOutro";
import {
  GSC_COLORS,
  GSC_REEL_FPS,
  GSC_REEL_HEIGHT,
  GSC_REEL_TOTAL_FRAMES,
  GSC_REEL_WIDTH,
  GSC_SCENE_TIMINGS,
} from "./tokens";

export {
  GSC_REEL_FPS,
  GSC_REEL_HEIGHT,
  GSC_REEL_TOTAL_FRAMES,
  GSC_REEL_WIDTH,
};

/**
 * Reel educativo: Cómo indexar tu web en Google Search Console (sin decir "paso 1/2/3").
 * Sincronizado palabra por palabra con voiceover (eleven_v4_turbo, -14 LUFS) y SFX de clicks.
 */
export const ReelSearchConsoleIndexacion: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: GSC_COLORS.bg }}>
      {/* Voz en off definitiva (eleven_v4_turbo, Facundo - Rhythmic and Expressive) */}
      <Audio
        src={staticFile("audio/reel-search-console-voiceover.mp3")}
        volume={1.0}
      />

      {/* Música editorial sutil debajo de la locución */}
      <Audio
        src={staticFile("music/tech-editorial-bed-40s.wav")}
        volume={0.05}
        loop
      />

      {/* SFX sutiles de transición entre escenas */}
      <Sequence from={GSC_SCENE_TIMINGS.domainVerify.from - 2} durationInFrames={12} name="SFX Whoosh S2">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.sitemap.from - 2} durationInFrames={12} name="SFX Whoosh S3">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.urlInspect.from - 2} durationInFrames={12} name="SFX Whoosh S4">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.blockingCheck.from - 2} durationInFrames={12} name="SFX Whoosh S5">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.followUpOutro.from - 2} durationInFrames={12} name="SFX Whoosh S6">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.12} />
      </Sequence>

      {/* SFX de clicks del cursor sincronizados con cada acción en pantalla */}
      <Sequence from={GSC_SCENE_TIMINGS.domainVerify.from + 84} durationInFrames={6} name="SFX Click Dominio">
        <Audio src={staticFile("sfx/click.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.domainVerify.from + 242} durationInFrames={6} name="SFX Click Verificar DNS">
        <Audio src={staticFile("sfx/click.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.sitemap.from + 64} durationInFrames={6} name="SFX Click Input Sitemap">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.sitemap.from + 164} durationInFrames={8} name="SFX Click Enviar Sitemap">
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.urlInspect.from + 64} durationInFrames={6} name="SFX Click Search Bar">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.urlInspect.from + 176} durationInFrames={10} name="SFX Click Solicitar Indexación">
        <Audio src={staticFile("sfx/pop.wav")} volume={0.19} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.blockingCheck.from + 74} durationInFrames={6} name="SFX Click Robots">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.blockingCheck.from + 188} durationInFrames={6} name="SFX Click Noindex">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.followUpOutro.from + 204} durationInFrames={8} name="SFX Click Validar">
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={GSC_SCENE_TIMINGS.followUpOutro.from + 324} durationInFrames={18} name="SFX Cierre Playcomun">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.16} />
      </Sequence>

      {/* Escena 01 — Gancho (00.00–11.83 s) */}
      <Sequence
        from={GSC_SCENE_TIMINGS.hook.from}
        durationInFrames={GSC_SCENE_TIMINGS.hook.durationInFrames}
        name="01 — Gancho"
      >
        <Scene01Hook />
      </Sequence>

      {/* Escena 02 — Propiedad y DNS (11.83–26.80 s) */}
      <Sequence
        from={GSC_SCENE_TIMINGS.domainVerify.from}
        durationInFrames={GSC_SCENE_TIMINGS.domainVerify.durationInFrames}
        name="02 — Propiedad y DNS"
      >
        <Scene02DomainVerify />
      </Sequence>

      {/* Escena 03 — Sitemaps (26.80–38.53 s) */}
      <Sequence
        from={GSC_SCENE_TIMINGS.sitemap.from}
        durationInFrames={GSC_SCENE_TIMINGS.sitemap.durationInFrames}
        name="03 — Sitemaps"
      >
        <Scene03Sitemap />
      </Sequence>

      {/* Escena 04 — Inspección de URLs (38.53–50.83 s) */}
      <Sequence
        from={GSC_SCENE_TIMINGS.urlInspect.from}
        durationInFrames={GSC_SCENE_TIMINGS.urlInspect.durationInFrames}
        name="04 — Inspección de URLs"
      >
        <Scene04UrlInspect />
      </Sequence>

      {/* Escena 05 — Bloqueos ocultos (50.83–62.23 s) */}
      <Sequence
        from={GSC_SCENE_TIMINGS.blockingCheck.from}
        durationInFrames={GSC_SCENE_TIMINGS.blockingCheck.durationInFrames}
        name="05 — Bloqueos ocultos"
      >
        <Scene05BlockingCheck />
      </Sequence>

      {/* Escena 06 — Cobertura, errores y cierre (62.23–82.17 s) */}
      <Sequence
        from={GSC_SCENE_TIMINGS.followUpOutro.from}
        durationInFrames={GSC_SCENE_TIMINGS.followUpOutro.durationInFrames}
        name="06 — Cobertura y cierre"
      >
        <Scene06FollowUpOutro />
      </Sequence>

      {/* Subtítulos tipo karaoke sincronizados palabra por palabra */}
      <GscKaraokeCaptions segments={GSC_REEL_CAPTIONS} />
    </AbsoluteFill>
  );
};
