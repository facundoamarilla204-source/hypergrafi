import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CARTOON_PALETTE, CartoonStage } from "./components/CartoonStage";
import { Scene7OutroCTA } from "./scenes/Scene7OutroCTA";
import {
  NAVIDAD_ROJA_CONFIG,
  NAVIDAD_ROJA_SCENES,
  NAVIDAD_ROJA_SUBTITLES,
} from "./script";

export const PorQueNavidadEsRojaVideo: React.FC = () => {
  const s1 = NAVIDAD_ROJA_SCENES.scene1HookBotella.from;
  const s2 = NAVIDAD_ROJA_SCENES.scene2SigloXIXColores.from;
  const s3 = NAVIDAD_ROJA_SCENES.scene3Quiosco1880.from;
  const s4 = NAVIDAD_ROJA_SCENES.scene4Estudio1931.from;
  const s5 = NAVIDAD_ROJA_SCENES.scene5CartelesPlaneta.from;
  const s6 = NAVIDAD_ROJA_SCENES.scene6ColorOficial.from;
  const s7 = NAVIDAD_ROJA_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: CARTOON_PALETTE.bgNight }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {NAVIDAD_ROJA_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(NAVIDAD_ROJA_CONFIG.voiceover.src)}
          volume={NAVIDAD_ROJA_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (Campanas navideñas suaves, pops cómic y whooshes)    */}
      {/* =================================================================== */}
      {/* Escena 1: Apertura navideña + pop del badge "¿Lo inventó Coca-Cola?" */}
      <Sequence from={s1 + 4} durationInFrames={90} name="sfx-campanas-s1">
        <Audio src={staticFile("sfx/navidad-roja/campanas-navidad.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={s1 + 24} durationInFrames={20} name="sfx-pop-s1">
        <Audio src={staticFile("sfx/navidad-roja/pop-comic.wav")} volume={0.26} />
      </Sequence>

      {/* Corte 1 -> 2: Whoosh + pop SIGLO XIX */}
      <Sequence from={s2 - 10} durationInFrames={30} name="sfx-whoosh-s2">
        <Audio src={staticFile("sfx/navidad-roja/whoosh-suave.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={s2 + 18} durationInFrames={20} name="sfx-pop-s2">
        <Audio src={staticFile("sfx/navidad-roja/pop-comic.wav")} volume={0.24} />
      </Sequence>

      {/* Corte 2 -> 3: Whoosh + pop REVISTA 1880 */}
      <Sequence from={s3 - 10} durationInFrames={30} name="sfx-whoosh-s3">
        <Audio src={staticFile("sfx/navidad-roja/whoosh-suave.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={s3 + 16} durationInFrames={20} name="sfx-pop-s3">
        <Audio src={staticFile("sfx/navidad-roja/pop-comic.wav")} volume={0.24} />
      </Sequence>

      {/* Corte 3 -> 4: Whoosh + pop ESTUDIO 1931 + chime idea */}
      <Sequence from={s4 - 10} durationInFrames={30} name="sfx-whoosh-s4">
        <Audio src={staticFile("sfx/navidad-roja/whoosh-suave.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={s4 + 18} durationInFrames={20} name="sfx-pop-s4">
        <Audio src={staticFile("sfx/navidad-roja/pop-comic.wav")} volume={0.24} />
      </Sequence>
      <SfxCue sound="uiTick" from={s4 + 180} volume={0.22} durationInFrames={16} />

      {/* Corte 4 -> 5: Whoosh + campanas al revelarse los carteles */}
      <Sequence from={s5 - 10} durationInFrames={30} name="sfx-whoosh-s5">
        <Audio src={staticFile("sfx/navidad-roja/whoosh-suave.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={s5 + 14} durationInFrames={90} name="sfx-campanas-s5">
        <Audio src={staticFile("sfx/navidad-roja/campanas-navidad.wav")} volume={0.2} />
      </Sequence>

      {/* Corte 5 -> 6: Whoosh + pop "El color oficial ✅" */}
      <Sequence from={s6 - 10} durationInFrames={30} name="sfx-whoosh-s6">
        <Audio src={staticFile("sfx/navidad-roja/whoosh-suave.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={s6 + 170} durationInFrames={20} name="sfx-pop-s6">
        <Audio src={staticFile("sfx/navidad-roja/pop-comic.wav")} volume={0.28} />
      </Sequence>
      <SfxCue sound="unlockChime" from={s6 + 175} volume={0.28} durationInFrames={55} />

      {/* Corte 6 -> 7: Whoosh + campanas + chime CTA */}
      <Sequence from={s7 - 10} durationInFrames={30} name="sfx-whoosh-s7">
        <Audio src={staticFile("sfx/navidad-roja/whoosh-suave.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s7 + 177} durationInFrames={90} name="sfx-campanas-s7">
        <Audio src={staticFile("sfx/navidad-roja/campanas-navidad.wav")} volume={0.22} />
      </Sequence>
      <SfxCue sound="unlockChime" from={s7 + 205} volume={0.32} durationInFrames={60} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (3430 frames = 57.17s @ 60fps, 7 escenas)        */}
      {/* =================================================================== */}
      <Sequence
        from={NAVIDAD_ROJA_SCENES.scene1HookBotella.from}
        durationInFrames={NAVIDAD_ROJA_SCENES.scene1HookBotella.durationInFrames}
        name={NAVIDAD_ROJA_SCENES.scene1HookBotella.id}
      >
        <CartoonStage
          videoStartSec={NAVIDAD_ROJA_SCENES.scene1HookBotella.videoStartSec}
          videoEndSec={NAVIDAD_ROJA_SCENES.scene1HookBotella.videoEndSec}
          durationInFrames={NAVIDAD_ROJA_SCENES.scene1HookBotella.durationInFrames}
          subtitles={NAVIDAD_ROJA_SUBTITLES.scene1HookBotella}
          transitionIn="zoom"
          badge={{
            text: "¿Lo inventó Coca-Cola?",
            accentColor: CARTOON_PALETTE.christmasRed,
            top: 430,
            appearAtFrame: 24,
          }}
        />
      </Sequence>

      <Sequence
        from={NAVIDAD_ROJA_SCENES.scene2SigloXIXColores.from}
        durationInFrames={NAVIDAD_ROJA_SCENES.scene2SigloXIXColores.durationInFrames}
        name={NAVIDAD_ROJA_SCENES.scene2SigloXIXColores.id}
      >
        <CartoonStage
          videoStartSec={NAVIDAD_ROJA_SCENES.scene2SigloXIXColores.videoStartSec}
          videoEndSec={NAVIDAD_ROJA_SCENES.scene2SigloXIXColores.videoEndSec}
          durationInFrames={NAVIDAD_ROJA_SCENES.scene2SigloXIXColores.durationInFrames}
          subtitles={NAVIDAD_ROJA_SUBTITLES.scene2SigloXIXColores}
          transitionIn="slideLeft"
          badge={{
            text: "SIGLO XIX",
            accentColor: "#6B4226",
            top: 420,
            appearAtFrame: 18,
          }}
        />
      </Sequence>

      <Sequence
        from={NAVIDAD_ROJA_SCENES.scene3Quiosco1880.from}
        durationInFrames={NAVIDAD_ROJA_SCENES.scene3Quiosco1880.durationInFrames}
        name={NAVIDAD_ROJA_SCENES.scene3Quiosco1880.id}
      >
        <CartoonStage
          videoStartSec={NAVIDAD_ROJA_SCENES.scene3Quiosco1880.videoStartSec}
          videoEndSec={NAVIDAD_ROJA_SCENES.scene3Quiosco1880.videoEndSec}
          durationInFrames={NAVIDAD_ROJA_SCENES.scene3Quiosco1880.durationInFrames}
          subtitles={NAVIDAD_ROJA_SUBTITLES.scene3Quiosco1880}
          transitionIn="zoom"
          badge={{
            text: "REVISTA · 1880",
            accentColor: "#B45309",
            top: 420,
            appearAtFrame: 16,
          }}
        />
      </Sequence>

      <Sequence
        from={NAVIDAD_ROJA_SCENES.scene4Estudio1931.from}
        durationInFrames={NAVIDAD_ROJA_SCENES.scene4Estudio1931.durationInFrames}
        name={NAVIDAD_ROJA_SCENES.scene4Estudio1931.id}
      >
        <CartoonStage
          videoStartSec={NAVIDAD_ROJA_SCENES.scene4Estudio1931.videoStartSec}
          videoEndSec={NAVIDAD_ROJA_SCENES.scene4Estudio1931.videoEndSec}
          durationInFrames={NAVIDAD_ROJA_SCENES.scene4Estudio1931.durationInFrames}
          subtitles={NAVIDAD_ROJA_SUBTITLES.scene4Estudio1931}
          transitionIn="zoomOut"
          badge={{
            text: "ESTUDIO · 1931",
            accentColor: "#1D4ED8",
            top: 420,
            appearAtFrame: 18,
          }}
        />
      </Sequence>

      <Sequence
        from={NAVIDAD_ROJA_SCENES.scene5CartelesPlaneta.from}
        durationInFrames={NAVIDAD_ROJA_SCENES.scene5CartelesPlaneta.durationInFrames}
        name={NAVIDAD_ROJA_SCENES.scene5CartelesPlaneta.id}
      >
        <CartoonStage
          videoStartSec={NAVIDAD_ROJA_SCENES.scene5CartelesPlaneta.videoStartSec}
          videoEndSec={NAVIDAD_ROJA_SCENES.scene5CartelesPlaneta.videoEndSec}
          durationInFrames={NAVIDAD_ROJA_SCENES.scene5CartelesPlaneta.durationInFrames}
          subtitles={NAVIDAD_ROJA_SUBTITLES.scene5CartelesPlaneta}
          transitionIn="zoomOut"
        />
      </Sequence>

      <Sequence
        from={NAVIDAD_ROJA_SCENES.scene6ColorOficial.from}
        durationInFrames={NAVIDAD_ROJA_SCENES.scene6ColorOficial.durationInFrames}
        name={NAVIDAD_ROJA_SCENES.scene6ColorOficial.id}
      >
        <CartoonStage
          videoStartSec={NAVIDAD_ROJA_SCENES.scene6ColorOficial.videoStartSec}
          videoEndSec={NAVIDAD_ROJA_SCENES.scene6ColorOficial.videoEndSec}
          durationInFrames={NAVIDAD_ROJA_SCENES.scene6ColorOficial.durationInFrames}
          subtitles={NAVIDAD_ROJA_SUBTITLES.scene6ColorOficial}
          transitionIn="slideLeft"
          badge={{
            text: "El color oficial ✅",
            accentColor: "#15803D",
            top: 1590,
            appearAtFrame: 170,
          }}
        />
      </Sequence>

      <Sequence
        from={NAVIDAD_ROJA_SCENES.scene7OutroCTA.from}
        durationInFrames={NAVIDAD_ROJA_SCENES.scene7OutroCTA.durationInFrames}
        name={NAVIDAD_ROJA_SCENES.scene7OutroCTA.id}
      >
        <Scene7OutroCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
