import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import {
  CAMARA_TERMICA_CONFIG,
  CAMARA_TERMICA_SCENES,
} from "./script";
import { Scene1DarkHeatMystery } from "./scenes/Scene1DarkHeatMystery";
import { Scene2InfraredEmission } from "./scenes/Scene2InfraredEmission";
import { Scene3BeyondVisibleLight } from "./scenes/Scene3BeyondVisibleLight";
import { Scene4MicroSensorsGrid } from "./scenes/Scene4MicroSensorsGrid";
import { Scene5ColorHeatmap } from "./scenes/Scene5ColorHeatmap";

export const CamaraTermicaVideo: React.FC = () => {
  const s1 = CAMARA_TERMICA_SCENES.scene1DarkHeatMystery.from;
  const s2 = CAMARA_TERMICA_SCENES.scene2InfraredEmission.from;
  const s3 = CAMARA_TERMICA_SCENES.scene3BeyondVisibleLight.from;
  const s4 = CAMARA_TERMICA_SCENES.scene4MicroSensorsGrid.from;
  const s5 = CAMARA_TERMICA_SCENES.scene5ColorHeatmap.from;
  const s6 = CAMARA_TERMICA_SCENES.scene6OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: activar en script.ts cuando exista public/audio/camara-termica-voice.mp3 */}
      {CAMARA_TERMICA_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(CAMARA_TERMICA_CONFIG.voiceover.src)}
          volume={CAMARA_TERMICA_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Escaneo del visor térmico + pop de etiqueta "36.5 °C 🔥" */}
      <SfxCue sound="scanSweep" from={s1 + 60} volume={0.26} durationInFrames={65} />
      <SfxCue sound="uiTick" from={s1 + 180} volume={0.28} durationInFrames={18} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Aparición de tarjetas y ondas de temperatura (-5°C, 36.5°C, 75°C) */}
      <SfxCue sound="uiTick" from={s2 + 24} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s2 + 110} volume={0.24} durationInFrames={16} />
      <SfxCue sound="irHum" from={s2 + 195} volume={0.24} durationInFrames={60} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Cámara común + barrido del escáner térmico en el espectro */}
      <SfxCue sound="uiTick" from={s3 + 35} volume={0.22} durationInFrames={16} />
      <SfxCue sound="scanSweep" from={s3 + 120} volume={0.28} durationInFrames={80} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Lectura progresiva de la cuadrícula de micro sensores */}
      <SfxCue sound="uiTick" from={s4 + 34} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s4 + 105} volume={0.22} durationInFrames={16} />
      <SfxCue sound="dataSync" from={s4 + 175} volume={0.28} durationInFrames={60} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Transformación a mapa de colores y leyenda */}
      <SfxCue sound="dataSync" from={s5 + 35} volume={0.26} durationInFrames={60} />
      <SfxCue sound="unlockChime" from={s5 + 145} volume={0.32} durationInFrames={60} />

      {/* Transición 5 -> 6 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Pop limpio en CTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s6 + 6} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s6 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (2574 frames = 42.90s @ 60fps, 6 escenas)          */}
      {/* =================================================================== */}
      <Sequence
        from={CAMARA_TERMICA_SCENES.scene1DarkHeatMystery.from}
        durationInFrames={
          CAMARA_TERMICA_SCENES.scene1DarkHeatMystery.durationInFrames
        }
        name={CAMARA_TERMICA_SCENES.scene1DarkHeatMystery.id}
      >
        <Scene1DarkHeatMystery />
      </Sequence>

      <Sequence
        from={CAMARA_TERMICA_SCENES.scene2InfraredEmission.from}
        durationInFrames={
          CAMARA_TERMICA_SCENES.scene2InfraredEmission.durationInFrames
        }
        name={CAMARA_TERMICA_SCENES.scene2InfraredEmission.id}
      >
        <Scene2InfraredEmission />
      </Sequence>

      <Sequence
        from={CAMARA_TERMICA_SCENES.scene3BeyondVisibleLight.from}
        durationInFrames={
          CAMARA_TERMICA_SCENES.scene3BeyondVisibleLight.durationInFrames
        }
        name={CAMARA_TERMICA_SCENES.scene3BeyondVisibleLight.id}
      >
        <Scene3BeyondVisibleLight />
      </Sequence>

      <Sequence
        from={CAMARA_TERMICA_SCENES.scene4MicroSensorsGrid.from}
        durationInFrames={
          CAMARA_TERMICA_SCENES.scene4MicroSensorsGrid.durationInFrames
        }
        name={CAMARA_TERMICA_SCENES.scene4MicroSensorsGrid.id}
      >
        <Scene4MicroSensorsGrid />
      </Sequence>

      <Sequence
        from={CAMARA_TERMICA_SCENES.scene5ColorHeatmap.from}
        durationInFrames={
          CAMARA_TERMICA_SCENES.scene5ColorHeatmap.durationInFrames
        }
        name={CAMARA_TERMICA_SCENES.scene5ColorHeatmap.id}
      >
        <Scene5ColorHeatmap />
      </Sequence>

      <Sequence
        from={CAMARA_TERMICA_SCENES.scene6OutroCTA.from}
        durationInFrames={CAMARA_TERMICA_SCENES.scene6OutroCTA.durationInFrames}
        name={CAMARA_TERMICA_SCENES.scene6OutroCTA.id}
      >
        <BrandOutroCTA
          durationInFrames={
            CAMARA_TERMICA_SCENES.scene6OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
