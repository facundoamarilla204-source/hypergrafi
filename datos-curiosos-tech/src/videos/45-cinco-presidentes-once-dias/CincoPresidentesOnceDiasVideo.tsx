import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import {
  CincoPresidentesStage,
  CRONICAS_ARG_PALETTE,
} from "./components/CincoPresidentesStage";
import { CoverFrame } from "./components/CoverFrame";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  CINCO_PRESIDENTES_CONFIG,
  CINCO_PRESIDENTES_SCENES,
  CINCO_PRESIDENTES_SUBTITLES,
} from "./script";

export type CincoPresidentesOnceDiasVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const CincoPresidentesOnceDiasVideo: React.FC<
  CincoPresidentesOnceDiasVideoProps
> = ({ coverFrames = CINCO_PRESIDENTES_CONFIG.defaultCoverFrames }) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = CINCO_PRESIDENTES_SCENES.scene2DeLaRuaHelicoptero.from;
  const s3 = CINCO_PRESIDENTES_SCENES.scene3RamonPuerta48h.from;
  const s4 = CINCO_PRESIDENTES_SCENES.scene4RodriguezSaa7Dias.from;
  const s5 = CINCO_PRESIDENTES_SCENES.scene5Camano2Dias.from;
  const s6 = CINCO_PRESIDENTES_SCENES.scene6DuhaldeQuinto.from;
  const s7 = CINCO_PRESIDENTES_SCENES.scene7LeyAcefalia.from;

  return (
    <AbsoluteFill style={{ backgroundColor: CRONICAS_ARG_PALETTE.bgNight }}>
      {/* Portada embebida en frames 0..coverFrames (1080×1920 lista para Reels/TikTok) */}
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={CINCO_PRESIDENTES_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: CRONICAS_ARG_PALETTE.bgNight }}>
          {/* =================================================================== */}
          {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
          {/* =================================================================== */}
          {CINCO_PRESIDENTES_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(CINCO_PRESIDENTES_CONFIG.voiceover.src)}
              volume={CINCO_PRESIDENTES_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Transiciones sobrias y marcadores cronológicos)      */}
          {/* =================================================================== */}
          <Sequence from={s2 - 10} durationInFrames={24} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s2 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s3 - 10} durationInFrames={24} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s3 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s4 - 10} durationInFrames={24} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
          </Sequence>
          <SfxCue sound="uiTick" from={s4 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s5 - 10} durationInFrames={24} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s5 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s6 - 10} durationInFrames={24} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s6 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s7 - 10} durationInFrames={24} name="sfx-whoosh-s7">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="unlockChime" from={s7 + 20} volume={0.22} durationInFrames={45} />

          {/* =================================================================== */}
          {/* 8 ESCENAS FULL-BLEED (3850 frames = 64.17s @ 60fps)                 */}
          {/* =================================================================== */}
          <Sequence
            from={CINCO_PRESIDENTES_SCENES.scene1HookPregunta.from}
            durationInFrames={CINCO_PRESIDENTES_SCENES.scene1HookPregunta.durationInFrames}
            name={CINCO_PRESIDENTES_SCENES.scene1HookPregunta.id}
          >
            <CincoPresidentesStage
              videoStartSec={CINCO_PRESIDENTES_SCENES.scene1HookPregunta.videoStartSec}
              videoEndSec={CINCO_PRESIDENTES_SCENES.scene1HookPregunta.videoEndSec}
              durationInFrames={CINCO_PRESIDENTES_SCENES.scene1HookPregunta.durationInFrames}
              subtitles={CINCO_PRESIDENTES_SUBTITLES.scene1HookPregunta}
              transitionIn="cut"
              badge={{
                text: "DICIEMBRE 2001 · ARGENTINA",
                accentColor: CRONICAS_ARG_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 335,
              }}
            />
          </Sequence>

          <Sequence
            from={CINCO_PRESIDENTES_SCENES.scene2DeLaRuaHelicoptero.from}
            durationInFrames={CINCO_PRESIDENTES_SCENES.scene2DeLaRuaHelicoptero.durationInFrames}
            name={CINCO_PRESIDENTES_SCENES.scene2DeLaRuaHelicoptero.id}
          >
            <CincoPresidentesStage
              videoStartSec={CINCO_PRESIDENTES_SCENES.scene2DeLaRuaHelicoptero.videoStartSec}
              videoEndSec={CINCO_PRESIDENTES_SCENES.scene2DeLaRuaHelicoptero.videoEndSec}
              durationInFrames={CINCO_PRESIDENTES_SCENES.scene2DeLaRuaHelicoptero.durationInFrames}
              subtitles={CINCO_PRESIDENTES_SUBTITLES.scene2DeLaRuaHelicoptero}
              transitionIn="zoom"
              badge={{
                text: "1 · 20 DIC · DE LA RÚA",
                accentColor: CRONICAS_ARG_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CINCO_PRESIDENTES_SCENES.scene3RamonPuerta48h.from}
            durationInFrames={CINCO_PRESIDENTES_SCENES.scene3RamonPuerta48h.durationInFrames}
            name={CINCO_PRESIDENTES_SCENES.scene3RamonPuerta48h.id}
          >
            <CincoPresidentesStage
              videoStartSec={CINCO_PRESIDENTES_SCENES.scene3RamonPuerta48h.videoStartSec}
              videoEndSec={CINCO_PRESIDENTES_SCENES.scene3RamonPuerta48h.videoEndSec}
              durationInFrames={CINCO_PRESIDENTES_SCENES.scene3RamonPuerta48h.durationInFrames}
              subtitles={CINCO_PRESIDENTES_SUBTITLES.scene3RamonPuerta48h}
              transitionIn="slideLeft"
              badge={{
                text: "2 · 21 DIC · PUERTA (48 HS)",
                accentColor: CRONICAS_ARG_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CINCO_PRESIDENTES_SCENES.scene4RodriguezSaa7Dias.from}
            durationInFrames={CINCO_PRESIDENTES_SCENES.scene4RodriguezSaa7Dias.durationInFrames}
            name={CINCO_PRESIDENTES_SCENES.scene4RodriguezSaa7Dias.id}
          >
            <CincoPresidentesStage
              videoStartSec={CINCO_PRESIDENTES_SCENES.scene4RodriguezSaa7Dias.videoStartSec}
              videoEndSec={CINCO_PRESIDENTES_SCENES.scene4RodriguezSaa7Dias.videoEndSec}
              durationInFrames={CINCO_PRESIDENTES_SCENES.scene4RodriguezSaa7Dias.durationInFrames}
              subtitles={CINCO_PRESIDENTES_SUBTITLES.scene4RodriguezSaa7Dias}
              transitionIn="zoomOut"
              badge={{
                text: "3 · 23 DIC · RODRÍGUEZ SAÁ (7 DÍAS)",
                accentColor: CRONICAS_ARG_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CINCO_PRESIDENTES_SCENES.scene5Camano2Dias.from}
            durationInFrames={CINCO_PRESIDENTES_SCENES.scene5Camano2Dias.durationInFrames}
            name={CINCO_PRESIDENTES_SCENES.scene5Camano2Dias.id}
          >
            <CincoPresidentesStage
              videoStartSec={CINCO_PRESIDENTES_SCENES.scene5Camano2Dias.videoStartSec}
              videoEndSec={CINCO_PRESIDENTES_SCENES.scene5Camano2Dias.videoEndSec}
              durationInFrames={CINCO_PRESIDENTES_SCENES.scene5Camano2Dias.durationInFrames}
              subtitles={CINCO_PRESIDENTES_SUBTITLES.scene5Camano2Dias}
              transitionIn="slideLeft"
              badge={{
                text: "4 · 30 DIC · CAMAÑO (2 DÍAS)",
                accentColor: CRONICAS_ARG_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CINCO_PRESIDENTES_SCENES.scene6DuhaldeQuinto.from}
            durationInFrames={CINCO_PRESIDENTES_SCENES.scene6DuhaldeQuinto.durationInFrames}
            name={CINCO_PRESIDENTES_SCENES.scene6DuhaldeQuinto.id}
          >
            <CincoPresidentesStage
              videoStartSec={CINCO_PRESIDENTES_SCENES.scene6DuhaldeQuinto.videoStartSec}
              videoEndSec={CINCO_PRESIDENTES_SCENES.scene6DuhaldeQuinto.videoEndSec}
              durationInFrames={CINCO_PRESIDENTES_SCENES.scene6DuhaldeQuinto.durationInFrames}
              subtitles={CINCO_PRESIDENTES_SUBTITLES.scene6DuhaldeQuinto}
              transitionIn="zoom"
              badge={{
                text: "5 · 1 ENE 2002 · DUHALDE",
                accentColor: "#1E3A6E",
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CINCO_PRESIDENTES_SCENES.scene7LeyAcefalia.from}
            durationInFrames={CINCO_PRESIDENTES_SCENES.scene7LeyAcefalia.durationInFrames}
            name={CINCO_PRESIDENTES_SCENES.scene7LeyAcefalia.id}
          >
            <CincoPresidentesStage
              videoStartSec={CINCO_PRESIDENTES_SCENES.scene7LeyAcefalia.videoStartSec}
              videoEndSec={CINCO_PRESIDENTES_SCENES.scene7LeyAcefalia.videoEndSec}
              durationInFrames={CINCO_PRESIDENTES_SCENES.scene7LeyAcefalia.durationInFrames}
              subtitles={CINCO_PRESIDENTES_SUBTITLES.scene7LeyAcefalia}
              transitionIn="cut"
              badge={{
                text: "LEY DE ACEFALÍA",
                accentColor: CRONICAS_ARG_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={CINCO_PRESIDENTES_SCENES.scene8OutroCTA.from}
            durationInFrames={CINCO_PRESIDENTES_SCENES.scene8OutroCTA.durationInFrames}
            name={CINCO_PRESIDENTES_SCENES.scene8OutroCTA.id}
          >
            <Scene8OutroCTA />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
