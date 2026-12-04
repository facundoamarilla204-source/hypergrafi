import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import {
  SHAZAM_CANCIONES_CONFIG,
  SHAZAM_CANCIONES_SCENES,
} from "./script";
import { Scene1NoisyBarMystery } from "./scenes/Scene1NoisyBarMystery";
import { Scene2SpectrogramMap } from "./scenes/Scene2SpectrogramMap";
import { Scene3StrongestPeaks } from "./scenes/Scene3StrongestPeaks";
import { Scene4AcousticConstellation } from "./scenes/Scene4AcousticConstellation";
import { Scene5MillionSongsMatch } from "./scenes/Scene5MillionSongsMatch";

export const ShazamCancionesVideo: React.FC = () => {
  const s1 = SHAZAM_CANCIONES_SCENES.scene1NoisyBarMystery.from;
  const s2 = SHAZAM_CANCIONES_SCENES.scene2SpectrogramMap.from;
  const s3 = SHAZAM_CANCIONES_SCENES.scene3StrongestPeaks.from;
  const s4 = SHAZAM_CANCIONES_SCENES.scene4AcousticConstellation.from;
  const s5 = SHAZAM_CANCIONES_SCENES.scene5MillionSongsMatch.from;
  const s6 = SHAZAM_CANCIONES_SCENES.scene6OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: activar en script.ts cuando exista public/audio/shazam-canciones-voice.mp3 */}
      {SHAZAM_CANCIONES_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(SHAZAM_CANCIONES_CONFIG.voiceover.src)}
          volume={SHAZAM_CANCIONES_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Pulso de escucha + burbujas de ruido + "¡Canción encontrada! ✅" */}
      <SfxCue sound="scanSweep" from={s1 + 25} volume={0.24} durationInFrames={65} />
      <SfxCue sound="uiTick" from={s1 + 90} volume={0.2} durationInFrames={14} />
      <SfxCue sound="unlockChime" from={s1 + 270} volume={0.3} durationInFrames={60} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Escaneo de frecuencias en el espectrograma */}
      <SfxCue sound="scanSweep" from={s2 + 28} volume={0.26} durationInFrames={70} />
      <SfxCue sound="uiTick" from={s2 + 120} volume={0.22} durationInFrames={16} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Filtrado de ruido + destello de los 6 picos más fuertes */}
      <SfxCue sound="uiTick" from={s3 + 135} volume={0.24} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s3 + 190} volume={0.24} durationInFrames={16} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Conexión de la constelación + badge huella acústica */}
      <SfxCue sound="dataSync" from={s4 + 30} volume={0.26} durationInFrames={65} />
      <SfxCue sound="uiTick" from={s4 + 165} volume={0.26} durationInFrames={18} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Encaje de constelación + "Coincidencia 100% en 0.5s ⚡" */}
      <SfxCue sound="dataSync" from={s5 + 40} volume={0.26} durationInFrames={55} />
      <SfxCue sound="unlockChime" from={s5 + 140} volume={0.34} durationInFrames={65} />

      {/* Transición 5 -> 6 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Pop limpio en CTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s6 + 6} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s6 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (2365 frames = 39.42s @ 60fps, 6 escenas)          */}
      {/* =================================================================== */}
      <Sequence
        from={SHAZAM_CANCIONES_SCENES.scene1NoisyBarMystery.from}
        durationInFrames={
          SHAZAM_CANCIONES_SCENES.scene1NoisyBarMystery.durationInFrames
        }
        name={SHAZAM_CANCIONES_SCENES.scene1NoisyBarMystery.id}
      >
        <Scene1NoisyBarMystery />
      </Sequence>

      <Sequence
        from={SHAZAM_CANCIONES_SCENES.scene2SpectrogramMap.from}
        durationInFrames={
          SHAZAM_CANCIONES_SCENES.scene2SpectrogramMap.durationInFrames
        }
        name={SHAZAM_CANCIONES_SCENES.scene2SpectrogramMap.id}
      >
        <Scene2SpectrogramMap />
      </Sequence>

      <Sequence
        from={SHAZAM_CANCIONES_SCENES.scene3StrongestPeaks.from}
        durationInFrames={
          SHAZAM_CANCIONES_SCENES.scene3StrongestPeaks.durationInFrames
        }
        name={SHAZAM_CANCIONES_SCENES.scene3StrongestPeaks.id}
      >
        <Scene3StrongestPeaks />
      </Sequence>

      <Sequence
        from={SHAZAM_CANCIONES_SCENES.scene4AcousticConstellation.from}
        durationInFrames={
          SHAZAM_CANCIONES_SCENES.scene4AcousticConstellation.durationInFrames
        }
        name={SHAZAM_CANCIONES_SCENES.scene4AcousticConstellation.id}
      >
        <Scene4AcousticConstellation />
      </Sequence>

      <Sequence
        from={SHAZAM_CANCIONES_SCENES.scene5MillionSongsMatch.from}
        durationInFrames={
          SHAZAM_CANCIONES_SCENES.scene5MillionSongsMatch.durationInFrames
        }
        name={SHAZAM_CANCIONES_SCENES.scene5MillionSongsMatch.id}
      >
        <Scene5MillionSongsMatch />
      </Sequence>

      <Sequence
        from={SHAZAM_CANCIONES_SCENES.scene6OutroCTA.from}
        durationInFrames={SHAZAM_CANCIONES_SCENES.scene6OutroCTA.durationInFrames}
        name={SHAZAM_CANCIONES_SCENES.scene6OutroCTA.id}
      >
        <BrandOutroCTA
          durationInFrames={
            SHAZAM_CANCIONES_SCENES.scene6OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
