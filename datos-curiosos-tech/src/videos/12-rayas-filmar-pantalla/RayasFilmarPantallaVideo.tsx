import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import {
  RAYAS_PANTALLA_CONFIG,
  RAYAS_PANTALLA_SCENES,
} from "./script";
import { Scene1ScreenStripesMystery } from "./scenes/Scene1ScreenStripesMystery";
import { Scene2ScreenRefreshSweep } from "./scenes/Scene2ScreenRefreshSweep";
import { Scene3RollingShutterScan } from "./scenes/Scene3RollingShutterScan";
import { Scene4TwoGridsClash } from "./scenes/Scene4TwoGridsClash";
import { Scene5MoireFixTrick } from "./scenes/Scene5MoireFixTrick";

export const RayasFilmarPantallaVideo: React.FC = () => {
  const s1 = RAYAS_PANTALLA_SCENES.scene1ScreenStripesMystery.from;
  const s2 = RAYAS_PANTALLA_SCENES.scene2ScreenRefreshSweep.from;
  const s3 = RAYAS_PANTALLA_SCENES.scene3RollingShutterScan.from;
  const s4 = RAYAS_PANTALLA_SCENES.scene4TwoGridsClash.from;
  const s5 = RAYAS_PANTALLA_SCENES.scene5MoireFixTrick.from;
  const s6 = RAYAS_PANTALLA_SCENES.scene6OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: activar en script.ts cuando exista public/audio/rayas-filmar-pantalla-voice.mp3 */}
      {RAYAS_PANTALLA_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(RAYAS_PANTALLA_CONFIG.voiceover.src)}
          volume={RAYAS_PANTALLA_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Aparición del celular filmando + etiqueta de rayas */}
      <SfxCue sound="uiTick" from={s1 + 35} volume={0.2} durationInFrames={16} />
      <SfxCue sound="scanSweep" from={s1 + 78} volume={0.26} durationInFrames={65} />
      <SfxCue sound="uiTick" from={s1 + 125} volume={0.24} durationInFrames={16} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Barrido de pantalla de arriba hacia abajo */}
      <SfxCue sound="scanSweep" from={s2 + 18} volume={0.26} durationInFrames={70} />
      <SfxCue sound="uiTick" from={s2 + 75} volume={0.24} durationInFrames={16} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Escaneo de cámara por tiras horizontales (obturador electrónico) */}
      <SfxCue sound="irHum" from={s3 + 32} volume={0.22} durationInFrames={85} />
      <SfxCue sound="uiTick" from={s3 + 50} volume={0.22} durationInFrames={16} />
      <SfxCue sound="scanSweep" from={s3 + 120} volume={0.24} durationInFrames={65} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Cruce de las dos rejillas + aparición de ondas de muaré */}
      <SfxCue sound="dataSync" from={s4 + 42} volume={0.28} durationInFrames={70} />
      <SfxCue sound="uiTick" from={s4 + 135} volume={0.24} durationInFrames={18} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Comparación Efecto Muaré -> truco nítido */}
      <SfxCue sound="uiTick" from={s5 + 32} volume={0.22} durationInFrames={16} />
      <SfxCue sound="unlockChime" from={s5 + 92} volume={0.34} durationInFrames={65} />

      {/* Transición 5 -> 6 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Pop limpio en CTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s6 + 6} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s6 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (1710 frames = 28.5s @ 60fps, 6 escenas)           */}
      {/* =================================================================== */}
      <Sequence
        from={RAYAS_PANTALLA_SCENES.scene1ScreenStripesMystery.from}
        durationInFrames={
          RAYAS_PANTALLA_SCENES.scene1ScreenStripesMystery.durationInFrames
        }
        name={RAYAS_PANTALLA_SCENES.scene1ScreenStripesMystery.id}
      >
        <Scene1ScreenStripesMystery />
      </Sequence>

      <Sequence
        from={RAYAS_PANTALLA_SCENES.scene2ScreenRefreshSweep.from}
        durationInFrames={
          RAYAS_PANTALLA_SCENES.scene2ScreenRefreshSweep.durationInFrames
        }
        name={RAYAS_PANTALLA_SCENES.scene2ScreenRefreshSweep.id}
      >
        <Scene2ScreenRefreshSweep />
      </Sequence>

      <Sequence
        from={RAYAS_PANTALLA_SCENES.scene3RollingShutterScan.from}
        durationInFrames={
          RAYAS_PANTALLA_SCENES.scene3RollingShutterScan.durationInFrames
        }
        name={RAYAS_PANTALLA_SCENES.scene3RollingShutterScan.id}
      >
        <Scene3RollingShutterScan />
      </Sequence>

      <Sequence
        from={RAYAS_PANTALLA_SCENES.scene4TwoGridsClash.from}
        durationInFrames={
          RAYAS_PANTALLA_SCENES.scene4TwoGridsClash.durationInFrames
        }
        name={RAYAS_PANTALLA_SCENES.scene4TwoGridsClash.id}
      >
        <Scene4TwoGridsClash />
      </Sequence>

      <Sequence
        from={RAYAS_PANTALLA_SCENES.scene5MoireFixTrick.from}
        durationInFrames={
          RAYAS_PANTALLA_SCENES.scene5MoireFixTrick.durationInFrames
        }
        name={RAYAS_PANTALLA_SCENES.scene5MoireFixTrick.id}
      >
        <Scene5MoireFixTrick />
      </Sequence>

      <Sequence
        from={RAYAS_PANTALLA_SCENES.scene6OutroCTA.from}
        durationInFrames={RAYAS_PANTALLA_SCENES.scene6OutroCTA.durationInFrames}
        name={RAYAS_PANTALLA_SCENES.scene6OutroCTA.id}
      >
        <BrandOutroCTA
          durationInFrames={
            RAYAS_PANTALLA_SCENES.scene6OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
