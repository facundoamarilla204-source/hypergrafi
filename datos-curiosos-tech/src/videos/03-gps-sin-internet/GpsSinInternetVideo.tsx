import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import { GPS_CONFIG, GPS_SCENES } from "./script";
import { Scene1NoSignal } from "./scenes/Scene1NoSignal";
import { Scene2OnlyListens } from "./scenes/Scene2OnlyListens";
import { Scene3Satellites } from "./scenes/Scene3Satellites";
import { Scene4TimeDistance } from "./scenes/Scene4TimeDistance";
import { Scene5Triangulation } from "./scenes/Scene5Triangulation";

export const GpsSinInternetVideo: React.FC = () => {
  const s1 = GPS_SCENES.scene1NoSignal.from;
  const s2 = GPS_SCENES.scene2OnlyListens.from;
  const s3 = GPS_SCENES.scene3Satellites.from;
  const s4 = GPS_SCENES.scene4TimeDistance.from;
  const s5 = GPS_SCENES.scene5Triangulation.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: activar en script.ts cuando exista public/audio/gps-sin-internet-voice.mp3 */}
      {GPS_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(GPS_CONFIG.voiceover.src)}
          volume={GPS_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Aparición del pin azul + píldoras tachadas sin datos / sin Wi-Fi */}
      <SfxCue sound="uiTick" from={s1 + 44} volume={0.28} durationInFrames={20} />
      <SfxCue sound="errorLock" from={s1 + 78} volume={0.24} durationInFrames={30} />
      <SfxCue sound="errorLock" from={s1 + 102} volume={0.24} durationInFrames={30} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Auriculares, flecha tachada y ondas recibidas */}
      <SfxCue sound="uiTick" from={s2 + 24} volume={0.22} durationInFrames={18} />
      <SfxCue sound="errorLock" from={s2 + 74} volume={0.26} durationInFrames={30} />
      <SfxCue sound="dataSync" from={s2 + 114} volume={0.24} durationInFrames={55} />
      <SfxCue sound="uiTick" from={s2 + 134} volume={0.26} durationInFrames={18} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: 3 satélites en órbita + ondas con relojes atómicos */}
      <SfxCue sound="uiTick" from={s3 + 20} volume={0.22} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s3 + 44} volume={0.22} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s3 + 68} volume={0.22} durationInFrames={18} />
      <SfxCue sound="irHum" from={s3 + 74} volume={0.22} durationInFrames={85} />
      <SfxCue sound="scanSweep" from={s3 + 102} volume={0.2} durationInFrames={65} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Pulso luminoso viajando + fórmula Tiempo = Distancia */}
      <SfxCue sound="scanSweep" from={s4 + 30} volume={0.26} durationInFrames={80} />
      <SfxCue sound="uiTick" from={s4 + 68} volume={0.22} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s4 + 96} volume={0.22} durationInFrames={18} />
      <SfxCue sound="dataSync" from={s4 + 128} volume={0.3} durationInFrames={55} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Dibujo de los 3 círculos + pop final de ubicación exacta */}
      <SfxCue sound="uiTick" from={s5 + 20} volume={0.24} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s5 + 52} volume={0.24} durationInFrames={18} />
      <SfxCue sound="uiTick" from={s5 + 84} volume={0.24} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s5 + 128} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (1620 frames = 27s @ 60fps)                        */}
      {/* =================================================================== */}
      <Sequence
        from={GPS_SCENES.scene1NoSignal.from}
        durationInFrames={GPS_SCENES.scene1NoSignal.durationInFrames}
        name={GPS_SCENES.scene1NoSignal.id}
      >
        <Scene1NoSignal />
      </Sequence>

      <Sequence
        from={GPS_SCENES.scene2OnlyListens.from}
        durationInFrames={GPS_SCENES.scene2OnlyListens.durationInFrames}
        name={GPS_SCENES.scene2OnlyListens.id}
      >
        <Scene2OnlyListens />
      </Sequence>

      <Sequence
        from={GPS_SCENES.scene3Satellites.from}
        durationInFrames={GPS_SCENES.scene3Satellites.durationInFrames}
        name={GPS_SCENES.scene3Satellites.id}
      >
        <Scene3Satellites />
      </Sequence>

      <Sequence
        from={GPS_SCENES.scene4TimeDistance.from}
        durationInFrames={GPS_SCENES.scene4TimeDistance.durationInFrames}
        name={GPS_SCENES.scene4TimeDistance.id}
      >
        <Scene4TimeDistance />
      </Sequence>

      <Sequence
        from={GPS_SCENES.scene5Triangulation.from}
        durationInFrames={GPS_SCENES.scene5Triangulation.durationInFrames}
        name={GPS_SCENES.scene5Triangulation.id}
      >
        <Scene5Triangulation />
      </Sequence>
    </AbsoluteFill>
  );
};
