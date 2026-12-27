import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { ARBOLES_PALETTE, ArbolesStage } from "./components/ArbolesStage";
import { CoverFrame } from "./components/CoverFrame";
import { Scene7OutroCTA } from "./scenes/Scene7OutroCTA";
import {
  ARBOLES_SENALES_CONFIG,
  ARBOLES_SENALES_CTA_START_LOCAL,
  ARBOLES_SENALES_SCENES,
  ARBOLES_SENALES_SUBTITLES,
} from "./script";

export type ArbolesSinSenalesVideoProps = {
  /** Corte inicial opcional de portada embebida (default: 2 frames) */
  coverFrames?: number;
};

export const ArbolesSinSenalesVideo: React.FC<ArbolesSinSenalesVideoProps> = ({
  coverFrames = ARBOLES_SENALES_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s1 = ARBOLES_SENALES_SCENES.scene1HookArboles.from;
  const s2 = ARBOLES_SENALES_SCENES.scene2RedQuimica.from;
  const s3 = ARBOLES_SENALES_SCENES.scene3AvisoCortado.from;
  const s4 = ARBOLES_SENALES_SCENES.scene4PlagaEnCadena.from;
  const s5 = ARBOLES_SENALES_SCENES.scene5SequiaYCalor.from;
  const s6 = ARBOLES_SENALES_SCENES.scene6AireSecoMantenimiento.from;
  const s7 = ARBOLES_SENALES_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: ARBOLES_PALETTE.bgDark }}>
      {/* Portada embebida opcional al inicio (frames 0..coverFrames) */}
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      {/* Cuerpo principal desplazado `offset` frames para respetar la portada inicial */}
      <Sequence from={offset} durationInFrames={ARBOLES_SENALES_CONFIG.totalFrames} name="MainTimeline">
        <AbsoluteFill style={{ backgroundColor: ARBOLES_PALETTE.bgDark }}>
          {/* =================================================================== */}
          {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
          {/* =================================================================== */}
          {ARBOLES_SENALES_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(ARBOLES_SENALES_CONFIG.voiceover.src)}
              volume={ARBOLES_SENALES_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Brisa, pulso raíces, alarma suave, crujido, viento)  */}
          {/* =================================================================== */}
          <Sequence from={s1} durationInFrames={240} name="sfx-brisa-s1">
            <Audio src={staticFile("sfx/arboles-senales/brisa-hojas.wav")} volume={0.24} />
          </Sequence>

          <Sequence from={s2 - 10} durationInFrames={24} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s2 + 30} durationInFrames={96} name="sfx-pulso-raices-s2">
            <Audio src={staticFile("sfx/arboles-senales/pulso-raices.wav")} volume={0.26} />
          </Sequence>

          <Sequence from={s3 - 10} durationInFrames={24} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s3 + 18} durationInFrames={72} name="sfx-alarma-suave-s3">
            <Audio src={staticFile("sfx/arboles-senales/alarma-suave.wav")} volume={0.28} />
          </Sequence>

          <Sequence from={s4 - 10} durationInFrames={24} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s4 + 25} durationInFrames={52} name="sfx-crujido-1-s4">
            <Audio src={staticFile("sfx/arboles-senales/crujido-hojas.wav")} volume={0.3} />
          </Sequence>
          <Sequence from={s4 + 170} durationInFrames={52} name="sfx-crujido-2-s4">
            <Audio src={staticFile("sfx/arboles-senales/crujido-hojas.wav")} volume={0.26} />
          </Sequence>

          <Sequence from={s5 - 10} durationInFrames={24} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s5 + 18} durationInFrames={210} name="sfx-viento-seco-s5">
            <Audio src={staticFile("sfx/arboles-senales/viento-seco.wav")} volume={0.24} />
          </Sequence>

          <Sequence from={s6 - 10} durationInFrames={24} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s6 + 20} durationInFrames={210} name="sfx-viento-ciudad-s6">
            <Audio src={staticFile("sfx/arboles-senales/viento-seco.wav")} volume={0.18} />
          </Sequence>

          <Sequence from={s7} durationInFrames={240} name="sfx-brisa-s7">
            <Audio src={staticFile("sfx/arboles-senales/brisa-hojas.wav")} volume={0.2} />
          </Sequence>
          <SfxCue
            sound="unlockChime"
            from={s7 + ARBOLES_SENALES_CTA_START_LOCAL}
            volume={0.3}
            durationInFrames={55}
          />

          {/* =================================================================== */}
          {/* 7 ESCENAS FULL-BLEED + CIERRE BrandOutroCTA                         */}
          {/* =================================================================== */}
          <Sequence
            from={ARBOLES_SENALES_SCENES.scene1HookArboles.from}
            durationInFrames={ARBOLES_SENALES_SCENES.scene1HookArboles.durationInFrames}
            name={ARBOLES_SENALES_SCENES.scene1HookArboles.id}
          >
            <ArbolesStage
              videoStartSec={ARBOLES_SENALES_SCENES.scene1HookArboles.videoStartSec}
              videoEndSec={ARBOLES_SENALES_SCENES.scene1HookArboles.videoEndSec}
              durationInFrames={ARBOLES_SENALES_SCENES.scene1HookArboles.durationInFrames}
              subtitles={ARBOLES_SENALES_SUBTITLES.scene1HookArboles}
              transitionIn="cut"
              badge={{
                text: "Sin señal química 🌳❌",
                accentColor: ARBOLES_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 18,
              }}
            />
          </Sequence>

          <Sequence
            from={ARBOLES_SENALES_SCENES.scene2RedQuimica.from}
            durationInFrames={ARBOLES_SENALES_SCENES.scene2RedQuimica.durationInFrames}
            name={ARBOLES_SENALES_SCENES.scene2RedQuimica.id}
          >
            <ArbolesStage
              videoStartSec={ARBOLES_SENALES_SCENES.scene2RedQuimica.videoStartSec}
              videoEndSec={ARBOLES_SENALES_SCENES.scene2RedQuimica.videoEndSec}
              durationInFrames={ARBOLES_SENALES_SCENES.scene2RedQuimica.durationInFrames}
              subtitles={ARBOLES_SENALES_SUBTITLES.scene2RedQuimica}
              transitionIn="zoom"
              badge={{
                text: "Aire + Raíces 🌱",
                accentColor: ARBOLES_PALETTE.leafGreen,
                top: 430,
                appearAtFrame: 22,
              }}
            />
          </Sequence>

          <Sequence
            from={ARBOLES_SENALES_SCENES.scene3AvisoCortado.from}
            durationInFrames={ARBOLES_SENALES_SCENES.scene3AvisoCortado.durationInFrames}
            name={ARBOLES_SENALES_SCENES.scene3AvisoCortado.id}
          >
            <ArbolesStage
              videoStartSec={ARBOLES_SENALES_SCENES.scene3AvisoCortado.videoStartSec}
              videoEndSec={ARBOLES_SENALES_SCENES.scene3AvisoCortado.videoEndSec}
              durationInFrames={ARBOLES_SENALES_SCENES.scene3AvisoCortado.durationInFrames}
              subtitles={ARBOLES_SENALES_SUBTITLES.scene3AvisoCortado}
              transitionIn="slideLeft"
              badge={{
                text: "Sin defensas a tiempo",
                accentColor: "#DC2626",
                top: 430,
                appearAtFrame: 20,
              }}
            />
          </Sequence>

          <Sequence
            from={ARBOLES_SENALES_SCENES.scene4PlagaEnCadena.from}
            durationInFrames={ARBOLES_SENALES_SCENES.scene4PlagaEnCadena.durationInFrames}
            name={ARBOLES_SENALES_SCENES.scene4PlagaEnCadena.id}
          >
            <ArbolesStage
              videoStartSec={ARBOLES_SENALES_SCENES.scene4PlagaEnCadena.videoStartSec}
              videoEndSec={ARBOLES_SENALES_SCENES.scene4PlagaEnCadena.videoEndSec}
              durationInFrames={ARBOLES_SENALES_SCENES.scene4PlagaEnCadena.durationInFrames}
              subtitles={ARBOLES_SENALES_SUBTITLES.scene4PlagaEnCadena}
              transitionIn="zoom"
              badge={{
                text: "Plaga en cadena 🐛",
                accentColor: "#B91C1C",
                top: 430,
                appearAtFrame: 18,
              }}
            />
          </Sequence>

          <Sequence
            from={ARBOLES_SENALES_SCENES.scene5SequiaYCalor.from}
            durationInFrames={ARBOLES_SENALES_SCENES.scene5SequiaYCalor.durationInFrames}
            name={ARBOLES_SENALES_SCENES.scene5SequiaYCalor.id}
          >
            <ArbolesStage
              videoStartSec={ARBOLES_SENALES_SCENES.scene5SequiaYCalor.videoStartSec}
              videoEndSec={ARBOLES_SENALES_SCENES.scene5SequiaYCalor.videoEndSec}
              durationInFrames={ARBOLES_SENALES_SCENES.scene5SequiaYCalor.durationInFrames}
              subtitles={ARBOLES_SENALES_SUBTITLES.scene5SequiaYCalor}
              transitionIn="zoomOut"
              badge={{
                text: "Sequía • Menos sombra ☀️",
                accentColor: "#EA580C",
                top: 430,
                appearAtFrame: 20,
              }}
            />
          </Sequence>

          <Sequence
            from={ARBOLES_SENALES_SCENES.scene6AireSecoMantenimiento.from}
            durationInFrames={ARBOLES_SENALES_SCENES.scene6AireSecoMantenimiento.durationInFrames}
            name={ARBOLES_SENALES_SCENES.scene6AireSecoMantenimiento.id}
          >
            <ArbolesStage
              videoStartSec={ARBOLES_SENALES_SCENES.scene6AireSecoMantenimiento.videoStartSec}
              videoEndSec={ARBOLES_SENALES_SCENES.scene6AireSecoMantenimiento.videoEndSec}
              durationInFrames={ARBOLES_SENALES_SCENES.scene6AireSecoMantenimiento.durationInFrames}
              subtitles={ARBOLES_SENALES_SUBTITLES.scene6AireSecoMantenimiento}
              transitionIn="slideLeft"
              badge={{
                text: "Mantenimiento ↑↑",
                accentColor: ARBOLES_PALETTE.amber,
                top: 430,
                appearAtFrame: 20,
              }}
            />
          </Sequence>

          <Sequence
            from={ARBOLES_SENALES_SCENES.scene7OutroCTA.from}
            durationInFrames={ARBOLES_SENALES_SCENES.scene7OutroCTA.durationInFrames}
            name={ARBOLES_SENALES_SCENES.scene7OutroCTA.id}
          >
            <Scene7OutroCTA />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
