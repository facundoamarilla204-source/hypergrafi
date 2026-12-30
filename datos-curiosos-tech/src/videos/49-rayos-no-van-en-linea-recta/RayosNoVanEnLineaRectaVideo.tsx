import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { CoverFrame } from "./components/CoverFrame";
import { RAYOS_PALETTE } from "./components/StormCartoonStage";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  Scene1HookTormenta,
  Scene2AireAislante,
  Scene3Trazadores,
  Scene4FactoresDesvio,
  Scene5ConexionTierra,
  Scene6FogonazoPrincipal,
  Scene7CongeladoEditorial,
} from "./scenes/StormScenes";
import {
  RAYOS_CONFIG,
  RAYOS_CTA_START_LOCAL,
  RAYOS_SCENES,
} from "./script";

export type RayosNoVanEnLineaRectaProps = {
  /** Corte opcional de portada embebida al inicio (default: 2 frames) */
  coverFrames?: number;
};

export const RayosNoVanEnLineaRectaVideo: React.FC<RayosNoVanEnLineaRectaProps> = ({
  coverFrames = RAYOS_CONFIG.defaultCoverFrames,
}) => {
  const offset = Math.max(0, Math.round(coverFrames));
  const s1 = RAYOS_SCENES.scene1HookTormenta.from;
  const s2 = RAYOS_SCENES.scene2AireAislante.from;
  const s3 = RAYOS_SCENES.scene3Trazadores.from;
  const s4 = RAYOS_SCENES.scene4FactoresDesvio.from;
  const s5 = RAYOS_SCENES.scene5ConexionTierra.from;
  const s6 = RAYOS_SCENES.scene6FogonazoPrincipal.from;
  const s7 = RAYOS_SCENES.scene7CongeladoEditorial.from;
  const s8 = RAYOS_SCENES.scene8OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: RAYOS_PALETTE.skyTop }}>
      {offset > 0 ? (
        <Sequence from={0} durationInFrames={offset} name="EmbeddedCoverFrame">
          <CoverFrame />
        </Sequence>
      ) : null}

      <Sequence
        from={offset}
        durationInFrames={RAYOS_CONFIG.totalFrames}
        name="MainTimeline"
      >
        <AbsoluteFill style={{ backgroundColor: RAYOS_PALETTE.skyTop }}>
          {/* VOZ EN OFF OFICIAL (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · 1.05) */}
          {RAYOS_CONFIG.voiceover.enabled ? (
            <Audio
              src={staticFile(RAYOS_CONFIG.voiceover.src)}
              volume={RAYOS_CONFIG.voiceover.volume}
            />
          ) : null}

          {/* =================================================================== */}
          {/* DISEÑO SONORO (Lluvia/viento suave, chispazos, arco, trueno, whoosh) */}
          {/* =================================================================== */}
          {/* Cama suave de lluvia y viento durante la tormenta (escenas 1 a 7) */}
          <Sequence from={0} durationInFrames={700} name="sfx-lluvia-1">
            <Audio src={staticFile("sfx/rayos-zigzag/lluvia-viento.wav")} volume={0.14} />
          </Sequence>
          <Sequence from={680} durationInFrames={700} name="sfx-lluvia-2">
            <Audio src={staticFile("sfx/rayos-zigzag/lluvia-viento.wav")} volume={0.12} />
          </Sequence>
          <Sequence from={1360} durationInFrames={700} name="sfx-lluvia-3">
            <Audio src={staticFile("sfx/rayos-zigzag/lluvia-viento.wav")} volume={0.13} />
          </Sequence>
          <Sequence from={2040} durationInFrames={700} name="sfx-lluvia-4">
            <Audio src={staticFile("sfx/rayos-zigzag/lluvia-viento.wav")} volume={0.14} />
          </Sequence>
          <Sequence from={2720} durationInFrames={360} name="sfx-lluvia-fade">
            <Audio src={staticFile("sfx/rayos-zigzag/lluvia-viento.wav")} volume={0.09} />
          </Sequence>

          {/* Escena 1: sello NO + rayo zigzag inicial */}
          <SfxCue sound="errorLock" from={s1 + 126} volume={0.28} durationInFrames={32} />
          <Sequence from={s1 + 216} durationInFrames={160} name="sfx-trueno-s1">
            <Audio src={staticFile("sfx/rayos-zigzag/trueno-fogonazo.wav")} volume={0.28} />
          </Sequence>

          {/* Escena 2: whoosh + chispazo rompiendo camino */}
          <Sequence from={s2 - 8} durationInFrames={26} name="sfx-whoosh-s2">
            <Audio src={staticFile("sfx/rayos-zigzag/whoosh-limpio.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s2 + 275} durationInFrames={34} name="sfx-chispa-s2">
            <Audio src={staticFile("sfx/rayos-zigzag/chispa-trazador.wav")} volume={0.22} />
          </Sequence>

          {/* Escena 3: whoosh + chispazos finos en cada paso del trazador */}
          <Sequence from={s3 - 8} durationInFrames={26} name="sfx-whoosh-s3">
            <Audio src={staticFile("sfx/rayos-zigzag/whoosh-limpio.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s3 + 112} durationInFrames={34} name="sfx-chispa-s3-1">
            <Audio src={staticFile("sfx/rayos-zigzag/chispa-trazador.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={s3 + 214} durationInFrames={34} name="sfx-chispa-s3-2">
            <Audio src={staticFile("sfx/rayos-zigzag/chispa-trazador.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s3 + 332} durationInFrames={34} name="sfx-chispa-s3-3">
            <Audio src={staticFile("sfx/rayos-zigzag/chispa-trazador.wav")} volume={0.25} />
          </Sequence>

          {/* Escena 4: whoosh + chispazos sutiles en cada desvío atmosférico */}
          <Sequence from={s4 - 8} durationInFrames={26} name="sfx-whoosh-s4">
            <Audio src={staticFile("sfx/rayos-zigzag/whoosh-limpio.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s4 + 96} durationInFrames={34} name="sfx-chispa-humedad">
            <Audio src={staticFile("sfx/rayos-zigzag/chispa-trazador.wav")} volume={0.2} />
          </Sequence>
          <Sequence from={s4 + 148} durationInFrames={34} name="sfx-chispa-temp">
            <Audio src={staticFile("sfx/rayos-zigzag/chispa-trazador.wav")} volume={0.2} />
          </Sequence>
          <Sequence from={s4 + 210} durationInFrames={34} name="sfx-chispa-polvo">
            <Audio src={staticFile("sfx/rayos-zigzag/chispa-trazador.wav")} volume={0.22} />
          </Sequence>

          {/* Escena 5: whoosh + arco ascendente y conexión */}
          <Sequence from={s5 - 8} durationInFrames={26} name="sfx-whoosh-s5">
            <Audio src={staticFile("sfx/rayos-zigzag/whoosh-limpio.wav")} volume={0.24} />
          </Sequence>
          <Sequence from={s5 + 178} durationInFrames={44} name="sfx-arco-conexion">
            <Audio src={staticFile("sfx/rayos-zigzag/arco-conexion.wav")} volume={0.3} />
          </Sequence>

          {/* Escena 6: trueno seco y grave sincronizado al fogonazo principal */}
          <Sequence from={s6 + 42} durationInFrames={170} name="sfx-trueno-fogonazo">
            <Audio src={staticFile("sfx/rayos-zigzag/trueno-fogonazo.wav")} volume={0.42} />
          </Sequence>

          {/* Escena 7: whoosh + ticks editoriales */}
          <Sequence from={s7 - 8} durationInFrames={26} name="sfx-whoosh-s7">
            <Audio src={staticFile("sfx/rayos-zigzag/whoosh-limpio.wav")} volume={0.24} />
          </Sequence>
          <SfxCue sound="uiTick" from={s7 + 32} volume={0.22} durationInFrames={18} />
          <SfxCue sound="uiTick" from={s7 + 74} volume={0.22} durationInFrames={18} />
          <SfxCue sound="uiTick" from={s7 + 155} volume={0.22} durationInFrames={18} />

          {/* Escena 8: whoosh + chime en BrandOutroCTA */}
          <Sequence from={s8 - 8} durationInFrames={26} name="sfx-whoosh-s8">
            <Audio src={staticFile("sfx/rayos-zigzag/whoosh-limpio.wav")} volume={0.22} />
          </Sequence>
          <SfxCue
            sound="unlockChime"
            from={s8 + RAYOS_CTA_START_LOCAL}
            volume={0.32}
            durationInFrames={60}
          />

          {/* =================================================================== */}
          {/* 8 ESCENAS ANIMADAS FULL-BLEED 1080×1920                             */}
          {/* =================================================================== */}
          <Sequence
            from={RAYOS_SCENES.scene1HookTormenta.from}
            durationInFrames={RAYOS_SCENES.scene1HookTormenta.durationInFrames}
            name={RAYOS_SCENES.scene1HookTormenta.id}
          >
            <Scene1HookTormenta />
          </Sequence>

          <Sequence
            from={RAYOS_SCENES.scene2AireAislante.from}
            durationInFrames={RAYOS_SCENES.scene2AireAislante.durationInFrames}
            name={RAYOS_SCENES.scene2AireAislante.id}
          >
            <Scene2AireAislante />
          </Sequence>

          <Sequence
            from={RAYOS_SCENES.scene3Trazadores.from}
            durationInFrames={RAYOS_SCENES.scene3Trazadores.durationInFrames}
            name={RAYOS_SCENES.scene3Trazadores.id}
          >
            <Scene3Trazadores />
          </Sequence>

          <Sequence
            from={RAYOS_SCENES.scene4FactoresDesvio.from}
            durationInFrames={RAYOS_SCENES.scene4FactoresDesvio.durationInFrames}
            name={RAYOS_SCENES.scene4FactoresDesvio.id}
          >
            <Scene4FactoresDesvio />
          </Sequence>

          <Sequence
            from={RAYOS_SCENES.scene5ConexionTierra.from}
            durationInFrames={RAYOS_SCENES.scene5ConexionTierra.durationInFrames}
            name={RAYOS_SCENES.scene5ConexionTierra.id}
          >
            <Scene5ConexionTierra />
          </Sequence>

          <Sequence
            from={RAYOS_SCENES.scene6FogonazoPrincipal.from}
            durationInFrames={RAYOS_SCENES.scene6FogonazoPrincipal.durationInFrames}
            name={RAYOS_SCENES.scene6FogonazoPrincipal.id}
          >
            <Scene6FogonazoPrincipal />
          </Sequence>

          <Sequence
            from={RAYOS_SCENES.scene7CongeladoEditorial.from}
            durationInFrames={RAYOS_SCENES.scene7CongeladoEditorial.durationInFrames}
            name={RAYOS_SCENES.scene7CongeladoEditorial.id}
          >
            <Scene7CongeladoEditorial />
          </Sequence>

          <Sequence
            from={RAYOS_SCENES.scene8OutroCTA.from}
            durationInFrames={RAYOS_SCENES.scene8OutroCTA.durationInFrames}
            name={RAYOS_SCENES.scene8OutroCTA.id}
          >
            <Scene8OutroCTA />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
