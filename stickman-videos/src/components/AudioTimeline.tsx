import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";

export type BuiltInSfxName =
  | "acierto"
  | "boing"
  | "brillo"
  | "cajon"
  | "campana"
  | "ding"
  | "error"
  | "fuego"
  | "garabato"
  | "golpe"
  | "impacto"
  | "latido"
  | "lluvia"
  | "pop"
  | "retumbo"
  | "rugido"
  | "siseo"
  | "subida"
  | "tic"
  | "whoosh"
  | "whoosh-bajada";

export interface MusicTrackConfig {
  /** Ruta relativa dentro de public/, ej: "audio/music/tema.wav" */
  src: string;
  /** Volumen base (0 a 1) */
  volume?: number;
  /** Frame inicial */
  startFrame?: number;
  /** Duración del fade-in en frames */
  fadeInFrames?: number;
  /** Duración del fade-out en frames */
  fadeOutFrames?: number;
  /** Repetir en bucle */
  loop?: boolean;
}

export interface SfxCue {
  /** Nombre de SFX incluido en public/audio/sfx/ o ruta relativa a public/ */
  name: BuiltInSfxName | (string & {});
  /** Frame exacto en el que suena el efecto */
  frame: number;
  /** Volumen (0 a 1) */
  volume?: number;
  /** Velocidad de reproducción (ej. 1.2 para tono más agudo) */
  playbackRate?: number;
}

export interface AudioTimelineProps {
  music?: MusicTrackConfig;
  sfx?: SfxCue[];
}

function resolveSfxPath(name: string): string {
  if (name.includes("/") || name.endsWith(".wav") || name.endsWith(".mp3")) {
    return staticFile(name);
  }
  return staticFile(`audio/sfx/${name}.wav`);
}

/**
 * Mezclador declarativo de música y efectos de sonido (SFX) para Remotion Studio.
 * Diseñado para historias 100% visuales sin narrador ni voces en off.
 */
export const AudioTimeline: React.FC<AudioTimelineProps> = ({
  music,
  sfx = [],
}) => {
  const { durationInFrames } = useVideoConfig();

  return (
    <>
      {music && (
        <Sequence from={music.startFrame ?? 0} name="Music">
          <Audio
            src={staticFile(music.src)}
            loop={music.loop ?? true}
            volume={(f) => {
              const base = music.volume ?? 0.45;
              const fadeIn = music.fadeInFrames ?? 15;
              const fadeOut = music.fadeOutFrames ?? 20;
              const total = durationInFrames - (music.startFrame ?? 0);

              const inGain =
                fadeIn > 0
                  ? interpolate(f, [0, fadeIn], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 1;
              const outGain =
                fadeOut > 0 && total > fadeOut
                  ? interpolate(f, [total - fadeOut, total], [1, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 1;

              return base * inGain * outGain;
            }}
          />
        </Sequence>
      )}

      {sfx.map((cue, idx) => (
        <Sequence
          key={`${cue.name}-${cue.frame}-${idx}`}
          from={Math.max(0, Math.round(cue.frame))}
          name={`SFX: ${cue.name}`}
        >
          <Audio
            src={resolveSfxPath(cue.name)}
            volume={cue.volume ?? 0.85}
            playbackRate={cue.playbackRate ?? 1}
          />
        </Sequence>
      ))}
    </>
  );
};
