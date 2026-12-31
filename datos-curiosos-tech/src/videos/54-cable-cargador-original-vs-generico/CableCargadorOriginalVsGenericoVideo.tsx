import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import { CABLE_PALETTE } from "./components/TechnicalCableStage";
import {
  Scene1Comparativa,
  Scene2CalibreCobre,
  Scene3CableBaratoCCA,
  Scene4PerdidaCalor,
  Scene5ChipNegociacion,
  Scene6ModoSeguroLento,
  Scene7BlindajeInterno,
  Scene8CierreFisica,
} from "./scenes/CableScenes";
import { CABLE_CONFIG, CABLE_SCENES } from "./script";

export type CableCargadorOriginalVsGenericoProps = {
  /** Corte opcional de portada embebida al inicio (default: 2 frames) */
  coverFrames?: number;
};

export const CableCargadorOriginalVsGenericoVideo: React.FC<
  CableCargadorOriginalVsGenericoProps
> = ({ coverFrames = CABLE_CONFIG.defaultCoverFrames }) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s1 = CABLE_SCENES.scene1Comparativa.from;
  const s2 = CABLE_SCENES.scene2CalibreCobre.from;
  const s3 = CABLE_SCENES.scene3CableBaratoCCA.from;
  const s4 = CABLE_SCENES.scene4PerdidaCalor.from;
  const s5 = CABLE_SCENES.scene5ChipNegociacion.from;
  const s6 = CABLE_SCENES.scene6ModoSeguroLento.from;
  const s7 = CABLE_SCENES.scene7BlindajeInterno.from;
  const s8 = CABLE_SCENES.scene8CierreFisica.from;

  return (
    <AbsoluteFill style={{ backgroundColor: CABLE_PALETTE.bgGraphite }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={CABLE_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: CABLE_PALETTE.bgGraphite }}>
          {/* VOZ EN OFF OFICIAL (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · 1.05) */}
          {CABLE_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(CABLE_CONFIG.voiceover.src)}
              volume={CABLE_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Clic USB-C, zumbido eléctrico, caída W, whooshes)    */}
          {/* =================================================================== */}
          {/* Escena 1: dos clics limpios de conector USB-C al enchufar original y genérico */}
          <Sequence from={s1 + 338} durationInFrames={16} name="sfx-plug-orig-s1">
            <Audio src={staticFile("sfx/cable-cargador/usbc-plug-click.wav")} volume={0.36} />
          </Sequence>
          <Sequence from={s1 + 544} durationInFrames={16} name="sfx-plug-gen-s1">
            <Audio src={staticFile("sfx/cable-cargador/usbc-plug-click.wav")} volume={0.34} />
          </Sequence>

          {/* Escena 2: whoosh + zumbido eléctrico mínimo */}
          <Sequence from={s2 - 8} durationInFrames={22} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/cable-cargador/whoosh-clean.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s2 + 80} durationInFrames={220} name="sfx-hum-s2">
            <Audio src={staticFile("sfx/cable-cargador/electric-hum-subtle.wav")} volume={0.18} />
          </Sequence>

          {/* Escena 3: whoosh + tick técnico al revelar Cu / CCA */}
          <Sequence from={s3 - 8} durationInFrames={22} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/cable-cargador/whoosh-clean.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s3 + 225} volume={0.24} durationInFrames={16} />

          {/* Escena 4: whoosh + zumbido eléctrico en pérdida térmica */}
          <Sequence from={s4 - 8} durationInFrames={22} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/cable-cargador/whoosh-clean.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s4 + 45} durationInFrames={220} name="sfx-hum-s4">
            <Audio src={staticFile("sfx/cable-cargador/electric-hum-subtle.wav")} volume={0.22} />
          </Sequence>

          {/* Escena 5: whoosh + handshake digital del chip E-Marker / USB-PD */}
          <Sequence from={s5 - 8} durationInFrames={22} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/cable-cargador/whoosh-clean.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s5 + 168} durationInFrames={24} name="sfx-handshake-s5">
            <Audio src={staticFile("sfx/cable-cargador/chip-handshake.wav")} volume={0.32} />
          </Sequence>

          {/* Escena 6: whoosh + aviso corto de caída de potencia */}
          <Sequence from={s6 - 8} durationInFrames={22} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/cable-cargador/whoosh-clean.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s6 + 184} durationInFrames={30} name="sfx-power-drop-s6">
            <Audio src={staticFile("sfx/cable-cargador/power-drop-alert.wav")} volume={0.34} />
          </Sequence>

          {/* Escena 7: whoosh + tick al resaltar blindaje */}
          <Sequence from={s7 - 8} durationInFrames={22} name="sfx-whoosh-s7">
            <Audio src={staticFile("sfx/cable-cargador/whoosh-clean.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s7 + 95} volume={0.22} durationInFrames={16} />

          {/* Escena 8: whoosh + 3 ticks limpios para Calibre + Chip + Blindaje */}
          <Sequence from={s8 - 8} durationInFrames={22} name="sfx-whoosh-s8">
            <Audio src={staticFile("sfx/cable-cargador/whoosh-clean.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s8 + 18} volume={0.22} durationInFrames={16} />
          <SfxCue sound="uiTick" from={s8 + 58} volume={0.22} durationInFrames={16} />
          <SfxCue sound="uiTick" from={s8 + 98} volume={0.24} durationInFrames={16} />

          {/* =================================================================== */}
          {/* 8 ESCENAS TÉCNICAS CUTAWAY 1080×1920 (SIN OUTRO CTA)                */}
          {/* =================================================================== */}
          <Sequence
            from={CABLE_SCENES.scene1Comparativa.from}
            durationInFrames={CABLE_SCENES.scene1Comparativa.durationInFrames}
            name={CABLE_SCENES.scene1Comparativa.id}
          >
            <Scene1Comparativa />
          </Sequence>

          <Sequence
            from={CABLE_SCENES.scene2CalibreCobre.from}
            durationInFrames={CABLE_SCENES.scene2CalibreCobre.durationInFrames}
            name={CABLE_SCENES.scene2CalibreCobre.id}
          >
            <Scene2CalibreCobre />
          </Sequence>

          <Sequence
            from={CABLE_SCENES.scene3CableBaratoCCA.from}
            durationInFrames={CABLE_SCENES.scene3CableBaratoCCA.durationInFrames}
            name={CABLE_SCENES.scene3CableBaratoCCA.id}
          >
            <Scene3CableBaratoCCA />
          </Sequence>

          <Sequence
            from={CABLE_SCENES.scene4PerdidaCalor.from}
            durationInFrames={CABLE_SCENES.scene4PerdidaCalor.durationInFrames}
            name={CABLE_SCENES.scene4PerdidaCalor.id}
          >
            <Scene4PerdidaCalor />
          </Sequence>

          <Sequence
            from={CABLE_SCENES.scene5ChipNegociacion.from}
            durationInFrames={CABLE_SCENES.scene5ChipNegociacion.durationInFrames}
            name={CABLE_SCENES.scene5ChipNegociacion.id}
          >
            <Scene5ChipNegociacion />
          </Sequence>

          <Sequence
            from={CABLE_SCENES.scene6ModoSeguroLento.from}
            durationInFrames={CABLE_SCENES.scene6ModoSeguroLento.durationInFrames}
            name={CABLE_SCENES.scene6ModoSeguroLento.id}
          >
            <Scene6ModoSeguroLento />
          </Sequence>

          <Sequence
            from={CABLE_SCENES.scene7BlindajeInterno.from}
            durationInFrames={CABLE_SCENES.scene7BlindajeInterno.durationInFrames}
            name={CABLE_SCENES.scene7BlindajeInterno.id}
          >
            <Scene7BlindajeInterno />
          </Sequence>

          <Sequence
            from={CABLE_SCENES.scene8CierreFisica.from}
            durationInFrames={CABLE_SCENES.scene8CierreFisica.durationInFrames}
            name={CABLE_SCENES.scene8CierreFisica.id}
          >
            <Scene8CierreFisica />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
