import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import { TRAFICO_MAPS_CONFIG, TRAFICO_MAPS_SCENES } from "./script";
import { Scene1MapRedMystery } from "./scenes/Scene1MapRedMystery";
import { Scene2PhonesOnStreet } from "./scenes/Scene2PhonesOnStreet";
import { Scene3LocationSpeed } from "./scenes/Scene3LocationSpeed";
import { Scene4CollectiveBrake } from "./scenes/Scene4CollectiveBrake";
import { Scene5RerouteGreen } from "./scenes/Scene5RerouteGreen";

export const TraficoMapsVideo: React.FC = () => {
  const s1 = TRAFICO_MAPS_SCENES.scene1MapRedMystery.from;
  const s2 = TRAFICO_MAPS_SCENES.scene2PhonesOnStreet.from;
  const s3 = TRAFICO_MAPS_SCENES.scene3LocationSpeed.from;
  const s4 = TRAFICO_MAPS_SCENES.scene4CollectiveBrake.from;
  const s5 = TRAFICO_MAPS_SCENES.scene5RerouteGreen.from;
  const s6 = TRAFICO_MAPS_SCENES.scene6OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: activar en script.ts cuando exista public/audio/trafico-maps-voice.mp3 */}
      {TRAFICO_MAPS_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(TRAFICO_MAPS_CONFIG.voiceover.src)}
          volume={TRAFICO_MAPS_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Alerta de tráfico en el mapa + badge "Sin cámaras ❌" */}
      <SfxCue sound="scanSweep" from={s1 + 85} volume={0.22} durationInFrames={70} />
      <SfxCue sound="errorLock" from={s1 + 155} volume={0.28} durationInFrames={45} />
      <SfxCue sound="uiTick" from={s1 + 235} volume={0.24} durationInFrames={18} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Pulsos de datos desde los celulares de la calle hacia la nube */}
      <SfxCue sound="uiTick" from={s2 + 24} volume={0.22} durationInFrames={16} />
      <SfxCue sound="dataSync" from={s2 + 54} volume={0.24} durationInFrames={55} />
      <SfxCue sound="uiTick" from={s2 + 104} volume={0.2} durationInFrames={16} />
      <SfxCue sound="dataSync" from={s2 + 150} volume={0.24} durationInFrames={55} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Telemetría GPS + indicadores Posición y Velocidad */}
      <SfxCue sound="scanSweep" from={s3 + 22} volume={0.22} durationInFrames={75} />
      <SfxCue sound="uiTick" from={s3 + 42} volume={0.24} durationInFrames={18} />
      <SfxCue sound="dataSync" from={s3 + 88} volume={0.26} durationInFrames={55} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Cambio de velocidad (Fluido -> Tránsito lento) + alerta coral */}
      <SfxCue sound="uiTick" from={s4 + 16} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s4 + 82} volume={0.24} durationInFrames={16} />
      <SfxCue sound="errorLock" from={s4 + 140} volume={0.3} durationInFrames={50} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Trazado de ruta verde menta + etiqueta "-15 min ✅" */}
      <SfxCue sound="scanSweep" from={s5 + 45} volume={0.24} durationInFrames={75} />
      <SfxCue sound="dataSync" from={s5 + 130} volume={0.28} durationInFrames={55} />
      <SfxCue sound="uiTick" from={s5 + 240} volume={0.22} durationInFrames={16} />

      {/* Transición 5 -> 6 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Pop limpio en CTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s6 + 6} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s6 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (2190 frames = 36.5s @ 60fps, 6 escenas)           */}
      {/* =================================================================== */}
      <Sequence
        from={TRAFICO_MAPS_SCENES.scene1MapRedMystery.from}
        durationInFrames={TRAFICO_MAPS_SCENES.scene1MapRedMystery.durationInFrames}
        name={TRAFICO_MAPS_SCENES.scene1MapRedMystery.id}
      >
        <Scene1MapRedMystery />
      </Sequence>

      <Sequence
        from={TRAFICO_MAPS_SCENES.scene2PhonesOnStreet.from}
        durationInFrames={TRAFICO_MAPS_SCENES.scene2PhonesOnStreet.durationInFrames}
        name={TRAFICO_MAPS_SCENES.scene2PhonesOnStreet.id}
      >
        <Scene2PhonesOnStreet />
      </Sequence>

      <Sequence
        from={TRAFICO_MAPS_SCENES.scene3LocationSpeed.from}
        durationInFrames={TRAFICO_MAPS_SCENES.scene3LocationSpeed.durationInFrames}
        name={TRAFICO_MAPS_SCENES.scene3LocationSpeed.id}
      >
        <Scene3LocationSpeed />
      </Sequence>

      <Sequence
        from={TRAFICO_MAPS_SCENES.scene4CollectiveBrake.from}
        durationInFrames={TRAFICO_MAPS_SCENES.scene4CollectiveBrake.durationInFrames}
        name={TRAFICO_MAPS_SCENES.scene4CollectiveBrake.id}
      >
        <Scene4CollectiveBrake />
      </Sequence>

      <Sequence
        from={TRAFICO_MAPS_SCENES.scene5RerouteGreen.from}
        durationInFrames={TRAFICO_MAPS_SCENES.scene5RerouteGreen.durationInFrames}
        name={TRAFICO_MAPS_SCENES.scene5RerouteGreen.id}
      >
        <Scene5RerouteGreen />
      </Sequence>

      <Sequence
        from={TRAFICO_MAPS_SCENES.scene6OutroCTA.from}
        durationInFrames={TRAFICO_MAPS_SCENES.scene6OutroCTA.durationInFrames}
        name={TRAFICO_MAPS_SCENES.scene6OutroCTA.id}
      >
        <BrandOutroCTA
          durationInFrames={TRAFICO_MAPS_SCENES.scene6OutroCTA.durationInFrames}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
