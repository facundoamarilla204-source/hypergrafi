import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { SceneFade } from "../../components/transitions/SceneFade";
import { KaraokeCaptions, TUTORIAL_COLORS } from "../../shared";
import { TUTORIAL01_CAPTIONS, TUTORIAL01_SCENES, TUTORIAL01_TOTAL_FRAMES } from "./data";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02EnterPageSpeed } from "./scenes/Scene02EnterPageSpeed";
import { Scene03RunningAnalysis } from "./scenes/Scene03RunningAnalysis";
import { Scene04ResultsComparison } from "./scenes/Scene04ResultsComparison";
import { Scene05CoreMetrics } from "./scenes/Scene05CoreMetrics";
import { Scene06Diagnostics } from "./scenes/Scene06Diagnostics";
import { Scene07Outro } from "./scenes/Scene07Outro";

export { TUTORIAL01_TOTAL_FRAMES };

export interface Tutorial01AudioConfig {
  /**
   * Activar en true una vez que exista el archivo en `assets/audio/voiceover.mp3`
   * (o pasar una ruta relativa a `assets/`, que es el publicDir de Remotion).
   */
  enableVoiceover?: boolean;
  voiceoverSrc?: string;
  enableMusic?: boolean;
  musicSrc?: string;
  musicVolume?: number;
}

export interface Tutorial01Props {
  audio?: Tutorial01AudioConfig;
  showCaptions?: boolean;
}

/**
 * Playcomun Tutorials — Video 01:
 * "¿Qué tan rápida es tu página web? Aprendé a comprobarlo."
 * 1080 × 1920 @ 30 fps (72 s = 2160 frames)
 */
export const Tutorial01PageSpeed: React.FC<Tutorial01Props> = ({
  audio = {
    enableVoiceover: true,
    voiceoverSrc: "audio/tutorial01-voiceover.mp3",
    enableMusic: true,
    musicSrc: "music/tech-editorial-bed-40s.wav",
    musicVolume: 0.06,
  },
  showCaptions = true,
}) => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: TUTORIAL_COLORS.white }}>
      {/* Voz en off real generada con ElevenLabs (eleven_v4_turbo) + música de fondo ducked */}
      {audio.enableVoiceover && audio.voiceoverSrc ? (
        <Audio src={staticFile(audio.voiceoverSrc)} volume={1.0} />
      ) : null}

      {audio.enableMusic && audio.musicSrc ? (
        <Audio
          src={staticFile(audio.musicSrc)}
          loop
          volume={(f) => {
            const base = audio.musicVolume ?? 0.06;
            if (f < 15) return (f / 15) * base;
            if (f > TUTORIAL01_TOTAL_FRAMES - 30) {
              return Math.max(0, ((TUTORIAL01_TOTAL_FRAMES - f) / 30) * base);
            }
            return base;
          }}
        />
      ) : null}

      {/* SFX discretos sincronizados con transiciones y clics */}
      <Sequence from={TUTORIAL01_SCENES.scene02EnterPageSpeed.from} durationInFrames={12} name="SFX Whoosh S2">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={TUTORIAL01_SCENES.scene02EnterPageSpeed.from + 68} durationInFrames={8} name="SFX Click Input">
        <Audio src={staticFile("sfx/click.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TUTORIAL01_SCENES.scene02EnterPageSpeed.from + 224} durationInFrames={8} name="SFX Click Analizar">
        <Audio src={staticFile("sfx/click.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TUTORIAL01_SCENES.scene04ResultsComparison.from} durationInFrames={16} name="SFX Chime Resultados">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TUTORIAL01_SCENES.scene05CoreMetrics.from} durationInFrames={12} name="SFX Whoosh Métricas">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={TUTORIAL01_SCENES.scene06Diagnostics.from} durationInFrames={12} name="SFX Whoosh Diagnósticos">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={TUTORIAL01_SCENES.scene07Outro.from} durationInFrames={18} name="SFX Chime Cierre">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.18} />
      </Sequence>

      {/* 7 Escenas secuenciales con transiciones suaves */}
      <Sequence
        from={TUTORIAL01_SCENES.scene01Hook.from}
        durationInFrames={TUTORIAL01_SCENES.scene01Hook.duration}
        name="Escena 01 — El problema y el gancho"
      >
        <SceneFade fadeInFrames={8} fadeOutFrames={10}>
          <Scene01Hook />
        </SceneFade>
      </Sequence>

      <Sequence
        from={TUTORIAL01_SCENES.scene02EnterPageSpeed.from}
        durationInFrames={TUTORIAL01_SCENES.scene02EnterPageSpeed.duration}
        name="Escena 02 — Entramos a PageSpeed Insights"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene02EnterPageSpeed />
        </SceneFade>
      </Sequence>

      <Sequence
        from={TUTORIAL01_SCENES.scene03RunningAnalysis.from}
        durationInFrames={TUTORIAL01_SCENES.scene03RunningAnalysis.duration}
        name="Escena 03 — Ejecutamos el análisis"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene03RunningAnalysis />
        </SceneFade>
      </Sequence>

      <Sequence
        from={TUTORIAL01_SCENES.scene04ResultsComparison.from}
        durationInFrames={TUTORIAL01_SCENES.scene04ResultsComparison.duration}
        name="Escena 04 — Interpretamos los resultados"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene04ResultsComparison />
        </SceneFade>
      </Sequence>

      <Sequence
        from={TUTORIAL01_SCENES.scene05CoreMetrics.from}
        durationInFrames={TUTORIAL01_SCENES.scene05CoreMetrics.duration}
        name="Escena 05 — Las tres métricas importantes"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene05CoreMetrics />
        </SceneFade>
      </Sequence>

      <Sequence
        from={TUTORIAL01_SCENES.scene06Diagnostics.from}
        durationInFrames={TUTORIAL01_SCENES.scene06Diagnostics.duration}
        name="Escena 06 — Qué podemos mejorar"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene06Diagnostics />
        </SceneFade>
      </Sequence>

      <Sequence
        from={TUTORIAL01_SCENES.scene07Outro.from}
        durationInFrames={TUTORIAL01_SCENES.scene07Outro.duration}
        name="Escena 07 — Cierre Playcomun"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={0}>
          <Scene07Outro />
        </SceneFade>
      </Sequence>

      {/* Subtítulos Karaoke palabra por palabra dentro de la zona segura */}
      {showCaptions ? <KaraokeCaptions segments={TUTORIAL01_CAPTIONS} /> : null}
    </AbsoluteFill>
  );
};
