import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import { WD40_PALETTE } from "./components/TechnicalStage";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  Scene1HookTornillo,
  Scene2OxidoPegamento,
  Scene3Capilaridad,
  Scene4SolventesRosca,
  Scene5DesplazaAgua,
  Scene6PacienciaMinutos,
  Scene7AflojoLubricante,
} from "./scenes/WD40Scenes";
import {
  WD40_CONFIG,
  WD40_CTA_START_LOCAL,
  WD40_SCENES,
} from "./script";

export type ComoFuncionaWD40TornilloProps = {
  /** Corte opcional de portada embebida al inicio (default: 2 frames) */
  coverFrames?: number;
};

export const ComoFuncionaWD40TornilloVideo: React.FC<ComoFuncionaWD40TornilloProps> = ({
  coverFrames = WD40_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s1 = WD40_SCENES.scene1HookTornillo.from;
  const s2 = WD40_SCENES.scene2OxidoPegamento.from;
  const s3 = WD40_SCENES.scene3Capilaridad.from;
  const s4 = WD40_SCENES.scene4SolventesRosca.from;
  const s5 = WD40_SCENES.scene5DesplazaAgua.from;
  const s6 = WD40_SCENES.scene6PacienciaMinutos.from;
  const s7 = WD40_SCENES.scene7AflojoLubricante.from;
  const s8 = WD40_SCENES.scene8OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: WD40_PALETTE.bgGraphite }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={WD40_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: WD40_PALETTE.bgGraphite }}>
          {/* VOZ EN OFF OFICIAL (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · 1.05) */}
          {WD40_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(WD40_CONFIG.voiceover.src)}
              volume={WD40_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Aerosol, burbujeo metálico, cronómetro, llave, whoosh) */}
          {/* =================================================================== */}
          {/* Escena 1: tornillo trabado + chorro de WD-40 (326f) + giro suave (558f) */}
          <SfxCue sound="errorLock" from={s1 + 92} volume={0.2} durationInFrames={28} />
          <Sequence from={s1 + 324} durationInFrames={56} name="sfx-spray-s1">
            <Audio src={staticFile("sfx/wd40-tornillo/spray-aerosol.wav")} volume={0.34} />
          </Sequence>
          <Sequence from={s1 + 556} durationInFrames={60} name="sfx-wrench-s1">
            <Audio src={staticFile("sfx/wd40-tornillo/wrench-turn.wav")} volume={0.26} />
          </Sequence>

          {/* Escena 2: whoosh + ticks sutiles al revelar óxido */}
          <Sequence from={s2 - 8} durationInFrames={22} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/wd40-tornillo/whoosh-soft.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s2 + 244} volume={0.2} durationInFrames={16} />
          <SfxCue sound="uiTick" from={s2 + 422} volume={0.22} durationInFrames={16} />

          {/* Escena 3: whoosh + burbujeo/filtrado metálico muy sutil por capilaridad */}
          <Sequence from={s3 - 8} durationInFrames={22} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/wd40-tornillo/whoosh-soft.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s3 + 310} durationInFrames={110} name="sfx-fizz-s3">
            <Audio src={staticFile("sfx/wd40-tornillo/capillary-fizz.wav")} volume={0.26} />
          </Sequence>

          {/* Escena 4: whoosh + spray corto ("Apenas lo rociás") + filtrado hilo por hilo */}
          <Sequence from={s4 - 8} durationInFrames={22} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/wd40-tornillo/whoosh-soft.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s4 + 42} durationInFrames={52} name="sfx-spray-s4">
            <Audio src={staticFile("sfx/wd40-tornillo/spray-aerosol.wav")} volume={0.28} />
          </Sequence>
          <Sequence from={s4 + 162} durationInFrames={112} name="sfx-fizz-s4-1">
            <Audio src={staticFile("sfx/wd40-tornillo/capillary-fizz.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s4 + 340} durationInFrames={112} name="sfx-fizz-s4-2">
            <Audio src={staticFile("sfx/wd40-tornillo/capillary-fizz.wav")} volume={0.24} />
          </Sequence>

          {/* Escena 5: whoosh + burbujeo suave al desplazar agua */}
          <Sequence from={s5 - 8} durationInFrames={22} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/wd40-tornillo/whoosh-soft.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s5 + 78} durationInFrames={110} name="sfx-fizz-s5">
            <Audio src={staticFile("sfx/wd40-tornillo/capillary-fizz.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s5 + 380} volume={0.22} durationInFrames={16} />

          {/* Escena 6: whoosh + clics limpios de cronómetro */}
          <Sequence from={s6 - 8} durationInFrames={22} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/wd40-tornillo/whoosh-soft.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s6 + 125} durationInFrames={16} name="sfx-timer-1">
            <Audio src={staticFile("sfx/wd40-tornillo/timer-click.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s6 + 215} durationInFrames={16} name="sfx-timer-2">
            <Audio src={staticFile("sfx/wd40-tornillo/timer-click.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s6 + 305} durationInFrames={16} name="sfx-timer-3">
            <Audio src={staticFile("sfx/wd40-tornillo/timer-click.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s6 + 395} durationInFrames={16} name="sfx-timer-4">
            <Audio src={staticFile("sfx/wd40-tornillo/timer-click.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s6 + 485} durationInFrames={16} name="sfx-timer-5">
            <Audio src={staticFile("sfx/wd40-tornillo/timer-click.wav")} volume={0.28} />
          </Sequence>

          {/* Escena 7: whoosh + giro limpio de llave metálica + tick en nota editorial */}
          <Sequence from={s7 - 8} durationInFrames={22} name="sfx-whoosh-s7">
            <Audio src={staticFile("sfx/wd40-tornillo/whoosh-soft.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s7 + 52} durationInFrames={62} name="sfx-wrench-s7">
            <Audio src={staticFile("sfx/wd40-tornillo/wrench-turn.wav")} volume={0.34} />
          </Sequence>
          <SfxCue sound="uiTick" from={s7 + 188} volume={0.22} durationInFrames={16} />

          {/* Escena 8: whoosh + chime en BrandOutroCTA */}
          <Sequence from={s8 - 8} durationInFrames={22} name="sfx-whoosh-s8">
            <Audio src={staticFile("sfx/wd40-tornillo/whoosh-soft.wav")} volume={0.2} />
          </Sequence>
          <SfxCue
            sound="unlockChime"
            from={s8 + WD40_CTA_START_LOCAL}
            volume={0.3}
            durationInFrames={60}
          />

          {/* =================================================================== */}
          {/* 8 ESCENAS ANIMADAS FULL-BLEED 1080×1920                             */}
          {/* =================================================================== */}
          <Sequence
            from={WD40_SCENES.scene1HookTornillo.from}
            durationInFrames={WD40_SCENES.scene1HookTornillo.durationInFrames}
            name={WD40_SCENES.scene1HookTornillo.id}
          >
            <Scene1HookTornillo />
          </Sequence>

          <Sequence
            from={WD40_SCENES.scene2OxidoPegamento.from}
            durationInFrames={WD40_SCENES.scene2OxidoPegamento.durationInFrames}
            name={WD40_SCENES.scene2OxidoPegamento.id}
          >
            <Scene2OxidoPegamento />
          </Sequence>

          <Sequence
            from={WD40_SCENES.scene3Capilaridad.from}
            durationInFrames={WD40_SCENES.scene3Capilaridad.durationInFrames}
            name={WD40_SCENES.scene3Capilaridad.id}
          >
            <Scene3Capilaridad />
          </Sequence>

          <Sequence
            from={WD40_SCENES.scene4SolventesRosca.from}
            durationInFrames={WD40_SCENES.scene4SolventesRosca.durationInFrames}
            name={WD40_SCENES.scene4SolventesRosca.id}
          >
            <Scene4SolventesRosca />
          </Sequence>

          <Sequence
            from={WD40_SCENES.scene5DesplazaAgua.from}
            durationInFrames={WD40_SCENES.scene5DesplazaAgua.durationInFrames}
            name={WD40_SCENES.scene5DesplazaAgua.id}
          >
            <Scene5DesplazaAgua />
          </Sequence>

          <Sequence
            from={WD40_SCENES.scene6PacienciaMinutos.from}
            durationInFrames={WD40_SCENES.scene6PacienciaMinutos.durationInFrames}
            name={WD40_SCENES.scene6PacienciaMinutos.id}
          >
            <Scene6PacienciaMinutos />
          </Sequence>

          <Sequence
            from={WD40_SCENES.scene7AflojoLubricante.from}
            durationInFrames={WD40_SCENES.scene7AflojoLubricante.durationInFrames}
            name={WD40_SCENES.scene7AflojoLubricante.id}
          >
            <Scene7AflojoLubricante />
          </Sequence>

          <Sequence
            from={WD40_SCENES.scene8OutroCTA.from}
            durationInFrames={WD40_SCENES.scene8OutroCTA.durationInFrames}
            name={WD40_SCENES.scene8OutroCTA.id}
          >
            <Scene8OutroCTA />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
