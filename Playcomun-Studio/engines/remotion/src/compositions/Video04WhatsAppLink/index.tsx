import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { SceneFade } from "../../components/transitions/SceneFade";
import { KaraokeCaptions, TUTORIAL_COLORS } from "../../shared";
import {
  VIDEO04_WA_CAPTIONS,
  VIDEO04_WA_SCENES,
  VIDEO04_WA_TOTAL_FRAMES,
} from "./data";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Promise } from "./scenes/Scene02Promise";
import { Scene03BaseLink } from "./scenes/Scene03BaseLink";
import { Scene04CustomMessage } from "./scenes/Scene04CustomMessage";
import { Scene05WhereToUse } from "./scenes/Scene05WhereToUse";
import { Scene06ResultOutro } from "./scenes/Scene06ResultOutro";

export { VIDEO04_WA_TOTAL_FRAMES };

export interface Video04WhatsAppLinkAudioConfig {
  enableVoiceover?: boolean;
  voiceoverSrc?: string;
  enableMusic?: boolean;
  musicSrc?: string;
  musicVolume?: number;
  enableSfx?: boolean;
}

export interface Video04WhatsAppLinkProps {
  audio?: Video04WhatsAppLinkAudioConfig;
  showCaptions?: boolean;
}

/**
 * Playcomun — Video 04 (Video04WhatsAppLink):
 * "Cómo crear un link directo de WhatsApp con mensaje personalizado en 10 segundos"
 * 1080 × 1920 @ 30 fps (53.00 s = 1590 frames, sincronizado al audio real de ElevenLabs)
 */
