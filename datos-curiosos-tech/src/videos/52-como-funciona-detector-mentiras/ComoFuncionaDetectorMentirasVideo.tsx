import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import { POLY_PALETTE } from "./components/PoligrafoStage";
import {
  Scene1HookPelicula,
  Scene2NoLeeMente,
  Scene3CuatroSensores,
  Scene4LineaBase,
  Scene5PreguntasClave,
  Scene6FalsoPositivo,
  Scene7MentirososFrios,
  Scene8CierreTribunal,
} from "./scenes/PoligrafoScenes";
import { POLIGRAFO_CONFIG, POLIGRAFO_SCENES } from "./script";

export type ComoFuncionaDetectorMentirasProps = {
  /** Corte opcional de portada embebida al inicio (default: 2 frames) */
  coverFrames?: number;
};

export const ComoFuncionaDetectorMentirasVideo: React.FC<
  ComoFuncionaDetectorMentirasProps
> = ({ coverFrames = POLIGRAFO_CONFIG.defaultCoverFrames }) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s1 = POLIGRAFO_SCENES.scene1HookPelicula.from;
  const s2 = POLIGRAFO_SCENES.scene2NoLeeMente.from;
  const s3 = POLIGRAFO_SCENES.scene3CuatroSensores.from;
  const s4 = POLIGRAFO_SCENES.scene4LineaBase.from;
  const s5 = POLIGRAFO_SCENES.scene5PreguntasClave.from;
  const s6 = POLIGRAFO_SCENES.scene6FalsoPositivo.from;
  const s7 = POLIGRAFO_SCENES.scene7MentirososFrios.from;
  const s8 = POLIGRAFO_SCENES.scene8CierreTribunal.from;

  return (
    <AbsoluteFill style={{ backgroundColor: POLY_PALETTE.bgRoom }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={POLIGRAFO_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: POLY_PALETTE.bgRoom }}>
          {/* VOZ EN OFF OFICIAL (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · 1.05) */}
          {POLIGRAFO_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(POLIGRAFO_CONFIG.voiceover.src)}
              volume={POLIGRAFO_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Aguja, pitido, latido, alerta cómica, martillo, whoosh) */}
          {/* =================================================================== */}
          {/* Escena 1: rasgueo rápido de aguja (271f) + pitido "¡MENTIRA!" (394f) */}
          <Sequence from={s1 + 268} durationInFrames={72} name="sfx-needle-s1">
            <Audio src={staticFile("sfx/detector-mentiras/needle-scratch.wav")} volume={0.34} />
          </Sequence>
          <Sequence from={s1 + 394} durationInFrames={28} name="sfx-beep-s1">
            <Audio src={staticFile("sfx/detector-mentiras/lie-beep.wav")} volume={0.34} />
          </Sequence>

          {/* Escena 2: whoosh + rasgueo suave al hacer zoom a las líneas de tinta */}
          <Sequence from={s2 - 8} durationInFrames={22} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/detector-mentiras/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s2 + 120} durationInFrames={64} name="sfx-needle-s2">
            <Audio src={staticFile("sfx/detector-mentiras/needle-scratch.wav")} volume={0.22} />
          </Sequence>

          {/* Escena 3: whoosh + 4 ticks sincronizados + latido sutil en "ritmo cardíaco" */}
          <Sequence from={s3 - 8} durationInFrames={22} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/detector-mentiras/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s3 + 242} durationInFrames={160} name="sfx-heartbeat-s3">
            <Audio src={staticFile("sfx/detector-mentiras/heartbeat-nerves.wav")} volume={0.26} />
          </Sequence>
          <SfxCue sound="uiTick" from={s3 + 242} volume={0.24} durationInFrames={16} />
          <SfxCue sound="uiTick" from={s3 + 315} volume={0.24} durationInFrames={16} />
          <SfxCue sound="uiTick" from={s3 + 412} volume={0.24} durationInFrames={16} />
          <SfxCue sound="uiTick" from={s3 + 492} volume={0.24} durationInFrames={16} />

          {/* Escena 4: whoosh + ticks suaves para preguntas simples y línea base */}
          <Sequence from={s4 - 8} durationInFrames={22} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/detector-mentiras/whoosh-clean.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s4 + 132} volume={0.22} durationInFrames={16} />
          <SfxCue sound="uiTick" from={s4 + 188} volume={0.22} durationInFrames={16} />

          {/* Escena 5: whoosh + latido de nervios + rasgueo fuerte de aguja */}
          <Sequence from={s5 - 8} durationInFrames={22} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/detector-mentiras/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s5 + 245} durationInFrames={185} name="sfx-heartbeat-s5">
            <Audio src={staticFile("sfx/detector-mentiras/heartbeat-nerves.wav")} volume={0.32} />
          </Sequence>
          <Sequence from={s5 + 345} durationInFrames={72} name="sfx-needle-s5">
            <Audio src={staticFile("sfx/detector-mentiras/needle-scratch.wav")} volume={0.32} />
          </Sequence>

          {/* Escena 6: whoosh + latido nervioso + gota/alerta cómica en "falso positivo" */}
          <Sequence from={s6 - 8} durationInFrames={22} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/detector-mentiras/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s6 + 215} durationInFrames={180} name="sfx-heartbeat-s6">
            <Audio src={staticFile("sfx/detector-mentiras/heartbeat-nerves.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s6 + 480} durationInFrames={36} name="sfx-sweat-alert-s6">
            <Audio src={staticFile("sfx/detector-mentiras/sweat-comic-alert.wav")} volume={0.36} />
          </Sequence>

          {/* Escena 7: whoosh + tick seco en mentiroso frío */}
          <Sequence from={s7 - 8} durationInFrames={22} name="sfx-whoosh-s7">
            <Audio src={staticFile("sfx/detector-mentiras/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s7 + 168} volume={0.24} durationInFrames={16} />

          {/* Escena 8: whoosh + golpe suave de martillo judicial ("prueba definitiva") */}
          <Sequence from={s8 - 8} durationInFrames={22} name="sfx-whoosh-s8">
            <Audio src={staticFile("sfx/detector-mentiras/whoosh-clean.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s8 + 168} durationInFrames={42} name="sfx-gavel-s8">
            <Audio src={staticFile("sfx/detector-mentiras/gavel-strike.wav")} volume={0.38} />
          </Sequence>

          {/* =================================================================== */}
          {/* 8 ESCENAS ANIMADAS FULL-BLEED 1080×1920 (SIN OUTRO CTA)             */}
          {/* =================================================================== */}
          <Sequence
            from={POLIGRAFO_SCENES.scene1HookPelicula.from}
            durationInFrames={POLIGRAFO_SCENES.scene1HookPelicula.durationInFrames}
            name={POLIGRAFO_SCENES.scene1HookPelicula.id}
          >
            <Scene1HookPelicula />
          </Sequence>

          <Sequence
            from={POLIGRAFO_SCENES.scene2NoLeeMente.from}
            durationInFrames={POLIGRAFO_SCENES.scene2NoLeeMente.durationInFrames}
            name={POLIGRAFO_SCENES.scene2NoLeeMente.id}
          >
            <Scene2NoLeeMente />
          </Sequence>

          <Sequence
            from={POLIGRAFO_SCENES.scene3CuatroSensores.from}
            durationInFrames={POLIGRAFO_SCENES.scene3CuatroSensores.durationInFrames}
            name={POLIGRAFO_SCENES.scene3CuatroSensores.id}
          >
            <Scene3CuatroSensores />
          </Sequence>

          <Sequence
            from={POLIGRAFO_SCENES.scene4LineaBase.from}
            durationInFrames={POLIGRAFO_SCENES.scene4LineaBase.durationInFrames}
            name={POLIGRAFO_SCENES.scene4LineaBase.id}
          >
            <Scene4LineaBase />
          </Sequence>

          <Sequence
            from={POLIGRAFO_SCENES.scene5PreguntasClave.from}
            durationInFrames={POLIGRAFO_SCENES.scene5PreguntasClave.durationInFrames}
            name={POLIGRAFO_SCENES.scene5PreguntasClave.id}
          >
            <Scene5PreguntasClave />
          </Sequence>

          <Sequence
            from={POLIGRAFO_SCENES.scene6FalsoPositivo.from}
            durationInFrames={POLIGRAFO_SCENES.scene6FalsoPositivo.durationInFrames}
            name={POLIGRAFO_SCENES.scene6FalsoPositivo.id}
          >
            <Scene6FalsoPositivo />
          </Sequence>

          <Sequence
            from={POLIGRAFO_SCENES.scene7MentirososFrios.from}
            durationInFrames={POLIGRAFO_SCENES.scene7MentirososFrios.durationInFrames}
            name={POLIGRAFO_SCENES.scene7MentirososFrios.id}
          >
            <Scene7MentirososFrios />
          </Sequence>

          <Sequence
            from={POLIGRAFO_SCENES.scene8CierreTribunal.from}
            durationInFrames={POLIGRAFO_SCENES.scene8CierreTribunal.durationInFrames}
            name={POLIGRAFO_SCENES.scene8CierreTribunal.id}
          >
            <Scene8CierreTribunal />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
