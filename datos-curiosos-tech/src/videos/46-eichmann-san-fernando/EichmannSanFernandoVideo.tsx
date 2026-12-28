import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import { EICHMANN_PALETTE, EichmannStage } from "./components/EichmannStage";
import { Scene8Cierre } from "./scenes/Scene8Cierre";
import { EICHMANN_CONFIG, EICHMANN_SCENES, EICHMANN_SUBTITLES } from "./script";

export type EichmannSanFernandoVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const EichmannSanFernandoVideo: React.FC<
  EichmannSanFernandoVideoProps
> = ({ coverFrames = EICHMANN_CONFIG.defaultCoverFrames }) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = EICHMANN_SCENES.scene2Llegada1950.from;
  const s3 = EICHMANN_SCENES.scene3RutinaFabrica.from;
  const s4 = EICHMANN_SCENES.scene4SospechaHermann.from;
  const s5 = EICHMANN_SCENES.scene5MossadVigilancia.from;
  const s6 = EICHMANN_SCENES.scene6RamoFlores.from;
  const s7 = EICHMANN_SCENES.scene7Captura11Mayo.from;

  return (
    <AbsoluteFill style={{ backgroundColor: EICHMANN_PALETTE.bgNight }}>
      {/* Portada embebida en frames 0..coverFrames (1080×1920 lista para Reels/TikTok) */}
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={EICHMANN_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: EICHMANN_PALETTE.bgNight }}>
          {/* =================================================================== */}
          {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
          {/* =================================================================== */}
          {EICHMANN_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(EICHMANN_CONFIG.voiceover.src)}
              volume={EICHMANN_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Transiciones sobrias y tensión documental)           */}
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
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="unlockChime" from={s6 + 18} volume={0.2} durationInFrames={42} />

          <Sequence from={s7 - 10} durationInFrames={24} name="sfx-whoosh-s7">
            <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
          </Sequence>
          <SfxCue sound="uiTick" from={s7 + 16} volume={0.24} durationInFrames={16} />

          {/* =================================================================== */}
          {/* 8 ESCENAS FULL-BLEED (3780 frames = 63.00s @ 60fps, sin CTA)        */}
          {/* =================================================================== */}
          <Sequence
            from={EICHMANN_SCENES.scene1HookCasa.from}
            durationInFrames={EICHMANN_SCENES.scene1HookCasa.durationInFrames}
            name={EICHMANN_SCENES.scene1HookCasa.id}
          >
            <EichmannStage
              videoStartSec={EICHMANN_SCENES.scene1HookCasa.videoStartSec}
              videoEndSec={EICHMANN_SCENES.scene1HookCasa.videoEndSec}
              durationInFrames={EICHMANN_SCENES.scene1HookCasa.durationInFrames}
              subtitles={EICHMANN_SUBTITLES.scene1HookCasa}
              transitionIn="cut"
              badge={{
                text: "PROVINCIA DE BUENOS AIRES",
                accentColor: EICHMANN_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 195,
              }}
            />
          </Sequence>

          <Sequence
            from={EICHMANN_SCENES.scene2Llegada1950.from}
            durationInFrames={EICHMANN_SCENES.scene2Llegada1950.durationInFrames}
            name={EICHMANN_SCENES.scene2Llegada1950.id}
          >
            <EichmannStage
              videoStartSec={EICHMANN_SCENES.scene2Llegada1950.videoStartSec}
              videoEndSec={EICHMANN_SCENES.scene2Llegada1950.videoEndSec}
              durationInFrames={EICHMANN_SCENES.scene2Llegada1950.durationInFrames}
              subtitles={EICHMANN_SUBTITLES.scene2Llegada1950}
              transitionIn="zoom"
              badge={{
                text: "1950 · «RICARDO KLEMENT»",
                accentColor: EICHMANN_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={EICHMANN_SCENES.scene3RutinaFabrica.from}
            durationInFrames={EICHMANN_SCENES.scene3RutinaFabrica.durationInFrames}
            name={EICHMANN_SCENES.scene3RutinaFabrica.id}
          >
            <EichmannStage
              videoStartSec={EICHMANN_SCENES.scene3RutinaFabrica.videoStartSec}
              videoEndSec={EICHMANN_SCENES.scene3RutinaFabrica.videoEndSec}
              durationInFrames={EICHMANN_SCENES.scene3RutinaFabrica.durationInFrames}
              subtitles={EICHMANN_SUBTITLES.scene3RutinaFabrica}
              transitionIn="slideLeft"
              badge={{
                text: "CALLE GARIBALDI · SAN FERNANDO",
                accentColor: EICHMANN_PALETTE.skyArg,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={EICHMANN_SCENES.scene4SospechaHermann.from}
            durationInFrames={EICHMANN_SCENES.scene4SospechaHermann.durationInFrames}
            name={EICHMANN_SCENES.scene4SospechaHermann.id}
          >
            <EichmannStage
              videoStartSec={EICHMANN_SCENES.scene4SospechaHermann.videoStartSec}
              videoEndSec={EICHMANN_SCENES.scene4SospechaHermann.videoEndSec}
              durationInFrames={EICHMANN_SCENES.scene4SospechaHermann.durationInFrames}
              subtitles={EICHMANN_SUBTITLES.scene4SospechaHermann}
              transitionIn="zoomOut"
              badge={{
                text: "LA PISTA QUE LO DELATÓ",
                accentColor: EICHMANN_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={EICHMANN_SCENES.scene5MossadVigilancia.from}
            durationInFrames={EICHMANN_SCENES.scene5MossadVigilancia.durationInFrames}
            name={EICHMANN_SCENES.scene5MossadVigilancia.id}
          >
            <EichmannStage
              videoStartSec={EICHMANN_SCENES.scene5MossadVigilancia.videoStartSec}
              videoEndSec={EICHMANN_SCENES.scene5MossadVigilancia.videoEndSec}
              durationInFrames={EICHMANN_SCENES.scene5MossadVigilancia.durationInFrames}
              subtitles={EICHMANN_SUBTITLES.scene5MossadVigilancia}
              transitionIn="slideLeft"
              badge={{
                text: "MAYO 1960 · OPERACIÓN SECRETA",
                accentColor: EICHMANN_PALETTE.slate,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={EICHMANN_SCENES.scene6RamoFlores.from}
            durationInFrames={EICHMANN_SCENES.scene6RamoFlores.durationInFrames}
            name={EICHMANN_SCENES.scene6RamoFlores.id}
          >
            <EichmannStage
              videoStartSec={EICHMANN_SCENES.scene6RamoFlores.videoStartSec}
              videoEndSec={EICHMANN_SCENES.scene6RamoFlores.videoEndSec}
              durationInFrames={EICHMANN_SCENES.scene6RamoFlores.durationInFrames}
              subtitles={EICHMANN_SUBTITLES.scene6RamoFlores}
              transitionIn="zoom"
              badge={{
                text: "IDENTIDAD CONFIRMADA",
                accentColor: "#15803D",
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={EICHMANN_SCENES.scene7Captura11Mayo.from}
            durationInFrames={EICHMANN_SCENES.scene7Captura11Mayo.durationInFrames}
            name={EICHMANN_SCENES.scene7Captura11Mayo.id}
          >
            <EichmannStage
              videoStartSec={EICHMANN_SCENES.scene7Captura11Mayo.videoStartSec}
              videoEndSec={EICHMANN_SCENES.scene7Captura11Mayo.videoEndSec}
              durationInFrames={EICHMANN_SCENES.scene7Captura11Mayo.durationInFrames}
              subtitles={EICHMANN_SUBTITLES.scene7Captura11Mayo}
              transitionIn="cut"
              badge={{
                text: "11 DE MAYO DE 1960 · CAPTURA",
                accentColor: EICHMANN_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={EICHMANN_SCENES.scene8CierreBarrio.from}
            durationInFrames={EICHMANN_SCENES.scene8CierreBarrio.durationInFrames}
            name={EICHMANN_SCENES.scene8CierreBarrio.id}
          >
            <Scene8Cierre />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
