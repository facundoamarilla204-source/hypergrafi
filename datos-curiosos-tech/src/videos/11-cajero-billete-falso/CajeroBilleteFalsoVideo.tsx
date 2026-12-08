import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import {
  CAJERO_BILLETE_CONFIG,
  CAJERO_BILLETE_SCENES,
} from "./script";
import { Scene1AtmMystery } from "./scenes/Scene1AtmMystery";
import { Scene2RollerTunnel } from "./scenes/Scene2RollerTunnel";
import { Scene3UvInfraredPaper } from "./scenes/Scene3UvInfraredPaper";
import { Scene4MagneticInkThread } from "./scenes/Scene4MagneticInkThread";
import { Scene5OfficialTemplateMatch } from "./scenes/Scene5OfficialTemplateMatch";

export const CajeroBilleteFalsoVideo: React.FC = () => {
  const s1 = CAJERO_BILLETE_SCENES.scene1AtmMystery.from;
  const s2 = CAJERO_BILLETE_SCENES.scene2RollerTunnel.from;
  const s3 = CAJERO_BILLETE_SCENES.scene3UvInfraredPaper.from;
  const s4 = CAJERO_BILLETE_SCENES.scene4MagneticInkThread.from;
  const s5 = CAJERO_BILLETE_SCENES.scene5OfficialTemplateMatch.from;
  const s6 = CAJERO_BILLETE_SCENES.scene6OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: activar en script.ts cuando exista public/audio/cajero-billete-falso-voice.mp3 */}
      {CAJERO_BILLETE_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(CAJERO_BILLETE_CONFIG.voiceover.src)}
          volume={CAJERO_BILLETE_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Entrada del billete al cajero + visor rápido + insignias Real/Falso */}
      <SfxCue sound="scanSweep" from={s1 + 36} volume={0.26} durationInFrames={65} />
      <SfxCue sound="uiTick" from={s1 + 145} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s1 + 170} volume={0.22} durationInFrames={16} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Paso por rodillos y activación secuencial de los 4 sensores */}
      <SfxCue sound="irHum" from={s2 + 24} volume={0.2} durationInFrames={90} />
      <SfxCue sound="uiTick" from={s2 + 58} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s2 + 112} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s2 + 166} volume={0.22} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s2 + 220} volume={0.24} durationInFrames={16} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Medición + barrido de luz UV revelando marcas ocultas */}
      <SfxCue sound="uiTick" from={s3 + 35} volume={0.2} durationInFrames={16} />
      <SfxCue sound="scanSweep" from={s3 + 78} volume={0.28} durationInFrames={75} />
      <SfxCue sound="dataSync" from={s3 + 175} volume={0.24} durationInFrames={55} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Lectura de tinta magnética + señal detectada sobre el hilo metalizado */}
      <SfxCue sound="dataSync" from={s4 + 42} volume={0.26} durationInFrames={65} />
      <SfxCue sound="uiTick" from={s4 + 165} volume={0.26} durationInFrames={18} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Checklist de 4 controles + "Billete aceptado 💰" */}
      <SfxCue sound="uiTick" from={s5 + 36} volume={0.22} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s5 + 66} volume={0.22} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s5 + 96} volume={0.22} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s5 + 126} volume={0.24} durationInFrames={14} />
      <SfxCue sound="unlockChime" from={s5 + 148} volume={0.36} durationInFrames={65} />

      {/* Transición 5 -> 6 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Pop limpio en CTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s6 + 6} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s6 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (1710 frames = 28.5s @ 60fps, 6 escenas)           */}
      {/* =================================================================== */}
      <Sequence
        from={CAJERO_BILLETE_SCENES.scene1AtmMystery.from}
        durationInFrames={
          CAJERO_BILLETE_SCENES.scene1AtmMystery.durationInFrames
        }
        name={CAJERO_BILLETE_SCENES.scene1AtmMystery.id}
      >
        <Scene1AtmMystery />
      </Sequence>

      <Sequence
        from={CAJERO_BILLETE_SCENES.scene2RollerTunnel.from}
        durationInFrames={
          CAJERO_BILLETE_SCENES.scene2RollerTunnel.durationInFrames
        }
        name={CAJERO_BILLETE_SCENES.scene2RollerTunnel.id}
      >
        <Scene2RollerTunnel />
      </Sequence>

      <Sequence
        from={CAJERO_BILLETE_SCENES.scene3UvInfraredPaper.from}
        durationInFrames={
          CAJERO_BILLETE_SCENES.scene3UvInfraredPaper.durationInFrames
        }
        name={CAJERO_BILLETE_SCENES.scene3UvInfraredPaper.id}
      >
        <Scene3UvInfraredPaper />
      </Sequence>

      <Sequence
        from={CAJERO_BILLETE_SCENES.scene4MagneticInkThread.from}
        durationInFrames={
          CAJERO_BILLETE_SCENES.scene4MagneticInkThread.durationInFrames
        }
        name={CAJERO_BILLETE_SCENES.scene4MagneticInkThread.id}
      >
        <Scene4MagneticInkThread />
      </Sequence>

      <Sequence
        from={CAJERO_BILLETE_SCENES.scene5OfficialTemplateMatch.from}
        durationInFrames={
          CAJERO_BILLETE_SCENES.scene5OfficialTemplateMatch.durationInFrames
        }
        name={CAJERO_BILLETE_SCENES.scene5OfficialTemplateMatch.id}
      >
        <Scene5OfficialTemplateMatch />
      </Sequence>

      <Sequence
        from={CAJERO_BILLETE_SCENES.scene6OutroCTA.from}
        durationInFrames={CAJERO_BILLETE_SCENES.scene6OutroCTA.durationInFrames}
        name={CAJERO_BILLETE_SCENES.scene6OutroCTA.id}
      >
        <BrandOutroCTA
          durationInFrames={
            CAJERO_BILLETE_SCENES.scene6OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
