import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import { PAPEL_PALETTE } from "./components/PapelStage";
import {
  Scene1HookHojaA4,
  Scene2ExponencialX2,
  Scene3Contador128,
  Scene4CurvaturaBorde,
  Scene5FuerzaAlLimite,
  Scene6LimiteFisico,
  Scene7RolloGigante,
  Scene8CierreGeometria,
} from "./scenes/PapelScenes";
import { PAPEL_CONFIG, PAPEL_SCENES } from "./script";

export type NoPodesDoblarPapel7VecesProps = {
  /** Corte opcional de portada embebida al inicio (default: 2 frames) */
  coverFrames?: number;
};

export const NoPodesDoblarPapel7VecesVideo: React.FC<
  NoPodesDoblarPapel7VecesProps
> = ({ coverFrames = PAPEL_CONFIG.defaultCoverFrames }) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s1 = PAPEL_SCENES.scene1HookHojaA4.from;
  const s2 = PAPEL_SCENES.scene2ExponencialX2.from;
  const s3 = PAPEL_SCENES.scene3Contador128.from;
  const s4 = PAPEL_SCENES.scene4CurvaturaBorde.from;
  const s5 = PAPEL_SCENES.scene5FuerzaAlLimite.from;
  const s6 = PAPEL_SCENES.scene6LimiteFisico.from;
  const s7 = PAPEL_SCENES.scene7RolloGigante.from;
  const s8 = PAPEL_SCENES.scene8CierreGeometria.from;

  return (
    <AbsoluteFill style={{ backgroundColor: PAPEL_PALETTE.bgNight }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={PAPEL_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: PAPEL_PALETTE.bgNight }}>
          {/* VOZ EN OFF OFICIAL (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · 1.05) */}
          {PAPEL_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(PAPEL_CONFIG.voiceover.src)}
              volume={PAPEL_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Papel, pops x2, esfuerzo, clic seco, whooshes)       */}
          {/* =================================================================== */}
          {/* Escena 1: crujidos al doblar + esfuerzo + clic seco al trabarse ("¡NO DA MÁS!") */}
          <Sequence from={s1 + 124} durationInFrames={28} name="sfx-fold-s1-1">
            <Audio src={staticFile("sfx/doblar-papel/paper-fold-crisp.wav")} volume={0.36} />
          </Sequence>
          <Sequence from={s1 + 272} durationInFrames={28} name="sfx-fold-s1-2">
            <Audio src={staticFile("sfx/doblar-papel/paper-fold-crisp.wav")} volume={0.34} />
          </Sequence>
          <Sequence from={s1 + 445} durationInFrames={45} name="sfx-strain-s1">
            <Audio src={staticFile("sfx/doblar-papel/strain-grunt.wav")} volume={0.28} />
          </Sequence>
          <Sequence from={s1 + 468} durationInFrames={18} name="sfx-lock-s1">
            <Audio src={staticFile("sfx/doblar-papel/lock-click.wav")} volume={0.38} />
          </Sequence>

          {/* Escena 2: whoosh + clic al tachar +1 + pop al iluminar x2 */}
          <Sequence from={s2 - 8} durationInFrames={22} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/doblar-papel/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s2 + 225} durationInFrames={18} name="sfx-lock-s2">
            <Audio src={staticFile("sfx/doblar-papel/lock-click.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s2 + 308} durationInFrames={18} name="sfx-pop-s2">
            <Audio src={staticFile("sfx/doblar-papel/pop-high.wav")} volume={0.34} />
          </Sequence>

          {/* Escena 3: whoosh + pops ascendentes en 1→2→4→8→16→32→64→128 */}
          <Sequence from={s3 - 8} durationInFrames={22} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/doblar-papel/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s3 + 48} durationInFrames={16} name="sfx-pop-2">
            <Audio src={staticFile("sfx/doblar-papel/pop-low.wav")} volume={0.26} />
          </Sequence>
          <Sequence from={s3 + 79} durationInFrames={16} name="sfx-pop-4">
            <Audio src={staticFile("sfx/doblar-papel/pop-low.wav")} volume={0.28} />
          </Sequence>
          <Sequence from={s3 + 125} durationInFrames={16} name="sfx-pop-8">
            <Audio src={staticFile("sfx/doblar-papel/pop-mid.wav")} volume={0.28} />
          </Sequence>
          <Sequence from={s3 + 163} durationInFrames={16} name="sfx-pop-16">
            <Audio src={staticFile("sfx/doblar-papel/pop-mid.wav")} volume={0.3} />
          </Sequence>
          <Sequence from={s3 + 214} durationInFrames={16} name="sfx-pop-32">
            <Audio src={staticFile("sfx/doblar-papel/pop-high.wav")} volume={0.32} />
          </Sequence>
          <Sequence from={s3 + 294} durationInFrames={16} name="sfx-pop-64">
            <Audio src={staticFile("sfx/doblar-papel/pop-high.wav")} volume={0.34} />
          </Sequence>
          <Sequence from={s3 + 370} durationInFrames={18} name="sfx-pop-128">
            <Audio src={staticFile("sfx/doblar-papel/pop-max.wav")} volume={0.38} />
          </Sequence>

          {/* Escena 4: whoosh + crujido de papel en tensión */}
          <Sequence from={s4 - 8} durationInFrames={22} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/doblar-papel/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s4 + 130} durationInFrames={28} name="sfx-fold-s4">
            <Audio src={staticFile("sfx/doblar-papel/paper-fold-crisp.wav")} volume={0.28} />
          </Sequence>

          {/* Escena 5: whoosh + esfuerzo máximo + clic seco al 100% */}
          <Sequence from={s5 - 8} durationInFrames={22} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/doblar-papel/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s5 + 145} durationInFrames={45} name="sfx-strain-s5">
            <Audio src={staticFile("sfx/doblar-papel/strain-grunt.wav")} volume={0.32} />
          </Sequence>
          <Sequence from={s5 + 196} durationInFrames={18} name="sfx-lock-s5">
            <Audio src={staticFile("sfx/doblar-papel/lock-click.wav")} volume={0.36} />
          </Sequence>

          {/* Escena 6: whoosh + ticks al revelar "Límite físico, no ley" */}
          <Sequence from={s6 - 8} durationInFrames={22} name="sfx-whoosh-s6">
            <Audio src={staticFile("sfx/doblar-papel/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s6 + 178} volume={0.22} durationInFrames={16} />
          <SfxCue sound="uiTick" from={s6 + 315} volume={0.26} durationInFrames={16} />

          {/* Escena 7: whoosh + crujido + pop al superar el récord */}
          <Sequence from={s7 - 8} durationInFrames={22} name="sfx-whoosh-s7">
            <Audio src={staticFile("sfx/doblar-papel/whoosh-clean.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s7 + 165} durationInFrames={28} name="sfx-fold-s7">
            <Audio src={staticFile("sfx/doblar-papel/paper-fold-crisp.wav")} volume={0.3} />
          </Sequence>
          <Sequence from={s7 + 320} durationInFrames={18} name="sfx-pop-s7">
            <Audio src={staticFile("sfx/doblar-papel/pop-max.wav")} volume={0.34} />
          </Sequence>

          {/* Escena 8: whoosh + clic seco sobre bloque de papel */}
          <Sequence from={s8 - 8} durationInFrames={22} name="sfx-whoosh-s8">
            <Audio src={staticFile("sfx/doblar-papel/whoosh-clean.wav")} volume={0.22} />
          </Sequence>
          <SfxCue sound="uiTick" from={s8 + 268} volume={0.26} durationInFrames={16} />

          {/* =================================================================== */}
          {/* 8 ESCENAS ANIMADAS FULL-BLEED 1080×1920 (SIN OUTRO CTA)             */}
          {/* =================================================================== */}
          <Sequence
            from={PAPEL_SCENES.scene1HookHojaA4.from}
            durationInFrames={PAPEL_SCENES.scene1HookHojaA4.durationInFrames}
            name={PAPEL_SCENES.scene1HookHojaA4.id}
          >
            <Scene1HookHojaA4 />
          </Sequence>

          <Sequence
            from={PAPEL_SCENES.scene2ExponencialX2.from}
            durationInFrames={PAPEL_SCENES.scene2ExponencialX2.durationInFrames}
            name={PAPEL_SCENES.scene2ExponencialX2.id}
          >
            <Scene2ExponencialX2 />
          </Sequence>

          <Sequence
            from={PAPEL_SCENES.scene3Contador128.from}
            durationInFrames={PAPEL_SCENES.scene3Contador128.durationInFrames}
            name={PAPEL_SCENES.scene3Contador128.id}
          >
            <Scene3Contador128 />
          </Sequence>

          <Sequence
            from={PAPEL_SCENES.scene4CurvaturaBorde.from}
            durationInFrames={PAPEL_SCENES.scene4CurvaturaBorde.durationInFrames}
            name={PAPEL_SCENES.scene4CurvaturaBorde.id}
          >
            <Scene4CurvaturaBorde />
          </Sequence>

          <Sequence
            from={PAPEL_SCENES.scene5FuerzaAlLimite.from}
            durationInFrames={PAPEL_SCENES.scene5FuerzaAlLimite.durationInFrames}
            name={PAPEL_SCENES.scene5FuerzaAlLimite.id}
          >
            <Scene5FuerzaAlLimite />
          </Sequence>

          <Sequence
            from={PAPEL_SCENES.scene6LimiteFisico.from}
            durationInFrames={PAPEL_SCENES.scene6LimiteFisico.durationInFrames}
            name={PAPEL_SCENES.scene6LimiteFisico.id}
          >
            <Scene6LimiteFisico />
          </Sequence>

          <Sequence
            from={PAPEL_SCENES.scene7RolloGigante.from}
            durationInFrames={PAPEL_SCENES.scene7RolloGigante.durationInFrames}
            name={PAPEL_SCENES.scene7RolloGigante.id}
          >
            <Scene7RolloGigante />
          </Sequence>

          <Sequence
            from={PAPEL_SCENES.scene8CierreGeometria.from}
            durationInFrames={PAPEL_SCENES.scene8CierreGeometria.durationInFrames}
            name={PAPEL_SCENES.scene8CierreGeometria.id}
          >
            <Scene8CierreGeometria />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
