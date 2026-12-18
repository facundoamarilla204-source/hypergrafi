import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { SceneFade } from "../../components/transitions/SceneFade";
import { KaraokeCaptions, TUTORIAL_COLORS } from "../../shared";
import { VIDEO03_CAPTIONS, VIDEO03_SCENES, VIDEO03_TOTAL_FRAMES } from "./data";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02OpenDevTools } from "./scenes/Scene02OpenDevTools";
import { Scene03ToggleDeviceMode } from "./scenes/Scene03ToggleDeviceMode";
import { Scene04TestScreenSizes } from "./scenes/Scene04TestScreenSizes";
import { Scene05ThreeKeyChecks } from "./scenes/Scene05ThreeKeyChecks";
import { Scene06Outro } from "./scenes/Scene06Outro";

export { VIDEO03_TOTAL_FRAMES };

export interface Video03DevToolsAudioConfig {
  enableVoiceover?: boolean;
  voiceoverSrc?: string;
  enableMusic?: boolean;
  musicSrc?: string;
  musicVolume?: number;
  enableSfx?: boolean;
}

export interface Video03DevToolsProps {
  audio?: Video03DevToolsAudioConfig;
  showCaptions?: boolean;
}

/**
 * Playcomun Tutorials — Video 03 (Video03DevTools):
 * "¿Tu web se ve bien en celular o se rompe?"
 * 1080 × 1920 @ 30 fps (50.00 s = 1500 frames, sincronizado al audio real de ElevenLabs)
 */
export const Video03DevTools: React.FC<Video03DevToolsProps> = ({
  audio = {
    enableVoiceover: true,
    voiceoverSrc: "audio/tutorial03-voiceover.mp3",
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
      {/* Voz en off real generada con ElevenLabs (voz htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo) */}
      {audio.enableVoiceover && audio.voiceoverSrc ? (
        <Audio src={staticFile(audio.voiceoverSrc)} volume={1.0} />
      ) : null}

      {/* Música de fondo editorial sutil con fade in / fade out */}
      {audio.enableMusic && audio.musicSrc ? (
        <Audio
          src={staticFile(audio.musicSrc)}
          loop
          volume={(f) => {
            const base = audio.musicVolume ?? 0.06;
            if (f < 15) return (f / 15) * base;
            if (f > VIDEO03_TOTAL_FRAMES - 30) {
              return Math.max(0, ((VIDEO03_TOTAL_FRAMES - f) / 30) * base);
            }
            return base;
          }}
        />
      ) : null}

      {/* SFX sutiles sincronizados con tecla F12, clics y transiciones */}
      {audio.enableSfx !== false ? (
        <>
          <Sequence
            from={VIDEO03_SCENES.scene02OpenDevTools.from}
            durationInFrames={12}
            name="SFX Whoosh S2"
          >
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
          </Sequence>
          <Sequence
            from={VIDEO03_SCENES.scene02OpenDevTools.from + 82}
            durationInFrames={8}
            name="SFX Tecla F12"
          >
            <Audio src={staticFile("sfx/click.wav")} volume={0.22} />
          </Sequence>
          <Sequence
            from={VIDEO03_SCENES.scene03ToggleDeviceMode.from + 114}
            durationInFrames={8}
            name="SFX Click Toggle Device"
          >
            <Audio src={staticFile("sfx/click.wav")} volume={0.22} />
          </Sequence>
          <Sequence
            from={VIDEO03_SCENES.scene04TestScreenSizes.from + 28}
            durationInFrames={8}
            name="SFX Open Device Dropdown"
          >
            <Audio src={staticFile("sfx/click.wav")} volume={0.16} />
          </Sequence>
          <Sequence
            from={VIDEO03_SCENES.scene04TestScreenSizes.from + 66}
            durationInFrames={8}
            name="SFX Select iPhone"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
          </Sequence>
          <Sequence
            from={VIDEO03_SCENES.scene05ThreeKeyChecks.from}
            durationInFrames={12}
            name="SFX Whoosh Checklist"
          >
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
          </Sequence>
          <Sequence
            from={VIDEO03_SCENES.scene05ThreeKeyChecks.from + 96}
            durationInFrames={10}
            name="SFX Check 01"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.16} />
          </Sequence>
          <Sequence
            from={VIDEO03_SCENES.scene05ThreeKeyChecks.from + 160}
            durationInFrames={10}
            name="SFX Check 02"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.16} />
          </Sequence>
          <Sequence
            from={VIDEO03_SCENES.scene05ThreeKeyChecks.from + 236}
            durationInFrames={10}
            name="SFX Check 03"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.16} />
          </Sequence>
          <Sequence
            from={VIDEO03_SCENES.scene06Outro.from}
            durationInFrames={18}
            name="SFX Chime Cierre"
          >
            <Audio src={staticFile("sfx/chime.wav")} volume={0.18} />
          </Sequence>
        </>
      ) : null}

      {/* 6 Escenas secuenciales sincronizadas */}
      <Sequence
        from={VIDEO03_SCENES.scene01Hook.from}
        durationInFrames={VIDEO03_SCENES.scene01Hook.duration}
        name="Escena 01 — El problema y el gancho"
      >
        <SceneFade fadeInFrames={8} fadeOutFrames={10}>
          <Scene01Hook />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO03_SCENES.scene02OpenDevTools.from}
        durationInFrames={VIDEO03_SCENES.scene02OpenDevTools.duration}
        name="Escena 02 — Abrimos Chrome DevTools (F12)"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene02OpenDevTools />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO03_SCENES.scene03ToggleDeviceMode.from}
        durationInFrames={VIDEO03_SCENES.scene03ToggleDeviceMode.duration}
        name="Escena 03 — Activamos el modo dispositivo"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene03ToggleDeviceMode />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO03_SCENES.scene04TestScreenSizes.from}
        durationInFrames={VIDEO03_SCENES.scene04TestScreenSizes.duration}
        name="Escena 04 — Probamos distintos tamaños"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene04TestScreenSizes />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO03_SCENES.scene05ThreeKeyChecks.from}
        durationInFrames={VIDEO03_SCENES.scene05ThreeKeyChecks.duration}
        name="Escena 05 — Los 3 puntos clave a revisar"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={10}>
          <Scene05ThreeKeyChecks />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO03_SCENES.scene06Outro.from}
        durationInFrames={VIDEO03_SCENES.scene06Outro.duration}
        name="Escena 06 — Cierre Playcomun"
      >
        <SceneFade fadeInFrames={10} fadeOutFrames={0}>
          <Scene06Outro />
        </SceneFade>
      </Sequence>

      {/* Subtítulos Karaoke palabra por palabra en zona segura inferior */}
      {showCaptions ? <KaraokeCaptions segments={VIDEO03_CAPTIONS} /> : null}
    </AbsoluteFill>
  );
};
