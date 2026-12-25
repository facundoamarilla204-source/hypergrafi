import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../design-system/tokens";
import { SEO_REEL_CAPTIONS } from "./captions";
import { SeoKaraokeCaptions } from "./components/SeoKaraokeCaptions";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Hierarchy } from "./scenes/Scene02Hierarchy";
import { Scene03RealText } from "./scenes/Scene03RealText";
import { Scene04StructuredData } from "./scenes/Scene04StructuredData";
import { Scene05TechBase } from "./scenes/Scene05TechBase";
import { Scene06CoherenceOutro } from "./scenes/Scene06CoherenceOutro";
import {
  SEO_COLORS,
  SEO_REEL_FPS,
  SEO_REEL_HEIGHT,
  SEO_REEL_TOTAL_FRAMES,
  SEO_REEL_WIDTH,
  SEO_SCENE_TIMINGS,
} from "./tokens";

export {
  SEO_REEL_FPS,
  SEO_REEL_HEIGHT,
  SEO_REEL_TOTAL_FRAMES,
  SEO_REEL_WIDTH,
};

/**
 * Reel educativo: SEO técnico y preparación de una web para búsquedas e IA.
 * Sincronizado con voz en off definitiva (eleven_v4_turbo, -14 LUFS) y subtítulos karaoke.
 */
export const ReelSeoTecnicoIA: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: SEO_COLORS.bg }}>
      {/* Voz en off definitiva (eleven_v4_turbo, Facundo - Rhythmic and Expressive) */}
      <Audio
        src={staticFile("audio/reel-seo-tecnico-ia-voiceover.mp3")}
        volume={1.0}
      />

      {/* Música de fondo sutil debajo de la locución */}
      <Audio
        src={staticFile("music/tech-editorial-bed-40s.wav")}
        volume={0.05}
        loop
      />

      {/* SFX sutiles de transición sincronizados con los cortes de escena */}
      <Sequence from={SEO_SCENE_TIMINGS.hierarchy.from - 2} durationInFrames={12} name="SFX Transición 01">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={SEO_SCENE_TIMINGS.realText.from - 2} durationInFrames={12} name="SFX Transición 02">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={SEO_SCENE_TIMINGS.structuredData.from - 2} durationInFrames={12} name="SFX Transición 03">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={SEO_SCENE_TIMINGS.techBase.from - 2} durationInFrames={12} name="SFX Transición 04">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={SEO_SCENE_TIMINGS.coherenceOutro.from} durationInFrames={18} name="SFX Cierre">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.16} />
      </Sequence>

      {/* Escena 01 — Gancho (0.00–10.67 s) */}
      <Sequence
        from={SEO_SCENE_TIMINGS.hook.from}
        durationInFrames={SEO_SCENE_TIMINGS.hook.durationInFrames}
        name="01 — Gancho"
      >
        <Scene01Hook />
      </Sequence>

      {/* Escena 02 — Jerarquía (10.67–26.90 s) */}
      <Sequence
        from={SEO_SCENE_TIMINGS.hierarchy.from}
        durationInFrames={SEO_SCENE_TIMINGS.hierarchy.durationInFrames}
        name="02 — Jerarquía"
      >
        <Scene02Hierarchy />
      </Sequence>

      {/* Escena 03 — Texto real (26.90–38.60 s) */}
      <Sequence
        from={SEO_SCENE_TIMINGS.realText.from}
        durationInFrames={SEO_SCENE_TIMINGS.realText.durationInFrames}
        name="03 — Texto real"
      >
        <Scene03RealText />
      </Sequence>

      {/* Escena 04 — Datos estructurados (38.60–50.63 s) */}
      <Sequence
        from={SEO_SCENE_TIMINGS.structuredData.from}
        durationInFrames={SEO_SCENE_TIMINGS.structuredData.durationInFrames}
        name="04 — Datos estructurados"
      >
        <Scene04StructuredData />
      </Sequence>

      {/* Escena 05 — Base técnica (50.63–59.20 s) */}
      <Sequence
        from={SEO_SCENE_TIMINGS.techBase.from}
        durationInFrames={SEO_SCENE_TIMINGS.techBase.durationInFrames}
        name="05 — Base técnica"
      >
        <Scene05TechBase />
      </Sequence>

      {/* Escena 06 — Coherencia, prueba y cierre (59.20–78.33 s) */}
      <Sequence
        from={SEO_SCENE_TIMINGS.coherenceOutro.from}
        durationInFrames={SEO_SCENE_TIMINGS.coherenceOutro.durationInFrames}
        name="06 — Coherencia y cierre"
      >
        <Scene06CoherenceOutro />
      </Sequence>

      {/* Subtítulos tipo karaoke sincronizados palabra por palabra */}
      <SeoKaraokeCaptions segments={SEO_REEL_CAPTIONS} />
    </AbsoluteFill>
  );
};
