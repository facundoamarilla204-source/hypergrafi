import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { KaraokeCaptions } from "../../design-system/components/TypographyAndCaptions";
import { REEL_GIMNASIOS_CAPTIONS } from "./captions";
import { DARK_PALETTE } from "./components/ReelPrimitives";
import { Scene1HookCounter } from "./scenes/Scene1HookCounter";
import { Scene2ProblemExcel } from "./scenes/Scene2ProblemExcel";
import { Scene3AutoReminder } from "./scenes/Scene3AutoReminder";
import { Scene4LiveFlowPhone } from "./scenes/Scene4LiveFlowPhone";
import { Scene5ClosingCTA } from "./scenes/Scene5ClosingCTA";

/**
 * Duración total sincronizada con voiceover.mp3 recortado (43.34 s @ 30 fps)
 * + 0.66 s de cierre limpio = 44.0 s = 1320 frames.
 */
export const REEL_GIMNASIOS_TOTAL_FRAMES = 1320;

export const ReelGimnasiosSistemaPropio: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: DARK_PALETTE.bg }}>
      {/* Voz en off generada con ElevenLabs (silencios recortados, -14 LUFS) */}
      <Audio
        src={staticFile("videos/ReelGimnasiosSistemaPropio/voiceover.mp3")}
        volume={1.0}
      />

      {/* Música de fondo sutil ducked por debajo de la voz */}
      <Audio
        src={staticFile("music/tech-editorial-bed-40s.wav")}
        volume={0.055}
        loop
      />

      {/* SFX: Ticks rápidos en el contador inicial */}
      <Sequence from={8} durationInFrames={6} name="SFX Counter Tick 1">
        <Audio src={staticFile("sfx/click.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={18} durationInFrames={6} name="SFX Counter Tick 2">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={28} durationInFrames={6} name="SFX Counter Tick 3">
        <Audio src={staticFile("sfx/click.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={44} durationInFrames={10} name="SFX Counter Settle">
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>

      {/* SFX: Transición a Escena 2 (EL PROBLEMA) */}
      <Sequence from={145} durationInFrames={12} name="SFX Whoosh S2">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      {/* SFX: Micro-corte a SISTEMA PROPIO */}
      <Sequence from={414} durationInFrames={12} name="SFX Whoosh Sistema Propio">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.18} />
      </Sequence>

      {/* SFX: Escena 3 (AVISO AUTOMÁTICO) */}
      <Sequence from={544} durationInFrames={12} name="SFX Whoosh S3">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={595} durationInFrames={14} name="SFX Aviso Celular">
        <Audio src={staticFile("sfx/notification.wav")} volume={0.2} />
      </Sequence>

      {/* SFX: Escena 4 (FLUJO EN VIVO — autocompletado + confirmación) */}
      <Sequence from={713} durationInFrames={12} name="SFX Whoosh S4">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={724} durationInFrames={6} name="SFX Field 1">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={744} durationInFrames={6} name="SFX Field 2">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={764} durationInFrames={6} name="SFX Field 3">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={784} durationInFrames={6} name="SFX Field 4">
        <Audio src={staticFile("sfx/click.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={812} durationInFrames={18} name="SFX Comprobante Activo">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={922} durationInFrames={12} name="SFX Whoosh Fase B">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={1020} durationInFrames={10} name="SFX Portal Socio">
        <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
      </Sequence>

      {/* SFX: Escena 5 (Cierre A MEDIDA) */}
      <Sequence from={1118} durationInFrames={12} name="SFX Whoosh Cierre">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.17} />
      </Sequence>
      <Sequence from={1185} durationInFrames={18} name="SFX Chime CTA">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.22} />
      </Sequence>

      {/* 5 Escenas sincronizadas al milisegundo con forced-alignment */}
      <Sequence from={0} durationInFrames={148} name="Escena 1 — Gancho con contador">
        <Scene1HookCounter />
      </Sequence>
      <Sequence from={148} durationInFrames={399} name="Escena 2 — El problema y sistema propio">
        <Scene2ProblemExcel />
      </Sequence>
      <Sequence from={547} durationInFrames={169} name="Escena 3 — Aviso automático">
        <Scene3AutoReminder />
      </Sequence>
      <Sequence from={716} durationInFrames={405} name="Escena 4 — Flujo en vivo y portal">
        <Scene4LiveFlowPhone />
      </Sequence>
      <Sequence from={1121} durationInFrames={199} name="Escena 5 — Cierre y CTA">
        <Scene5ClosingCTA />
      </Sequence>

      {/* Subtítulos Karaoke sincronizados (zona segura inferior, modo oscuro) */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 120,
          bottom: 325,
          zIndex: 90,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            padding: "16px 26px",
            borderRadius: 22,
            backgroundColor: "rgba(13, 11, 20, 0.84)",
            border: `1.5px solid ${DARK_PALETTE.borderDark}`,
            boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)",
          }}
        >
          <KaraokeCaptions
            phrases={REEL_GIMNASIOS_CAPTIONS}
            fontSize={36}
            maxWidth={820}
            inverted
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
