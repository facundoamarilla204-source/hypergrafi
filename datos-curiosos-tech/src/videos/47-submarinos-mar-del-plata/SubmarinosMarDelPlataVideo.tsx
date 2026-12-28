import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import { SUBMARINOS_PALETTE, SubmarinosStage } from "./components/SubmarinosStage";
import { Scene7Cierre } from "./scenes/Scene7Cierre";
import {
  SUBMARINOS_CONFIG,
  SUBMARINOS_SCENES,
  SUBMARINOS_SUBTITLES,
} from "./script";

export type SubmarinosMarDelPlataVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const SubmarinosMarDelPlataVideo: React.FC<
  SubmarinosMarDelPlataVideoProps
> = ({ coverFrames = SUBMARINOS_CONFIG.defaultCoverFrames }) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = SUBMARINOS_SCENES.scene2U530Julio.from;
  const s3 = SUBMARINOS_SCENES.scene3SinBitacora.from;
  const s4 = SUBMARINOS_SCENES.scene4U977Agosto.from;
  const s5 = SUBMARINOS_SCENES.scene5EntregaEEUU.from;
  const s6 = SUBMARINOS_SCENES.scene6TeoriasPatagonia.from;

  return (
    <AbsoluteFill style={{ backgroundColor: SUBMARINOS_PALETTE.bgNight }}>
      {/* Portada embebida en frames 0..coverFrames (1080×1920 lista para Reels/TikTok) */}
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={SUBMARINOS_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: SUBMARINOS_PALETTE.bgNight }}>
          {/* =================================================================== */}
          {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
          {/* =================================================================== */}
          {SUBMARINOS_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(SUBMARINOS_CONFIG.voiceover.src)}
              volume={SUBMARINOS_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Transiciones sobrias y tensión naval)                */}
          {/* =================================================================== */}
          <Sequence from={s2 - 10} durationInFrames={24} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s2 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s3 - 10} durationInFrames={24} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s3 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s4 - 10} durationInFrames={24} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s4 + 16} volume={0.22} durationInFrames={16} />

          <Sequence from={s5 - 10} durationInFrames={24} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s5 + 16} volume={0.2} durationInFrames={16} />

          <Sequence from={s6 - 10} durationInFrames={24} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="unlockChime" from={s6 + 18} volume={0.2} durationInFrames={42} />

          {/* =================================================================== */}
          {/* 7 ESCENAS FULL-BLEED (3775 frames = 62.92s @ 60fps, sin CTA)        */}
          {/* =================================================================== */}
          <Sequence
            from={SUBMARINOS_SCENES.scene1HookSubmarinos.from}
            durationInFrames={SUBMARINOS_SCENES.scene1HookSubmarinos.durationInFrames}
            name={SUBMARINOS_SCENES.scene1HookSubmarinos.id}
          >
            <SubmarinosStage
              videoStartSec={SUBMARINOS_SCENES.scene1HookSubmarinos.videoStartSec}
              videoEndSec={SUBMARINOS_SCENES.scene1HookSubmarinos.videoEndSec}
              durationInFrames={SUBMARINOS_SCENES.scene1HookSubmarinos.durationInFrames}
              subtitles={SUBMARINOS_SUBTITLES.scene1HookSubmarinos}
              transitionIn="cut"
              badge={{
                text: "POSGUERRA · 1945",
                accentColor: SUBMARINOS_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 210,
              }}
            />
          </Sequence>

          <Sequence
            from={SUBMARINOS_SCENES.scene2U530Julio.from}
            durationInFrames={SUBMARINOS_SCENES.scene2U530Julio.durationInFrames}
            name={SUBMARINOS_SCENES.scene2U530Julio.id}
          >
            <SubmarinosStage
              videoStartSec={SUBMARINOS_SCENES.scene2U530Julio.videoStartSec}
              videoEndSec={SUBMARINOS_SCENES.scene2U530Julio.videoEndSec}
              durationInFrames={SUBMARINOS_SCENES.scene2U530Julio.durationInFrames}
              subtitles={SUBMARINOS_SUBTITLES.scene2U530Julio}
              transitionIn="zoom"
              badge={{
                text: "10 JUL 1945 · SUBMARINO U-530",
                accentColor: SUBMARINOS_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={SUBMARINOS_SCENES.scene3SinBitacora.from}
            durationInFrames={SUBMARINOS_SCENES.scene3SinBitacora.durationInFrames}
            name={SUBMARINOS_SCENES.scene3SinBitacora.id}
          >
            <SubmarinosStage
              videoStartSec={SUBMARINOS_SCENES.scene3SinBitacora.videoStartSec}
              videoEndSec={SUBMARINOS_SCENES.scene3SinBitacora.videoEndSec}
              durationInFrames={SUBMARINOS_SCENES.scene3SinBitacora.durationInFrames}
              subtitles={SUBMARINOS_SUBTITLES.scene3SinBitacora}
              transitionIn="slideLeft"
              badge={{
                text: "SIN TORPEDOS · SIN BITÁCORA",
                accentColor: SUBMARINOS_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={SUBMARINOS_SCENES.scene4U977Agosto.from}
            durationInFrames={SUBMARINOS_SCENES.scene4U977Agosto.durationInFrames}
            name={SUBMARINOS_SCENES.scene4U977Agosto.id}
          >
            <SubmarinosStage
              videoStartSec={SUBMARINOS_SCENES.scene4U977Agosto.videoStartSec}
              videoEndSec={SUBMARINOS_SCENES.scene4U977Agosto.videoEndSec}
              durationInFrames={SUBMARINOS_SCENES.scene4U977Agosto.durationInFrames}
              subtitles={SUBMARINOS_SUBTITLES.scene4U977Agosto}
              transitionIn="zoomOut"
              badge={{
                text: "17 AGO 1945 · SUBMARINO U-977",
                accentColor: SUBMARINOS_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={SUBMARINOS_SCENES.scene5EntregaEEUU.from}
            durationInFrames={SUBMARINOS_SCENES.scene5EntregaEEUU.durationInFrames}
            name={SUBMARINOS_SCENES.scene5EntregaEEUU.id}
          >
            <SubmarinosStage
              videoStartSec={SUBMARINOS_SCENES.scene5EntregaEEUU.videoStartSec}
              videoEndSec={SUBMARINOS_SCENES.scene5EntregaEEUU.videoEndSec}
              durationInFrames={SUBMARINOS_SCENES.scene5EntregaEEUU.durationInFrames}
              subtitles={SUBMARINOS_SUBTITLES.scene5EntregaEEUU}
              transitionIn="slideLeft"
              badge={{
                text: "INTERROGATORIOS EN EE. UU.",
                accentColor: SUBMARINOS_PALETTE.slate,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={SUBMARINOS_SCENES.scene6TeoriasPatagonia.from}
            durationInFrames={SUBMARINOS_SCENES.scene6TeoriasPatagonia.durationInFrames}
            name={SUBMARINOS_SCENES.scene6TeoriasPatagonia.id}
          >
            <SubmarinosStage
              videoStartSec={SUBMARINOS_SCENES.scene6TeoriasPatagonia.videoStartSec}
              videoEndSec={SUBMARINOS_SCENES.scene6TeoriasPatagonia.videoEndSec}
              durationInFrames={SUBMARINOS_SCENES.scene6TeoriasPatagonia.durationInFrames}
              subtitles={SUBMARINOS_SUBTITLES.scene6TeoriasPatagonia}
              transitionIn="zoom"
              badge={{
                text: "RUTAS SECRETAS · PATAGONIA",
                accentColor: "#1E3A6E",
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={SUBMARINOS_SCENES.scene7CierreMisterio.from}
            durationInFrames={SUBMARINOS_SCENES.scene7CierreMisterio.durationInFrames}
            name={SUBMARINOS_SCENES.scene7CierreMisterio.id}
          >
            <Scene7Cierre />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
