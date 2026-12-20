import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { AVIONES_PALETTE } from "./components/FullBleedStage";
import { Scene1CabinScreenHook } from "./scenes/Scene1CabinScreenHook";
import { Scene2FlatMapCurve } from "./scenes/Scene2FlatMapCurve";
import { Scene3MapDeception } from "./scenes/Scene3MapDeception";
import { Scene4MercatorMorph } from "./scenes/Scene4MercatorMorph";
import { Scene5GlobeStringTest } from "./scenes/Scene5GlobeStringTest";
import { Scene6OrthodromicSavings } from "./scenes/Scene6OrthodromicSavings";
import { Scene7FullBleedOutro } from "./scenes/Scene7FullBleedOutro";
import { AVIONES_CURVA_CONFIG, AVIONES_CURVA_SCENES } from "./script";

export const AvionesCurvaMapaVideo: React.FC = () => {
  const s1 = AVIONES_CURVA_SCENES.scene1CabinScreenHook.from;
  const s2 = AVIONES_CURVA_SCENES.scene2FlatMapCurve.from;
  const s3 = AVIONES_CURVA_SCENES.scene3MapDeception.from;
  const s4 = AVIONES_CURVA_SCENES.scene4MercatorMorph.from;
  const s5 = AVIONES_CURVA_SCENES.scene5GlobeStringTest.from;
  const s6 = AVIONES_CURVA_SCENES.scene6OrthodromicSavings.from;
  const s7 = AVIONES_CURVA_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: AVIONES_PALETTE.bgDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {AVIONES_CURVA_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(AVIONES_CURVA_CONFIG.voiceover.src)}
          volume={AVIONES_CURVA_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME AL AUDIO REAL            */}
      {/* =================================================================== */}
      {/* Escena 1: Ambiente suave de turbina en cabina + zoom a la pantalla */}
      <Sequence from={s1 + 20} durationInFrames={132} name="sfx-cabin-turbine-s1">
        <Audio src={staticFile("sfx/aviones-curva/cabin-turbine.wav")} volume={0.34} />
      </Sequence>
      <SfxCue sound="uiTick" from={s1 + 210} volume={0.22} durationInFrames={16} />

      {/* Cambio de cámara 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: Swoosh rápido de trazado de ruta */}
      <Sequence from={s2 + 135} durationInFrames={44} name="sfx-route-swoosh-s2">
        <Audio src={staticFile("sfx/aviones-curva/route-swoosh.wav")} volume={0.46} />
      </Sequence>

      {/* Cambio de cámara 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s3 + 105} volume={0.24} durationInFrames={16} />

      {/* Cambio de cámara 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Efecto de transformación 3D (esfera -> rectángulo Mercator) */}
      <Sequence from={s4 + 295} durationInFrames={60} name="sfx-globe-morph-s4">
        <Audio src={staticFile("sfx/aviones-curva/globe-morph.wav")} volume={0.48} />
      </Sequence>
      <SfxCue sound="uiTick" from={s4 + 455} volume={0.22} durationInFrames={16} />

      {/* Cambio de cámara 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Swoosh de trazado del hilo tenso sobre el globo */}
      <Sequence from={s5 + 140} durationInFrames={44} name="sfx-route-swoosh-s5">
        <Audio src={staticFile("sfx/aviones-curva/route-swoosh.wav")} volume={0.48} />
      </Sequence>

      {/* Cambio de cámara 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />
      <SfxCue sound="uiTick" from={s6 + 75} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s6 + 365} volume={0.24} durationInFrames={16} />

      {/* Cambio de cámara 6 -> 7 */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={28} />

      {/* Escena 7: Pop final en BrandOutroCTA + chime en "Seguime para más datos" (local 122f) */}
      <SfxCue sound="uiTick" from={s7 + 124} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 150} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (3120 frames = 52.0s @ 60fps, 7 escenas)         */}
      {/* =================================================================== */}
      <Sequence
        from={AVIONES_CURVA_SCENES.scene1CabinScreenHook.from}
        durationInFrames={AVIONES_CURVA_SCENES.scene1CabinScreenHook.durationInFrames}
        name={AVIONES_CURVA_SCENES.scene1CabinScreenHook.id}
      >
        <Scene1CabinScreenHook />
      </Sequence>

      <Sequence
        from={AVIONES_CURVA_SCENES.scene2FlatMapCurve.from}
        durationInFrames={AVIONES_CURVA_SCENES.scene2FlatMapCurve.durationInFrames}
        name={AVIONES_CURVA_SCENES.scene2FlatMapCurve.id}
      >
        <Scene2FlatMapCurve />
      </Sequence>

      <Sequence
        from={AVIONES_CURVA_SCENES.scene3MapDeception.from}
        durationInFrames={AVIONES_CURVA_SCENES.scene3MapDeception.durationInFrames}
        name={AVIONES_CURVA_SCENES.scene3MapDeception.id}
      >
        <Scene3MapDeception />
      </Sequence>

      <Sequence
        from={AVIONES_CURVA_SCENES.scene4MercatorMorph.from}
        durationInFrames={AVIONES_CURVA_SCENES.scene4MercatorMorph.durationInFrames}
        name={AVIONES_CURVA_SCENES.scene4MercatorMorph.id}
      >
        <Scene4MercatorMorph />
      </Sequence>

      <Sequence
        from={AVIONES_CURVA_SCENES.scene5GlobeStringTest.from}
        durationInFrames={AVIONES_CURVA_SCENES.scene5GlobeStringTest.durationInFrames}
        name={AVIONES_CURVA_SCENES.scene5GlobeStringTest.id}
      >
        <Scene5GlobeStringTest />
      </Sequence>

      <Sequence
        from={AVIONES_CURVA_SCENES.scene6OrthodromicSavings.from}
        durationInFrames={AVIONES_CURVA_SCENES.scene6OrthodromicSavings.durationInFrames}
        name={AVIONES_CURVA_SCENES.scene6OrthodromicSavings.id}
      >
        <Scene6OrthodromicSavings />
      </Sequence>

      <Sequence
        from={AVIONES_CURVA_SCENES.scene7OutroCTA.from}
        durationInFrames={AVIONES_CURVA_SCENES.scene7OutroCTA.durationInFrames}
        name={AVIONES_CURVA_SCENES.scene7OutroCTA.id}
      >
        <Scene7FullBleedOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
