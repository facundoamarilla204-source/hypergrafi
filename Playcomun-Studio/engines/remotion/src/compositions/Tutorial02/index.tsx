import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { SceneFade } from "../../components/transitions/SceneFade";
import { KaraokeCaptions, TUTORIAL_COLORS } from "../../shared";
import { VIDEO02_CAPTIONS, VIDEO02_SCENES, VIDEO02_TOTAL_FRAMES } from "./data";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02EnterSquoosh } from "./scenes/Scene02EnterSquoosh";
import { Scene03SelectWebP } from "./scenes/Scene03SelectWebP";
import { Scene04CompareBeforeAfter } from "./scenes/Scene04CompareBeforeAfter";
import { Scene05ResultsAndDownload } from "./scenes/Scene05ResultsAndDownload";
import { Scene06Outro } from "./scenes/Scene06Outro";

export { VIDEO02_TOTAL_FRAMES };

export interface Video02SquooshAudioConfig {
  /**
   * Activar en true cuando exista `assets/audio/voiceover.mp3`
   * (o pasar otra ruta relativa a `assets/`, que es el publicDir de Remotion).
   */
  enableVoiceover?: boolean;
  voiceoverSrc?: string;
  /**
   * Activar en true cuando exista `assets/audio/music.mp3`
   * (o usar `music/tech-editorial-bed-40s.wav` ya presente en assets/).
   */
  enableMusic?: boolean;
  musicSrc?: string;
  musicVolume?: number;
  enableSfx?: boolean;
}

export interface Video02SquooshProps {
  audio?: Video02SquooshAudioConfig;
  showCaptions?: boolean;
}

/**
 * Playcomun Tutorials — Video 06 (Video02Squoosh):
 * "¿Tu web carga lento? Achicá tus fotos sin perder calidad."
 * 1080 × 1920 @ 30 fps (58 s = 1740 frames)
 */
export const Video02Squoosh: React.FC<Video02SquooshProps> = ({
  audio = {
    enableVoiceover: true,
    voiceoverSrc: "audio/tutorial02-voiceover.mp3",
    enableMusic: true,
    musicSrc: "music/tech-editorial-bed-40s.wav",
    musicVolume: 0.06,
    enableSfx: true,
  },
  showCaptions = true,
}) => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: TUTORIAL_COLORS.white }}>
      {/* Soporte preparado para voiceover.mp3 (ElevenLabs) y music.mp3 sin romper el render si aún no existen */}
      {audio.enableVoiceover && audio.voiceoverSrc ? (
        <Audio src={staticFile(audio.voiceoverSrc)} volume={1.0} />
      ) : null}

      {audio.enableMusic && audio.musicSrc ? (
        <Audio
          src={staticFile(audio.musicSrc)}
          loop
          volume={(f) => {
            const base = audio.musicVolume ?? 0.08;
            if (f < 15) return (f / 15) * base;
            if (f > VIDEO02_TOTAL_FRAMES - 30) {
              return Math.max(0, ((VIDEO02_TOTAL_FRAMES - f) / 30) * base);
            }
            return base;
          }}
        />
      ) : null}

      {/* SFX sutiles sincronizados con transiciones y clics */}
      {audio.enableSfx !== false ? (
        <>
          <Sequence
            from={VIDEO02_SCENES.scene02EnterSquoosh.from}
            durationInFrames={12}
            name="SFX Whoosh S2"
          >
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
          </Sequence>
          <Sequence
            from={VIDEO02_SCENES.scene02EnterSquoosh.from + 275}
            durationInFrames={10}
            name="SFX Drop Archivo"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
          </Sequence>
          <Sequence
            from={VIDEO02_SCENES.scene03SelectWebP.from + 38}
            durationInFrames={8}
            name="SFX Click Formato"
          >
            <Audio src={staticFile("sfx/click.wav")} volume={0.18} />
          </Sequence>
          <Sequence
            from={VIDEO02_SCENES.scene03SelectWebP.from + 78}
            durationInFrames={8}
            name="SFX Select WebP"
          >
            <Audio src={staticFile("sfx/click.wav")} volume={0.2} />
          </Sequence>
          <Sequence
            from={VIDEO02_SCENES.scene04CompareBeforeAfter.from}
            durationInFrames={12}
            name="SFX Whoosh Comparación"
          >
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
          </Sequence>
          <Sequence
            from={VIDEO02_SCENES.scene05ResultsAndDownload.from}
            durationInFrames={16}
            name="SFX Chime Resultados"
          >
            <Audio src={staticFile("sfx/chime.wav")} volume={0.18} />
          </Sequence>
          <Sequence
            from={VIDEO02_SCENES.scene05ResultsAndDownload.from + 352}
            durationInFrames={10}
            name="SFX Click Descargar"
          >
            <Audio src={staticFile("sfx/click.wav")} volume={0.22} />
          </Sequence>
          <Sequence
            from={VIDEO02_SCENES.scene06Outro.from}
            durationInFrames={18}
            name="SFX Chime Cierre"
          >
            <Audio src={staticFile("sfx/chime.wav")} volume={0.18} />
          </Sequence>
        </>
      ) : null}

      {/* 6 Escenas secuenciales con transiciones limpias */}
      <Sequence
        from={VIDEO02_SCENES.scene01Hook.from}
        durationInFrames={VIDEO02_SCENES.scene01Hook.duration}
        name="Escena 01 — El problema y el gancho"
      >
        <SceneFade fadeInFrames={8} fadeOutFrames={10}>
          <Scene01Hook />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO02_SCENES.scene02EnterSquoosh.from}
        durationInFrames={VIDEO02_SCENES.scene02EnterSquoosh.duration}
        name="Escena 02 — Entramos a Squoosh y subimos la foto"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene02EnterSquoosh />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO02_SCENES.scene03SelectWebP.from}
        durationInFrames={VIDEO02_SCENES.scene03SelectWebP.duration}
        name="Escena 03 — Elegimos el formato WebP"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene03SelectWebP />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO02_SCENES.scene04CompareBeforeAfter.from}
        durationInFrames={VIDEO02_SCENES.scene04CompareBeforeAfter.duration}
        name="Escena 04 — Comparación antes y después"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene04CompareBeforeAfter />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO02_SCENES.scene05ResultsAndDownload.from}
        durationInFrames={VIDEO02_SCENES.scene05ResultsAndDownload.duration}
        name="Escena 05 — El resultado en números y descarga"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene05ResultsAndDownload />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO02_SCENES.scene06Outro.from}
        durationInFrames={VIDEO02_SCENES.scene06Outro.duration}
        name="Escena 06 — Cierre Playcomun"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={0}>
          <Scene06Outro />
        </SceneFade>
      </Sequence>

      {/* Subtítulos Karaoke palabra por palabra en zona segura inferior */}
      {showCaptions ? <KaraokeCaptions segments={VIDEO02_CAPTIONS} /> : null}
    </AbsoluteFill>
  );
};
