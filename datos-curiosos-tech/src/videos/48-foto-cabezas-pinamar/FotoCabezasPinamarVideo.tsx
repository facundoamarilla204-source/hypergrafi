import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CABEZAS_PALETTE, CabezasStage } from "./components/CabezasStage";
import { CoverFrame } from "./components/CoverFrame";
import { Scene7Cierre } from "./scenes/Scene7Cierre";
import { CABEZAS_CONFIG, CABEZAS_SCENES, CABEZAS_SUBTITLES } from "./script";

export type FotoCabezasPinamarVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const FotoCabezasPinamarVideo: React.FC<
  FotoCabezasPinamarVideoProps
> = ({ coverFrames = CABEZAS_CONFIG.defaultCoverFrames }) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = CABEZAS_SCENES.scene2ContextoNoventa.from;
  const s3 = CABEZAS_SCENES.scene3PrimeraPista.from;
  const s4 = CABEZAS_SCENES.scene4NuevaPregunta.from;
  const s5 = CABEZAS_SCENES.scene5RevelacionFoto.from;
  const s6 = CABEZAS_SCENES.scene6GiroFinalCrimen.from;

  return (
    <AbsoluteFill style={{ backgroundColor: CABEZAS_PALETTE.bgNight }}>
      {/* Portada embebida en frames 0..coverFrames (1080×1920 lista para Reels/TikTok) */}
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={CABEZAS_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: CABEZAS_PALETTE.bgNight }}>
          {/* =================================================================== */}
          {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
          {/* =================================================================== */}
          {CABEZAS_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(CABEZAS_CONFIG.voiceover.src)}
              volume={CABEZAS_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Transiciones sobrias de crónica periodística)        */}
          {/* =================================================================== */}
          <Sequence from={s2 - 10} durationInFrames={24} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s2 + 16} volume={0.2} durationInFrames={16} />

          <Sequence from={s3 - 10} durationInFrames={24} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s3 + 16} volume={0.2} durationInFrames={16} />

          <Sequence from={s4 - 10} durationInFrames={24} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s4 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s5 - 10} durationInFrames={24} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="unlockChime" from={s5 + 18} volume={0.2} durationInFrames={42} />

          <Sequence from={s6 - 10} durationInFrames={24} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
          </Sequence>
          <SfxCue sound="uiTick" from={s6 + 16} volume={0.22} durationInFrames={16} />

          {/* =================================================================== */}
          {/* 7 ACTOS FULL-BLEED (3654 frames = 60.90s @ 60fps, sin CTA)          */}
          {/* =================================================================== */}
          <Sequence
            from={CABEZAS_SCENES.scene1PreguntaInicial.from}
            durationInFrames={CABEZAS_SCENES.scene1PreguntaInicial.durationInFrames}
            name={CABEZAS_SCENES.scene1PreguntaInicial.id}
          >
            <CabezasStage
              videoStartSec={CABEZAS_SCENES.scene1PreguntaInicial.videoStartSec}
              videoEndSec={CABEZAS_SCENES.scene1PreguntaInicial.videoEndSec}
              durationInFrames={CABEZAS_SCENES.scene1PreguntaInicial.durationInFrames}
              subtitles={CABEZAS_SUBTITLES.scene1PreguntaInicial}
              transitionIn="cut"
            />
          </Sequence>

          <Sequence
            from={CABEZAS_SCENES.scene2ContextoNoventa.from}
            durationInFrames={CABEZAS_SCENES.scene2ContextoNoventa.durationInFrames}
            name={CABEZAS_SCENES.scene2ContextoNoventa.id}
          >
            <CabezasStage
              videoStartSec={CABEZAS_SCENES.scene2ContextoNoventa.videoStartSec}
              videoEndSec={CABEZAS_SCENES.scene2ContextoNoventa.videoEndSec}
              durationInFrames={CABEZAS_SCENES.scene2ContextoNoventa.durationInFrames}
              subtitles={CABEZAS_SUBTITLES.scene2ContextoNoventa}
              transitionIn="zoom"
              badge={{
                text: "ARGENTINA · AÑOS 90",
                accentColor: CABEZAS_PALETTE.slate,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CABEZAS_SCENES.scene3PrimeraPista.from}
            durationInFrames={CABEZAS_SCENES.scene3PrimeraPista.durationInFrames}
            name={CABEZAS_SCENES.scene3PrimeraPista.id}
          >
            <CabezasStage
              videoStartSec={CABEZAS_SCENES.scene3PrimeraPista.videoStartSec}
              videoEndSec={CABEZAS_SCENES.scene3PrimeraPista.videoEndSec}
              durationInFrames={CABEZAS_SCENES.scene3PrimeraPista.durationInFrames}
              subtitles={CABEZAS_SUBTITLES.scene3PrimeraPista}
              transitionIn="slideLeft"
              badge={{
                text: "CORREOS · LOGÍSTICA · PODER",
                accentColor: CABEZAS_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CABEZAS_SCENES.scene4NuevaPregunta.from}
            durationInFrames={CABEZAS_SCENES.scene4NuevaPregunta.durationInFrames}
            name={CABEZAS_SCENES.scene4NuevaPregunta.id}
          >
            <CabezasStage
              videoStartSec={CABEZAS_SCENES.scene4NuevaPregunta.videoStartSec}
              videoEndSec={CABEZAS_SCENES.scene4NuevaPregunta.videoEndSec}
              durationInFrames={CABEZAS_SCENES.scene4NuevaPregunta.durationInFrames}
              subtitles={CABEZAS_SUBTITLES.scene4NuevaPregunta}
              transitionIn="zoomOut"
            />
          </Sequence>

          <Sequence
            from={CABEZAS_SCENES.scene5RevelacionFoto.from}
            durationInFrames={CABEZAS_SCENES.scene5RevelacionFoto.durationInFrames}
            name={CABEZAS_SCENES.scene5RevelacionFoto.id}
          >
            <CabezasStage
              videoStartSec={CABEZAS_SCENES.scene5RevelacionFoto.videoStartSec}
              videoEndSec={CABEZAS_SCENES.scene5RevelacionFoto.videoEndSec}
              durationInFrames={CABEZAS_SCENES.scene5RevelacionFoto.durationInFrames}
              subtitles={CABEZAS_SUBTITLES.scene5RevelacionFoto}
              transitionIn="slideLeft"
              badge={{
                text: "VERANO 1996 · TAPA DE NOTICIAS",
                accentColor: CABEZAS_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CABEZAS_SCENES.scene6GiroFinalCrimen.from}
            durationInFrames={CABEZAS_SCENES.scene6GiroFinalCrimen.durationInFrames}
            name={CABEZAS_SCENES.scene6GiroFinalCrimen.id}
          >
            <CabezasStage
              videoStartSec={CABEZAS_SCENES.scene6GiroFinalCrimen.videoStartSec}
              videoEndSec={CABEZAS_SCENES.scene6GiroFinalCrimen.videoEndSec}
              durationInFrames={CABEZAS_SCENES.scene6GiroFinalCrimen.durationInFrames}
              subtitles={CABEZAS_SUBTITLES.scene6GiroFinalCrimen}
              transitionIn="zoom"
              badge={{
                text: "ENERO 1997 · LIBERTAD DE PRENSA",
                accentColor: CABEZAS_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CABEZAS_SCENES.scene7CierreDebate.from}
            durationInFrames={CABEZAS_SCENES.scene7CierreDebate.durationInFrames}
            name={CABEZAS_SCENES.scene7CierreDebate.id}
          >
            <Scene7Cierre />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
