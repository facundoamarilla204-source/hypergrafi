import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { BUS_PALETTE } from "./components/CartoonBusStage";
import { CoverFrame } from "./components/CoverFrame";
import {
  Scene1HookColectivo,
  Scene2CerebroGuardia,
  Scene3PilotoAutomatico,
  Scene4PistasSilenciosas,
  Scene5Calculadora99,
  Scene6AlertaEsAca,
  Scene7DesvioPanico,
} from "./scenes/ColectivoScenes";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  COLECTIVO_CONFIG,
  COLECTIVO_CTA_START_LOCAL,
  COLECTIVO_SCENES,
} from "./script";

export type CerebroParadaColectivoProps = {
  /** Corte opcional de portada embebida al inicio (default: 2 frames) */
  coverFrames?: number;
};

export const CerebroParadaColectivoVideo: React.FC<CerebroParadaColectivoProps> = ({
  coverFrames = COLECTIVO_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s1 = COLECTIVO_SCENES.scene1HookColectivo.from;
  const s2 = COLECTIVO_SCENES.scene2CerebroGuardia.from;
  const s3 = COLECTIVO_SCENES.scene3PilotoAutomatico.from;
  const s4 = COLECTIVO_SCENES.scene4PistasSilenciosas.from;
  const s5 = COLECTIVO_SCENES.scene5Calculadora99.from;
  const s6 = COLECTIVO_SCENES.scene6AlertaEsAca.from;
  const s7 = COLECTIVO_SCENES.scene7DesvioPanico.from;
  const s8 = COLECTIVO_SCENES.scene8OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: BUS_PALETTE.bgNight }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={COLECTIVO_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: BUS_PALETTE.bgNight }}>
          {/* VOZ EN OFF OFICIAL (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · 1.05) */}
          {COLECTIVO_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(COLECTIVO_CONFIG.voiceover.src)}
              volume={COLECTIVO_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Motor colectivo, timbre, radar, frenada, whooshes)   */}
          {/* =================================================================== */}
          {/* Escena 1: motor grave suave de colectivo + timbre clásico al tocar STOP */}
          <Sequence from={s1} durationInFrames={560} name="sfx-bus-engine-s1">
            <Audio src={staticFile("sfx/cerebro-colectivo/bus-engine-hum.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s1 + 546} durationInFrames={56} name="sfx-bus-bell-s1">
            <Audio src={staticFile("sfx/cerebro-colectivo/bus-stop-bell.wav")} volume={0.38} />
          </Sequence>

          {/* Escena 2: whoosh + radar/blips sutiles del cerebro en segundo plano */}
          <Sequence from={s2 - 8} durationInFrames={22} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/cerebro-colectivo/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s2 + 120} durationInFrames={28} name="sfx-radar-s2-1">
            <Audio src={staticFile("sfx/cerebro-colectivo/brain-radar-blip.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s2 + 295} durationInFrames={28} name="sfx-radar-s2-2">
            <Audio src={staticFile("sfx/cerebro-colectivo/brain-radar-blip.wav")} volume={0.26} />
          </Sequence>

          {/* Escena 3: whoosh + frenada neumática suave ("frenadas") + ticks en curvas/esquinas */}
          <Sequence from={s3 - 8} durationInFrames={22} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/cerebro-colectivo/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s3 + 345} durationInFrames={56} name="sfx-air-brake-s3">
            <Audio src={staticFile("sfx/cerebro-colectivo/air-brake-hiss.wav")} volume={0.28} />
          </Sequence>
          <SfxCue sound="uiTick" from={s3 + 416} volume={0.24} durationInFrames={16} />
          <SfxCue sound="uiTick" from={s3 + 490} volume={0.24} durationInFrames={16} />

          {/* Escena 4: whoosh + motor + lomo de burro + ticks en luz esquina y semáforo */}
          <Sequence from={s4 - 8} durationInFrames={22} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/cerebro-colectivo/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s4 + 20} durationInFrames={190} name="sfx-bus-engine-s4">
            <Audio src={staticFile("sfx/cerebro-colectivo/bus-engine-hum.wav")} volume={0.2} />
          </Sequence>
          <Sequence from={s4 + 158} durationInFrames={28} name="sfx-speed-bump-s4">
            <Audio src={staticFile("sfx/cerebro-colectivo/speed-bump-thud.wav")} volume={0.36} />
          </Sequence>
          <SfxCue sound="uiTick" from={s4 + 232} volume={0.22} durationInFrames={16} />
          <SfxCue sound="uiTick" from={s4 + 322} volume={0.24} durationInFrames={16} />

          {/* Escena 5: whoosh + radar/blips de suma de micro-señales hasta 99% */}
          <Sequence from={s5 - 8} durationInFrames={22} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/cerebro-colectivo/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s5 + 48} durationInFrames={28} name="sfx-radar-s5-1">
            <Audio src={staticFile("sfx/cerebro-colectivo/brain-radar-blip.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s5 + 135} durationInFrames={28} name="sfx-radar-s5-2">
            <Audio src={staticFile("sfx/cerebro-colectivo/brain-radar-blip.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s5 + 292} volume={0.28} durationInFrames={16} />

          {/* Escena 6: whoosh + alerta "¡ES ACÁ!" + timbre de bajada */}
          <Sequence from={s6 - 8} durationInFrames={22} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/cerebro-colectivo/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s6 + 190} durationInFrames={34} name="sfx-alert-s6">
            <Audio src={staticFile("sfx/cerebro-colectivo/alert-ding.wav")} volume={0.34} />
          </Sequence>
          <Sequence from={s6 + 322} durationInFrames={56} name="sfx-bus-bell-s6">
            <Audio src={staticFile("sfx/cerebro-colectivo/bus-stop-bell.wav")} volume={0.36} />
          </Sequence>

          {/* Escena 7: whoosh + frenada neumática en el DESVÍO */}
          <Sequence from={s7 - 8} durationInFrames={22} name="sfx-whoosh-s7">
            <Audio src={staticFile("sfx/cerebro-colectivo/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s7 + 246} durationInFrames={56} name="sfx-air-brake-s7">
            <Audio src={staticFile("sfx/cerebro-colectivo/air-brake-hiss.wav")} volume={0.3} />
          </Sequence>

          {/* Escena 8: whoosh + motor alejándose + chime limpio en BrandOutroCTA */}
          <Sequence from={s8 - 8} durationInFrames={22} name="sfx-whoosh-s8">
            <Audio src={staticFile("sfx/cerebro-colectivo/whoosh-clean.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s8 + 10} durationInFrames={200} name="sfx-bus-depart-s8">
            <Audio src={staticFile("sfx/cerebro-colectivo/bus-engine-hum.wav")} volume={0.16} />
          </Sequence>
          <SfxCue
            sound="unlockChime"
            from={s8 + COLECTIVO_CTA_START_LOCAL}
            volume={0.3}
            durationInFrames={60}
          />

          {/* =================================================================== */}
          {/* 8 ESCENAS ANIMADAS FULL-BLEED 1080×1920                             */}
          {/* =================================================================== */}
          <Sequence
            from={COLECTIVO_SCENES.scene1HookColectivo.from}
            durationInFrames={COLECTIVO_SCENES.scene1HookColectivo.durationInFrames}
            name={COLECTIVO_SCENES.scene1HookColectivo.id}
          >
            <Scene1HookColectivo />
          </Sequence>

          <Sequence
            from={COLECTIVO_SCENES.scene2CerebroGuardia.from}
            durationInFrames={COLECTIVO_SCENES.scene2CerebroGuardia.durationInFrames}
            name={COLECTIVO_SCENES.scene2CerebroGuardia.id}
          >
            <Scene2CerebroGuardia />
          </Sequence>

          <Sequence
            from={COLECTIVO_SCENES.scene3PilotoAutomatico.from}
            durationInFrames={COLECTIVO_SCENES.scene3PilotoAutomatico.durationInFrames}
            name={COLECTIVO_SCENES.scene3PilotoAutomatico.id}
          >
            <Scene3PilotoAutomatico />
          </Sequence>

          <Sequence
            from={COLECTIVO_SCENES.scene4PistasSilenciosas.from}
            durationInFrames={COLECTIVO_SCENES.scene4PistasSilenciosas.durationInFrames}
            name={COLECTIVO_SCENES.scene4PistasSilenciosas.id}
          >
            <Scene4PistasSilenciosas />
          </Sequence>

          <Sequence
            from={COLECTIVO_SCENES.scene5Calculadora99.from}
            durationInFrames={COLECTIVO_SCENES.scene5Calculadora99.durationInFrames}
            name={COLECTIVO_SCENES.scene5Calculadora99.id}
          >
            <Scene5Calculadora99 />
          </Sequence>

          <Sequence
            from={COLECTIVO_SCENES.scene6AlertaEsAca.from}
            durationInFrames={COLECTIVO_SCENES.scene6AlertaEsAca.durationInFrames}
            name={COLECTIVO_SCENES.scene6AlertaEsAca.id}
          >
            <Scene6AlertaEsAca />
          </Sequence>

          <Sequence
            from={COLECTIVO_SCENES.scene7DesvioPanico.from}
            durationInFrames={COLECTIVO_SCENES.scene7DesvioPanico.durationInFrames}
            name={COLECTIVO_SCENES.scene7DesvioPanico.id}
          >
            <Scene7DesvioPanico />
          </Sequence>

          <Sequence
            from={COLECTIVO_SCENES.scene8OutroCTA.from}
            durationInFrames={COLECTIVO_SCENES.scene8OutroCTA.durationInFrames}
            name={COLECTIVO_SCENES.scene8OutroCTA.id}
          >
            <Scene8OutroCTA />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
