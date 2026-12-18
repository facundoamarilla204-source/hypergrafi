import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import {
  BUG_STAGE_PALETTE,
  PRIMER_BUG_LITERAL_CONFIG,
  PRIMER_BUG_LITERAL_SCENES,
} from "./script";
import { BugSfxCue } from "./sfx";
import { Scene1ModernBugToMothHook } from "./scenes/Scene1ModernBugToMothHook";
import { Scene2HarvardMarkII1947 } from "./scenes/Scene2HarvardMarkII1947";
import { Scene3CalculationError } from "./scenes/Scene3CalculationError";
import { Scene4InspectingRelays } from "./scenes/Scene4InspectingRelays";
import { Scene5Relay70MothTrapped } from "./scenes/Scene5Relay70MothTrapped";
import { Scene6LogBook1947 } from "./scenes/Scene6LogBook1947";

export const PrimerBugLiteralVideo: React.FC = () => {
  const s1 = PRIMER_BUG_LITERAL_SCENES.scene1ModernBugToMothHook.from;
  const s2 = PRIMER_BUG_LITERAL_SCENES.scene2HarvardMarkII1947.from;
  const s3 = PRIMER_BUG_LITERAL_SCENES.scene3CalculationError.from;
  const s4 = PRIMER_BUG_LITERAL_SCENES.scene4InspectingRelays.from;
  const s5 = PRIMER_BUG_LITERAL_SCENES.scene5Relay70MothTrapped.from;
  const s6 = PRIMER_BUG_LITERAL_SCENES.scene6LogBook1947.from;
  const s7 = PRIMER_BUG_LITERAL_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: BUG_STAGE_PALETTE.bgDeep }}>
      {/* Voz en off sincronizada con public/audio/primer-bug-literal-voice.mp3 */}
      {PRIMER_BUG_LITERAL_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(PRIMER_BUG_LITERAL_CONFIG.voiceover.src)}
          volume={PRIMER_BUG_LITERAL_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}

      {/* Escena 1: Error en celular + aparición de la polilla */}
      <BugSfxCue sound="uiTick" from={s1 + 16} volume={0.28} durationInFrames={18} />
      <BugSfxCue sound="discoveryChime" from={s1 + 125} volume={0.26} durationInFrames={60} />

      {/* Transición 1 -> 2 */}
      <BugSfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: Ambiente sutil de relés de la Harvard Mark II */}
      <BugSfxCue sound="relayClatter" from={s2 + 24} volume={0.24} durationInFrames={156} />

      {/* Transición 2 -> 3 */}
      <BugSfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Chispa y alerta de error en los cálculos */}
      <BugSfxCue sound="sparkError" from={s3 + 22} volume={0.42} durationInFrames={60} />
      <BugSfxCue sound="uiTick" from={s3 + 84} volume={0.26} durationInFrames={18} />

      {/* Transición 3 -> 4 */}
      <BugSfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Miles de relés electromecánicos haciendo clic sin parar */}
      <BugSfxCue sound="relayClatter" from={s4 + 10} volume={0.38} durationInFrames={156} />
      <BugSfxCue sound="relayClatter" from={s4 + 166} volume={0.34} durationInFrames={150} />

      {/* Transición 4 -> 5 */}
      <BugSfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Descubrimiento de la polilla atrapada en Relé #70 + bloqueo */}
      <BugSfxCue sound="discoveryChime" from={s5 + 42} volume={0.42} durationInFrames={65} />
      <BugSfxCue sound="sparkError" from={s5 + 150} volume={0.3} durationInFrames={55} />

      {/* Transición 5 -> 6 */}
      <BugSfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Pegado de cinta sobre la hoja del cuaderno de registro */}
      <BugSfxCue sound="tapePaper" from={s6 + 64} volume={0.44} durationInFrames={50} />
      <BugSfxCue sound="uiTick" from={s6 + 135} volume={0.24} durationInFrames={18} />

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <BugSfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop limpio en BrandOutroCTA + chime */}
      <BugSfxCue sound="uiTick" from={s7 + 6} volume={0.28} durationInFrames={18} />
      <BugSfxCue sound="unlockChime" from={s7 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* 7 ESCENAS VISUALES                                                  */}
      {/* =================================================================== */}
      <Sequence
        from={PRIMER_BUG_LITERAL_SCENES.scene1ModernBugToMothHook.from}
        durationInFrames={
          PRIMER_BUG_LITERAL_SCENES.scene1ModernBugToMothHook.durationInFrames
        }
        name={PRIMER_BUG_LITERAL_SCENES.scene1ModernBugToMothHook.id}
      >
        <Scene1ModernBugToMothHook />
      </Sequence>

      <Sequence
        from={PRIMER_BUG_LITERAL_SCENES.scene2HarvardMarkII1947.from}
        durationInFrames={
          PRIMER_BUG_LITERAL_SCENES.scene2HarvardMarkII1947.durationInFrames
        }
        name={PRIMER_BUG_LITERAL_SCENES.scene2HarvardMarkII1947.id}
      >
        <Scene2HarvardMarkII1947 />
      </Sequence>

      <Sequence
        from={PRIMER_BUG_LITERAL_SCENES.scene3CalculationError.from}
        durationInFrames={
          PRIMER_BUG_LITERAL_SCENES.scene3CalculationError.durationInFrames
        }
        name={PRIMER_BUG_LITERAL_SCENES.scene3CalculationError.id}
      >
        <Scene3CalculationError />
      </Sequence>

      <Sequence
        from={PRIMER_BUG_LITERAL_SCENES.scene4InspectingRelays.from}
        durationInFrames={
          PRIMER_BUG_LITERAL_SCENES.scene4InspectingRelays.durationInFrames
        }
        name={PRIMER_BUG_LITERAL_SCENES.scene4InspectingRelays.id}
      >
        <Scene4InspectingRelays />
      </Sequence>

      <Sequence
        from={PRIMER_BUG_LITERAL_SCENES.scene5Relay70MothTrapped.from}
        durationInFrames={
          PRIMER_BUG_LITERAL_SCENES.scene5Relay70MothTrapped.durationInFrames
        }
        name={PRIMER_BUG_LITERAL_SCENES.scene5Relay70MothTrapped.id}
      >
        <Scene5Relay70MothTrapped />
      </Sequence>

      <Sequence
        from={PRIMER_BUG_LITERAL_SCENES.scene6LogBook1947.from}
        durationInFrames={
          PRIMER_BUG_LITERAL_SCENES.scene6LogBook1947.durationInFrames
        }
        name={PRIMER_BUG_LITERAL_SCENES.scene6LogBook1947.id}
      >
        <Scene6LogBook1947 />
      </Sequence>

      <Sequence
        from={PRIMER_BUG_LITERAL_SCENES.scene7OutroCTA.from}
        durationInFrames={
          PRIMER_BUG_LITERAL_SCENES.scene7OutroCTA.durationInFrames
        }
        name={PRIMER_BUG_LITERAL_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={
            PRIMER_BUG_LITERAL_SCENES.scene7OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
