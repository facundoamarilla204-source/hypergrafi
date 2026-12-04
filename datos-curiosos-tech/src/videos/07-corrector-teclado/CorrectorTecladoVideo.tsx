import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { FRIENDLY_COLORS } from "../../theme/tokens";
import { SfxCue } from "../01-face-id/sfx";
import {
  CORRECTOR_TECLADO_CONFIG,
  CORRECTOR_TECLADO_SCENES,
} from "./script";
import { Scene1AutocorrectMystery } from "./scenes/Scene1AutocorrectMystery";
import { Scene2TouchCoordinates } from "./scenes/Scene2TouchCoordinates";
import { Scene3NeighborKeys } from "./scenes/Scene3NeighborKeys";
import { Scene4SentenceContext } from "./scenes/Scene4SentenceContext";
import { Scene5InstantMatch } from "./scenes/Scene5InstantMatch";

export const CorrectorTecladoVideo: React.FC = () => {
  const s1 = CORRECTOR_TECLADO_SCENES.scene1AutocorrectMystery.from;
  const s2 = CORRECTOR_TECLADO_SCENES.scene2TouchCoordinates.from;
  const s3 = CORRECTOR_TECLADO_SCENES.scene3NeighborKeys.from;
  const s4 = CORRECTOR_TECLADO_SCENES.scene4SentenceContext.from;
  const s5 = CORRECTOR_TECLADO_SCENES.scene5InstantMatch.from;
  const s6 = CORRECTOR_TECLADO_SCENES.scene6OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FRIENDLY_COLORS.bgNight }}>
      {/* Pista de voz en off opcional: activar en script.ts cuando exista public/audio/corrector-teclado-voice.mp3 */}
      {CORRECTOR_TECLADO_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(CORRECTOR_TECLADO_CONFIG.voiceover.src)}
          volume={CORRECTOR_TECLADO_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}
      {/* Escena 1: Toques de tecla ("h-o-a-l") + destello de corrección ("hola") */}
      <SfxCue sound="uiTick" from={s1 + 45} volume={0.22} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s1 + 72} volume={0.22} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s1 + 99} volume={0.22} durationInFrames={14} />
      <SfxCue sound="uiTick" from={s1 + 126} volume={0.24} durationInFrames={14} />
      <SfxCue sound="dataSync" from={s1 + 185} volume={0.28} durationInFrames={55} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={30} />

      {/* Escena 2: Impacto táctil + radar de distancia entre K y L */}
      <SfxCue sound="uiTick" from={s2 + 65} volume={0.26} durationInFrames={16} />
      <SfxCue sound="scanSweep" from={s2 + 90} volume={0.22} durationInFrames={70} />
      <SfxCue sound="dataSync" from={s2 + 145} volume={0.26} durationInFrames={55} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={30} />

      {/* Escena 3: Intercambio de letras A <-> L + badge 98% */}
      <SfxCue sound="uiTick" from={s3 + 150} volume={0.26} durationInFrames={18} />
      <SfxCue sound="dataSync" from={s3 + 250} volume={0.28} durationInFrames={55} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={30} />

      {/* Escena 4: Comparación de opciones + selección de "café ☕ (88%)" */}
      <SfxCue sound="uiTick" from={s4 + 68} volume={0.2} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s4 + 125} volume={0.22} durationInFrames={16} />
      <SfxCue sound="dataSync" from={s4 + 185} volume={0.28} durationInFrames={55} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={30} />

      {/* Escena 5: Encaje de piezas + mensaje limpio enviado */}
      <SfxCue sound="uiTick" from={s5 + 80} volume={0.24} durationInFrames={18} />
      <SfxCue sound="dataSync" from={s5 + 125} volume={0.28} durationInFrames={55} />
      <SfxCue sound="uiTick" from={s5 + 185} volume={0.24} durationInFrames={16} />

      {/* Transición 5 -> 6 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Pop limpio en CTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s6 + 6} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s6 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS VISUALES (2412 frames = 40.2s @ 60fps, 6 escenas)           */}
      {/* =================================================================== */}
      <Sequence
        from={CORRECTOR_TECLADO_SCENES.scene1AutocorrectMystery.from}
        durationInFrames={
          CORRECTOR_TECLADO_SCENES.scene1AutocorrectMystery.durationInFrames
        }
        name={CORRECTOR_TECLADO_SCENES.scene1AutocorrectMystery.id}
      >
        <Scene1AutocorrectMystery />
      </Sequence>

      <Sequence
        from={CORRECTOR_TECLADO_SCENES.scene2TouchCoordinates.from}
        durationInFrames={
          CORRECTOR_TECLADO_SCENES.scene2TouchCoordinates.durationInFrames
        }
        name={CORRECTOR_TECLADO_SCENES.scene2TouchCoordinates.id}
      >
        <Scene2TouchCoordinates />
      </Sequence>

      <Sequence
        from={CORRECTOR_TECLADO_SCENES.scene3NeighborKeys.from}
        durationInFrames={
          CORRECTOR_TECLADO_SCENES.scene3NeighborKeys.durationInFrames
        }
        name={CORRECTOR_TECLADO_SCENES.scene3NeighborKeys.id}
      >
        <Scene3NeighborKeys />
      </Sequence>

      <Sequence
        from={CORRECTOR_TECLADO_SCENES.scene4SentenceContext.from}
        durationInFrames={
          CORRECTOR_TECLADO_SCENES.scene4SentenceContext.durationInFrames
        }
        name={CORRECTOR_TECLADO_SCENES.scene4SentenceContext.id}
      >
        <Scene4SentenceContext />
      </Sequence>

      <Sequence
        from={CORRECTOR_TECLADO_SCENES.scene5InstantMatch.from}
        durationInFrames={
          CORRECTOR_TECLADO_SCENES.scene5InstantMatch.durationInFrames
        }
        name={CORRECTOR_TECLADO_SCENES.scene5InstantMatch.id}
      >
        <Scene5InstantMatch />
      </Sequence>

      <Sequence
        from={CORRECTOR_TECLADO_SCENES.scene6OutroCTA.from}
        durationInFrames={
          CORRECTOR_TECLADO_SCENES.scene6OutroCTA.durationInFrames
        }
        name={CORRECTOR_TECLADO_SCENES.scene6OutroCTA.id}
      >
        <BrandOutroCTA
          durationInFrames={
            CORRECTOR_TECLADO_SCENES.scene6OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
