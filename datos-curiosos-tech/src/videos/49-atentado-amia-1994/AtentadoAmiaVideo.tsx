import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { AMIA_PALETTE, AmiaStage } from "./components/AmiaStage";
import { CoverFrame } from "./components/CoverFrame";
import { Scene7Cierre } from "./scenes/Scene7Cierre";
import { AMIA_CONFIG, AMIA_SCENES, AMIA_SUBTITLES } from "./script";

export type AtentadoAmiaVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const AtentadoAmiaVideo: React.FC<AtentadoAmiaVideoProps> = ({
  coverFrames = AMIA_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = AMIA_SCENES.scene2ContextoOnce.from;
  const s3 = AMIA_SCENES.scene3Irregularidades.from;
  const s4 = AMIA_SCENES.scene4NuevaPregunta.from;
  const s5 = AMIA_SCENES.scene5RevelacionJuicio.from;
  const s6 = AMIA_SCENES.scene6GiroFinalCorte.from;

  return (
    <AbsoluteFill style={{ backgroundColor: AMIA_PALETTE.bgNight }}>
      {/* Portada embebida en frames 0..coverFrames (1080×1920 lista para Reels/TikTok) */}
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={AMIA_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: AMIA_PALETTE.bgNight }}>
          {/* =================================================================== */}
          {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
          {/* =================================================================== */}
          {AMIA_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(AMIA_CONFIG.voiceover.src)}
              volume={AMIA_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Transiciones sobrias de crónica judicial)            */}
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
          <SfxCue sound="uiTick" from={s5 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s6 - 10} durationInFrames={24} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="unlockChime" from={s6 + 18} volume={0.2} durationInFrames={42} />

          {/* =================================================================== */}
          {/* 7 ACTOS FULL-BLEED (5316 frames = 88.60s @ 60fps, sin CTA)          */}
          {/* =================================================================== */}
          <Sequence
            from={AMIA_SCENES.scene1PreguntaInicial.from}
            durationInFrames={AMIA_SCENES.scene1PreguntaInicial.durationInFrames}
            name={AMIA_SCENES.scene1PreguntaInicial.id}
          >
            <AmiaStage
              videoStartSec={AMIA_SCENES.scene1PreguntaInicial.videoStartSec}
              videoEndSec={AMIA_SCENES.scene1PreguntaInicial.videoEndSec}
              durationInFrames={AMIA_SCENES.scene1PreguntaInicial.durationInFrames}
              subtitles={AMIA_SUBTITLES.scene1PreguntaInicial}
              transitionIn="cut"
            />
          </Sequence>

          <Sequence
            from={AMIA_SCENES.scene2ContextoOnce.from}
            durationInFrames={AMIA_SCENES.scene2ContextoOnce.durationInFrames}
            name={AMIA_SCENES.scene2ContextoOnce.id}
          >
            <AmiaStage
              videoStartSec={AMIA_SCENES.scene2ContextoOnce.videoStartSec}
              videoEndSec={AMIA_SCENES.scene2ContextoOnce.videoEndSec}
              durationInFrames={AMIA_SCENES.scene2ContextoOnce.durationInFrames}
              subtitles={AMIA_SUBTITLES.scene2ContextoOnce}
              transitionIn="zoom"
              badge={{
                text: "18 JUL 1994 · ONCE · 85 VÍCTIMAS",
                accentColor: AMIA_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={AMIA_SCENES.scene3Irregularidades.from}
            durationInFrames={AMIA_SCENES.scene3Irregularidades.durationInFrames}
            name={AMIA_SCENES.scene3Irregularidades.id}
          >
            <AmiaStage
              videoStartSec={AMIA_SCENES.scene3Irregularidades.videoStartSec}
              videoEndSec={AMIA_SCENES.scene3Irregularidades.videoEndSec}
              durationInFrames={AMIA_SCENES.scene3Irregularidades.durationInFrames}
              subtitles={AMIA_SUBTITLES.scene3Irregularidades}
              transitionIn="slideLeft"
              badge={{
                text: "IRREGULARIDADES EN LA CAUSA",
                accentColor: AMIA_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={AMIA_SCENES.scene4NuevaPregunta.from}
            durationInFrames={AMIA_SCENES.scene4NuevaPregunta.durationInFrames}
            name={AMIA_SCENES.scene4NuevaPregunta.id}
          >
            <AmiaStage
              videoStartSec={AMIA_SCENES.scene4NuevaPregunta.videoStartSec}
              videoEndSec={AMIA_SCENES.scene4NuevaPregunta.videoEndSec}
              durationInFrames={AMIA_SCENES.scene4NuevaPregunta.durationInFrames}
              subtitles={AMIA_SUBTITLES.scene4NuevaPregunta}
              transitionIn="zoomOut"
            />
          </Sequence>

          <Sequence
            from={AMIA_SCENES.scene5RevelacionJuicio.from}
            durationInFrames={AMIA_SCENES.scene5RevelacionJuicio.durationInFrames}
            name={AMIA_SCENES.scene5RevelacionJuicio.id}
          >
            <AmiaStage
              videoStartSec={AMIA_SCENES.scene5RevelacionJuicio.videoStartSec}
              videoEndSec={AMIA_SCENES.scene5RevelacionJuicio.videoEndSec}
              durationInFrames={AMIA_SCENES.scene5RevelacionJuicio.durationInFrames}
              subtitles={AMIA_SUBTITLES.scene5RevelacionJuicio}
              transitionIn="slideLeft"
              badge={{
                text: "2004 · JUICIO ANULADO",
                accentColor: AMIA_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={AMIA_SCENES.scene6GiroFinalCorte.from}
            durationInFrames={AMIA_SCENES.scene6GiroFinalCorte.durationInFrames}
            name={AMIA_SCENES.scene6GiroFinalCorte.id}
          >
            <AmiaStage
              videoStartSec={AMIA_SCENES.scene6GiroFinalCorte.videoStartSec}
              videoEndSec={AMIA_SCENES.scene6GiroFinalCorte.videoEndSec}
              durationInFrames={AMIA_SCENES.scene6GiroFinalCorte.durationInFrames}
              subtitles={AMIA_SUBTITLES.scene6GiroFinalCorte}
              transitionIn="zoom"
              badge={{
                text: "CORTE IDH 2024 · JUICIO 2025",
                accentColor: "#1E3A6E",
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={AMIA_SCENES.scene7CierreJusticia.from}
            durationInFrames={AMIA_SCENES.scene7CierreJusticia.durationInFrames}
            name={AMIA_SCENES.scene7CierreJusticia.id}
          >
            <Scene7Cierre />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
