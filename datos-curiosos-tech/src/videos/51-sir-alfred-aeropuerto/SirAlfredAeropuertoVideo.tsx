import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import { SIR_ALFRED_PALETTE, SirAlfredStage } from "./components/SirAlfredStage";
import { Scene7Cierre } from "./scenes/Scene7Cierre";
import {
  SIR_ALFRED_CONFIG,
  SIR_ALFRED_SCENES,
  SIR_ALFRED_SUBTITLES,
} from "./script";

export type SirAlfredAeropuertoVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const SirAlfredAeropuertoVideo: React.FC<
  SirAlfredAeropuertoVideoProps
> = ({ coverFrames = SIR_ALFRED_CONFIG.defaultCoverFrames }) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = SIR_ALFRED_SCENES.scene2ContextoCdg1988.from;
  const s3 = SIR_ALFRED_SCENES.scene3LimboDocumentos.from;
  const s4 = SIR_ALFRED_SCENES.scene4BancoRojoAlfred.from;
  const s5 = SIR_ALFRED_SCENES.scene5GiroSalida.from;
  const s6 = SIR_ALFRED_SCENES.scene6TheTerminal2006.from;

  return (
    <AbsoluteFill style={{ backgroundColor: SIR_ALFRED_PALETTE.bgNight }}>
      {/* Portada embebida en frames 0..coverFrames (1080×1920 lista para Reels/TikTok) */}
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={SIR_ALFRED_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: SIR_ALFRED_PALETTE.bgNight }}>
          {/* =================================================================== */}
          {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
          {/* =================================================================== */}
          {SIR_ALFRED_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(SIR_ALFRED_CONFIG.voiceover.src)}
              volume={SIR_ALFRED_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Transiciones sobrias de crónica humana)              */}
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
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="unlockChime" from={s4 + 18} volume={0.18} durationInFrames={40} />

          <Sequence from={s5 - 10} durationInFrames={24} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s5 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s6 - 10} durationInFrames={24} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s6 + 16} volume={0.2} durationInFrames={16} />

          {/* =================================================================== */}
          {/* 7 ACTOS FULL-BLEED (4500 frames = 75.00s @ 60fps, sin CTA)          */}
          {/* =================================================================== */}
          <Sequence
            from={SIR_ALFRED_SCENES.scene1ParadojaAviones.from}
            durationInFrames={SIR_ALFRED_SCENES.scene1ParadojaAviones.durationInFrames}
            name={SIR_ALFRED_SCENES.scene1ParadojaAviones.id}
          >
            <SirAlfredStage
              videoStartSec={SIR_ALFRED_SCENES.scene1ParadojaAviones.videoStartSec}
              videoEndSec={SIR_ALFRED_SCENES.scene1ParadojaAviones.videoEndSec}
              durationInFrames={SIR_ALFRED_SCENES.scene1ParadojaAviones.durationInFrames}
              subtitles={SIR_ALFRED_SUBTITLES.scene1ParadojaAviones}
              transitionIn="cut"
            />
          </Sequence>

          <Sequence
            from={SIR_ALFRED_SCENES.scene2ContextoCdg1988.from}
            durationInFrames={SIR_ALFRED_SCENES.scene2ContextoCdg1988.durationInFrames}
            name={SIR_ALFRED_SCENES.scene2ContextoCdg1988.id}
          >
            <SirAlfredStage
              videoStartSec={SIR_ALFRED_SCENES.scene2ContextoCdg1988.videoStartSec}
              videoEndSec={SIR_ALFRED_SCENES.scene2ContextoCdg1988.videoEndSec}
              durationInFrames={SIR_ALFRED_SCENES.scene2ContextoCdg1988.durationInFrames}
              subtitles={SIR_ALFRED_SUBTITLES.scene2ContextoCdg1988}
              transitionIn="zoom"
              badge={{
                text: "1988 · CHARLES DE GAULLE · T1",
                accentColor: SIR_ALFRED_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={SIR_ALFRED_SCENES.scene3LimboDocumentos.from}
            durationInFrames={SIR_ALFRED_SCENES.scene3LimboDocumentos.durationInFrames}
            name={SIR_ALFRED_SCENES.scene3LimboDocumentos.id}
          >
            <SirAlfredStage
              videoStartSec={SIR_ALFRED_SCENES.scene3LimboDocumentos.videoStartSec}
              videoEndSec={SIR_ALFRED_SCENES.scene3LimboDocumentos.videoEndSec}
              durationInFrames={SIR_ALFRED_SCENES.scene3LimboDocumentos.durationInFrames}
              subtitles={SIR_ALFRED_SUBTITLES.scene3LimboDocumentos}
              transitionIn="slideLeft"
              badge={{
                text: "LIMBO MIGRATORIO",
                accentColor: SIR_ALFRED_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={SIR_ALFRED_SCENES.scene4BancoRojoAlfred.from}
            durationInFrames={SIR_ALFRED_SCENES.scene4BancoRojoAlfred.durationInFrames}
            name={SIR_ALFRED_SCENES.scene4BancoRojoAlfred.id}
          >
            <SirAlfredStage
              videoStartSec={SIR_ALFRED_SCENES.scene4BancoRojoAlfred.videoStartSec}
              videoEndSec={SIR_ALFRED_SCENES.scene4BancoRojoAlfred.videoEndSec}
              durationInFrames={SIR_ALFRED_SCENES.scene4BancoRojoAlfred.durationInFrames}
              subtitles={SIR_ALFRED_SUBTITLES.scene4BancoRojoAlfred}
              transitionIn="zoomOut"
              badge={{
                text: "EL BANCO ROJO · «SIR ALFRED»",
                accentColor: SIR_ALFRED_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={SIR_ALFRED_SCENES.scene5GiroSalida.from}
            durationInFrames={SIR_ALFRED_SCENES.scene5GiroSalida.durationInFrames}
            name={SIR_ALFRED_SCENES.scene5GiroSalida.id}
          >
            <SirAlfredStage
              videoStartSec={SIR_ALFRED_SCENES.scene5GiroSalida.videoStartSec}
              videoEndSec={SIR_ALFRED_SCENES.scene5GiroSalida.videoEndSec}
              durationInFrames={SIR_ALFRED_SCENES.scene5GiroSalida.durationInFrames}
              subtitles={SIR_ALFRED_SUBTITLES.scene5GiroSalida}
              transitionIn="slideLeft"
              badge={{
                text: "CUANDO PUDO SALIR…",
                accentColor: "#1E3A6E",
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={SIR_ALFRED_SCENES.scene6TheTerminal2006.from}
            durationInFrames={SIR_ALFRED_SCENES.scene6TheTerminal2006.durationInFrames}
            name={SIR_ALFRED_SCENES.scene6TheTerminal2006.id}
          >
            <SirAlfredStage
              videoStartSec={SIR_ALFRED_SCENES.scene6TheTerminal2006.videoStartSec}
              videoEndSec={SIR_ALFRED_SCENES.scene6TheTerminal2006.videoEndSec}
              durationInFrames={SIR_ALFRED_SCENES.scene6TheTerminal2006.durationInFrames}
              subtitles={SIR_ALFRED_SUBTITLES.scene6TheTerminal2006}
              transitionIn="zoom"
              badge={{
                text: "THE TERMINAL · SALIDA EN 2006",
                accentColor: SIR_ALFRED_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={SIR_ALFRED_SCENES.scene7RegresoCierre.from}
            durationInFrames={SIR_ALFRED_SCENES.scene7RegresoCierre.durationInFrames}
            name={SIR_ALFRED_SCENES.scene7RegresoCierre.id}
          >
            <Scene7Cierre />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
