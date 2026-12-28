import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import { EMBAJADA_PALETTE, EmbajadaStage } from "./components/EmbajadaStage";
import { Scene7Cierre } from "./scenes/Scene7Cierre";
import {
  EMBAJADA_CONFIG,
  EMBAJADA_SCENES,
  EMBAJADA_SUBTITLES,
} from "./script";

export type EmbajadaIsraelVideoProps = {
  /** Portada embebida al inicio del video para Reels/TikTok (default: 2 frames) */
  coverFrames?: number;
};

export const EmbajadaIsraelVideo: React.FC<EmbajadaIsraelVideoProps> = ({
  coverFrames = EMBAJADA_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s2 = EMBAJADA_SCENES.scene2ContextoRetiro.from;
  const s3 = EMBAJADA_SCENES.scene3PrimeraPistaCorte.from;
  const s4 = EMBAJADA_SCENES.scene4NuevaPregunta.from;
  const s5 = EMBAJADA_SCENES.scene5RevelacionPistas.from;
  const s6 = EMBAJADA_SCENES.scene6GiroFinal1999.from;

  return (
    <AbsoluteFill style={{ backgroundColor: EMBAJADA_PALETTE.bgNight }}>
      {/* Portada embebida en frames 0..coverFrames (1080×1920 lista para Reels/TikTok) */}
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={EMBAJADA_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: EMBAJADA_PALETTE.bgNight }}>
          {/* =================================================================== */}
          {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
          {/* =================================================================== */}
          {EMBAJADA_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(EMBAJADA_CONFIG.voiceover.src)}
              volume={EMBAJADA_CONFIG.voiceover.volume}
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
          {/* 7 ACTOS FULL-BLEED (4423 frames = 73.72s @ 60fps, sin CTA)          */}
          {/* =================================================================== */}
          <Sequence
            from={EMBAJADA_SCENES.scene1PreguntaInicial.from}
            durationInFrames={EMBAJADA_SCENES.scene1PreguntaInicial.durationInFrames}
            name={EMBAJADA_SCENES.scene1PreguntaInicial.id}
          >
            <EmbajadaStage
              videoStartSec={EMBAJADA_SCENES.scene1PreguntaInicial.videoStartSec}
              videoEndSec={EMBAJADA_SCENES.scene1PreguntaInicial.videoEndSec}
              durationInFrames={EMBAJADA_SCENES.scene1PreguntaInicial.durationInFrames}
              subtitles={EMBAJADA_SUBTITLES.scene1PreguntaInicial}
              transitionIn="cut"
            />
          </Sequence>

          <Sequence
            from={EMBAJADA_SCENES.scene2ContextoRetiro.from}
            durationInFrames={EMBAJADA_SCENES.scene2ContextoRetiro.durationInFrames}
            name={EMBAJADA_SCENES.scene2ContextoRetiro.id}
          >
            <EmbajadaStage
              videoStartSec={EMBAJADA_SCENES.scene2ContextoRetiro.videoStartSec}
              videoEndSec={EMBAJADA_SCENES.scene2ContextoRetiro.videoEndSec}
              durationInFrames={EMBAJADA_SCENES.scene2ContextoRetiro.durationInFrames}
              subtitles={EMBAJADA_SUBTITLES.scene2ContextoRetiro}
              transitionIn="zoom"
              badge={{
                text: "17 MAR 1992 · ARROYO Y SUIPACHA",
                accentColor: EMBAJADA_PALETTE.alertRed,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={EMBAJADA_SCENES.scene3PrimeraPistaCorte.from}
            durationInFrames={EMBAJADA_SCENES.scene3PrimeraPistaCorte.durationInFrames}
            name={EMBAJADA_SCENES.scene3PrimeraPistaCorte.id}
          >
            <EmbajadaStage
              videoStartSec={EMBAJADA_SCENES.scene3PrimeraPistaCorte.videoStartSec}
              videoEndSec={EMBAJADA_SCENES.scene3PrimeraPistaCorte.videoEndSec}
              durationInFrames={EMBAJADA_SCENES.scene3PrimeraPistaCorte.durationInFrames}
              subtitles={EMBAJADA_SUBTITLES.scene3PrimeraPistaCorte}
              transitionIn="slideLeft"
              badge={{
                text: "22 VÍCTIMAS · CORTE SUPREMA",
                accentColor: "#1E3A6E",
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={EMBAJADA_SCENES.scene4NuevaPregunta.from}
            durationInFrames={EMBAJADA_SCENES.scene4NuevaPregunta.durationInFrames}
            name={EMBAJADA_SCENES.scene4NuevaPregunta.id}
          >
            <EmbajadaStage
              videoStartSec={EMBAJADA_SCENES.scene4NuevaPregunta.videoStartSec}
              videoEndSec={EMBAJADA_SCENES.scene4NuevaPregunta.videoEndSec}
              durationInFrames={EMBAJADA_SCENES.scene4NuevaPregunta.durationInFrames}
              subtitles={EMBAJADA_SUBTITLES.scene4NuevaPregunta}
              transitionIn="zoomOut"
            />
          </Sequence>

          <Sequence
            from={EMBAJADA_SCENES.scene5RevelacionPistas.from}
            durationInFrames={EMBAJADA_SCENES.scene5RevelacionPistas.durationInFrames}
            name={EMBAJADA_SCENES.scene5RevelacionPistas.id}
          >
            <EmbajadaStage
              videoStartSec={EMBAJADA_SCENES.scene5RevelacionPistas.videoStartSec}
              videoEndSec={EMBAJADA_SCENES.scene5RevelacionPistas.videoEndSec}
              durationInFrames={EMBAJADA_SCENES.scene5RevelacionPistas.durationInFrames}
              subtitles={EMBAJADA_SUBTITLES.scene5RevelacionPistas}
              transitionIn="slideLeft"
              badge={{
                text: "TRIPLE FRONTERA · CAPTURAS PENDIENTES",
                accentColor: EMBAJADA_PALETTE.terracotta,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={EMBAJADA_SCENES.scene6GiroFinal1999.from}
            durationInFrames={EMBAJADA_SCENES.scene6GiroFinal1999.durationInFrames}
            name={EMBAJADA_SCENES.scene6GiroFinal1999.id}
          >
            <EmbajadaStage
              videoStartSec={EMBAJADA_SCENES.scene6GiroFinal1999.videoStartSec}
              videoEndSec={EMBAJADA_SCENES.scene6GiroFinal1999.videoEndSec}
              durationInFrames={EMBAJADA_SCENES.scene6GiroFinal1999.durationInFrames}
              subtitles={EMBAJADA_SUBTITLES.scene6GiroFinal1999}
              transitionIn="zoom"
              badge={{
                text: "1999 · ATAQUE EXTERNO PROBADO",
                accentColor: EMBAJADA_PALETTE.slate,
                top: 430,
                appearAtFrame: 16,
              }}
            />
          </Sequence>

          <Sequence
            from={EMBAJADA_SCENES.scene7CierreDeuda.from}
            durationInFrames={EMBAJADA_SCENES.scene7CierreDeuda.durationInFrames}
            name={EMBAJADA_SCENES.scene7CierreDeuda.id}
          >
            <Scene7Cierre />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