export const Video04WhatsAppLink: React.FC<Video04WhatsAppLinkProps> = ({
  audio = {
    enableVoiceover: true,
    voiceoverSrc: "audio/video04-voiceover.mp3",
    enableMusic: true,
    musicSrc: "music/tech-editorial-bed-40s.wav",
    musicVolume: 0.055,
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
            const base = audio.musicVolume ?? 0.055;
            if (f < 15) return (f / 15) * base;
            if (f > VIDEO04_WA_TOTAL_FRAMES - 30) {
              return Math.max(0, ((VIDEO04_WA_TOTAL_FRAMES - f) / 30) * base);
            }
            return base;
          }}
        />
      ) : null}

      {/* SFX sutiles sincronizados con cada beat visual (sin tapar la voz) */}
      {audio.enableSfx !== false ? (
        <>
          {/* Escena 01: Pop globo + impacto sutil del tachado */}
          <Sequence
            from={VIDEO04_WA_SCENES.scene01Hook.from + 46}
            durationInFrames={10}
            name="SFX Pop Globo"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.14} />
          </Sequence>
          <Sequence
            from={VIDEO04_WA_SCENES.scene01Hook.from + 120}
            durationInFrames={12}
            name="SFX Tachado"
          >
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.14} />
          </Sequence>

          {/* Escena 02: Transición + clic en botón WhatsApp + pop chat */}
          <Sequence
            from={VIDEO04_WA_SCENES.scene02Promise.from}
            durationInFrames={12}
            name="SFX Whoosh S2"
          >
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.13} />
          </Sequence>
          <Sequence
            from={VIDEO04_WA_SCENES.scene02Promise.from + 54}
            durationInFrames={8}
            name="SFX Click WhatsApp"
          >
            <Audio src={staticFile("sfx/click.wav")} volume={0.22} />
          </Sequence>
          <Sequence
            from={VIDEO04_WA_SCENES.scene02Promise.from + 64}
            durationInFrames={10}
            name="SFX Pop Chat"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.15} />
          </Sequence>

          {/* Escena 03: Transición + escritura + pop Argentina */}
          <Sequence
            from={VIDEO04_WA_SCENES.scene03BaseLink.from}
            durationInFrames={12}
            name="SFX Whoosh S3"
          >
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.13} />
          </Sequence>
          <Sequence
            from={VIDEO04_WA_SCENES.scene03BaseLink.from + 88}
            durationInFrames={18}
            name="SFX Typing URL"
          >
            <Audio src={staticFile("sfx/typing.wav")} volume={0.1} />
          </Sequence>
          <Sequence
            from={VIDEO04_WA_SCENES.scene03BaseLink.from + 302}
            durationInFrames={10}
            name="SFX Pop Argentina"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.15} />
          </Sequence>

          {/* Escena 04: Zoom + ?text= pop + %20 morph pop */}
          <Sequence
            from={VIDEO04_WA_SCENES.scene04CustomMessage.from}
            durationInFrames={12}
            name="SFX Whoosh S4"
          >
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.13} />
          </Sequence>
          <Sequence
            from={VIDEO04_WA_SCENES.scene04CustomMessage.from + 68}
            durationInFrames={10}
            name="SFX Pop Query"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.16} />
          </Sequence>
          <Sequence
            from={VIDEO04_WA_SCENES.scene04CustomMessage.from + 212}
            durationInFrames={10}
            name="SFX Pop %20"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.15} />
          </Sequence>

          {/* Escena 05: 3 pops progresivos de la grilla */}
          <Sequence
            from={VIDEO04_WA_SCENES.scene05WhereToUse.from}
            durationInFrames={12}
            name="SFX Whoosh S5"
          >
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.13} />
          </Sequence>
          <Sequence
            from={VIDEO04_WA_SCENES.scene05WhereToUse.from + 34}
            durationInFrames={10}
            name="SFX Pop Bio IG"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.15} />
          </Sequence>
          <Sequence
            from={VIDEO04_WA_SCENES.scene05WhereToUse.from + 70}
            durationInFrames={10}
            name="SFX Pop Web CTA"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.15} />
          </Sequence>
          <Sequence
            from={VIDEO04_WA_SCENES.scene05WhereToUse.from + 106}
            durationInFrames={10}
            name="SFX Pop Local QR"
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.15} />
          </Sequence>

          {/* Escena 06: Mensaje enviado + chime cierre Playcomun */}
          <Sequence
            from={VIDEO04_WA_SCENES.scene06ResultOutro.from + 64}
            durationInFrames={18}
            name="SFX Mensaje Enviado"
          >
            <Audio src={staticFile("sfx/notification.wav")} volume={0.2} />
          </Sequence>
          <Sequence
            from={VIDEO04_WA_SCENES.scene06ResultOutro.from + 176}
            durationInFrames={18}
            name="SFX Chime Cierre"
          >
            <Audio src={staticFile("sfx/chime.wav")} volume={0.16} />
          </Sequence>
        </>
      ) : null}

      {/* 6 Escenas secuenciales sincronizadas */}
      <Sequence
        from={VIDEO04_WA_SCENES.scene01Hook.from}
        durationInFrames={VIDEO04_WA_SCENES.scene01Hook.duration}
        name="Escena 01 — El problema y el gancho"
      >
        <SceneFade fadeInFrames={0} fadeOutFrames={8}>
          <Scene01Hook />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO04_WA_SCENES.scene02Promise.from}
        durationInFrames={VIDEO04_WA_SCENES.scene02Promise.duration}
        name="Escena 02 — La promesa"
      >
        <SceneFade fadeInFrames={8} fadeOutFrames={8}>
          <Scene02Promise />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO04_WA_SCENES.scene03BaseLink.from}
        durationInFrames={VIDEO04_WA_SCENES.scene03BaseLink.duration}
        name="Escena 03 — Armamos el link base"
      >
        <SceneFade fadeInFrames={8} fadeOutFrames={8}>
          <Scene03BaseLink />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO04_WA_SCENES.scene04CustomMessage.from}
        durationInFrames={VIDEO04_WA_SCENES.scene04CustomMessage.duration}
        name="Escena 04 — Sumamos el mensaje prearmado"
      >
        <SceneFade fadeInFrames={8} fadeOutFrames={8}>
          <Scene04CustomMessage />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO04_WA_SCENES.scene05WhereToUse.from}
        durationInFrames={VIDEO04_WA_SCENES.scene05WhereToUse.duration}
        name="Escena 05 — Dónde usarlo"
      >
        <SceneFade fadeInFrames={8} fadeOutFrames={8}>
          <Scene05WhereToUse />
        </SceneFade>
      </Sequence>

      <Sequence
        from={VIDEO04_WA_SCENES.scene06ResultOutro.from}
        durationInFrames={VIDEO04_WA_SCENES.scene06ResultOutro.duration}
        name="Escena 06 — Resultado + Cierre Playcomun"
      >
        <SceneFade fadeInFrames={8} fadeOutFrames={0}>
          <Scene06ResultOutro />
        </SceneFade>
      </Sequence>

      {/* Subtítulos Karaoke palabra por palabra en zona segura inferior */}
      {showCaptions ? <KaraokeCaptions segments={VIDEO04_WA_CAPTIONS} /> : null}
    </AbsoluteFill>
  );
};
