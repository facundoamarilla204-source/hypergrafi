import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { useLocalBrandFonts } from "../../components/branding";
import { KaraokeCaptions } from "../../design-system/components/TypographyAndCaptions";
import { REEL_GIMNASIOS_CLARO_CAPTIONS } from "./captions";
import { LIGHT_PALETTE } from "./components/LightPrimitives";
import { Scene1HookCounter } from "./scenes/Scene1HookCounter";
import { Scene2ProblemExcel } from "./scenes/Scene2ProblemExcel";
import { Scene3PanelEstados } from "./scenes/Scene3PanelEstados";
import { Scene4Cobros } from "./scenes/Scene4Cobros";
import { Scene5Rutinas } from "./scenes/Scene5Rutinas";
import { Scene6AppSocios } from "./scenes/Scene6AppSocios";
import { Scene7Closing } from "./scenes/Scene7Closing";

/**
 * Duración total sincronizada con voiceover.mp3 definitivo (eleven_v4_turbo, 45.46 s)
 * + 0.54 s de cierre limpio = 46.00 s = 1380 frames @ 30 fps.
 */
export const REEL_GIMNASIOS_CLARO_TOTAL_FRAMES = 1380;

export const ReelGimnasiosClaro: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_PALETTE.bg }}>
      {/* Voz en off definitiva (eleven_v4_turbo, silencios recortados, 48 kHz, -14 LUFS) */}
      <Audio
        src={staticFile("videos/ReelGimnasiosClaro/voiceover-v2.mp3")}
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

      {/* SFX: Escena 2 (EL PROBLEMA) y micro-corte SISTEMA PROPIO */}
      <Sequence from={192} durationInFrames={12} name="SFX Whoosh S2">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={428} durationInFrames={12} name="SFX Whoosh Sistema Propio">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.18} />
      </Sequence>

      {/* SFX: Escena 3 (PANEL CLARO) */}
      <Sequence from={526} durationInFrames={12} name="SFX Whoosh S3 Panel">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={609} durationInFrames={6} name="SFX Filtro Por Vencer">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={659} durationInFrames={6} name="SFX Filtro Vencido">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>

      {/* SFX: Escena 4 (COBROS — autocompletado + comprobante) */}
      <Sequence from={720} durationInFrames={12} name="SFX Whoosh S4 Cobros">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={729} durationInFrames={6} name="SFX Campo 1">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={745} durationInFrames={6} name="SFX Campo 2">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={761} durationInFrames={6} name="SFX Campo 3">
        <Audio src={staticFile("sfx/click.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={777} durationInFrames={6} name="SFX Campo 4">
        <Audio src={staticFile("sfx/click.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={801} durationInFrames={18} name="SFX Comprobante Activo">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.22} />
      </Sequence>

      {/* SFX: Escena 5 (RUTINAS) */}
      <Sequence from={881} durationInFrames={12} name="SFX Whoosh S5 Rutinas">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={958} durationInFrames={10} name="SFX Rutina Asignada">
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>

      {/* SFX: Escena 6 (APP DE SOCIOS) */}
      <Sequence from={1006} durationInFrames={12} name="SFX Whoosh S6 App">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>

      {/* SFX: Escena 7 (Cierre PLAYCOMUN + CTA mensaje privado) */}
      <Sequence from={1184} durationInFrames={12} name="SFX Whoosh S7 Cierre">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.17} />
      </Sequence>
      <Sequence from={1252} durationInFrames={18} name="SFX Chime Cierre">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.22} />
      </Sequence>

      {/* 7 Escenas sincronizadas al milisegundo */}
      <Sequence from={0} durationInFrames={195} name="Escena 1 — Gancho con contador">
        <Scene1HookCounter />
      </Sequence>
      <Sequence from={195} durationInFrames={334} name="Escena 2 — El problema y sistema propio">
        <Scene2ProblemExcel />
      </Sequence>
      <Sequence from={529} durationInFrames={194} name="Escena 3 — Panel de estados">
        <Scene3PanelEstados />
      </Sequence>
      <Sequence from={723} durationInFrames={161} name="Escena 4 — Cobro y recalculo">
        <Scene4Cobros />
      </Sequence>
      <Sequence from={884} durationInFrames={125} name="Escena 5 — Rutinas personalizadas">
        <Scene5Rutinas />
      </Sequence>
      <Sequence from={1009} durationInFrames={178} name="Escena 6 — App de socios">
        <Scene6AppSocios />
      </Sequence>
      <Sequence from={1187} durationInFrames={193} name="Escena 7 — Cierre Playcomun">
        <Scene7Closing />
      </Sequence>

      {/* Subtítulos Karaoke en modo claro (zona segura inferior, palabra activa #7C3AED) */}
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
            backgroundColor: "rgba(255, 255, 255, 0.96)",
            border: `1.5px solid ${LIGHT_PALETTE.borderStrong}`,
            boxShadow: LIGHT_PALETTE.shadowCard,
          }}
        >
          <KaraokeCaptions
            phrases={REEL_GIMNASIOS_CLARO_CAPTIONS}
            fontSize={36}
            maxWidth={820}
            inverted={false}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
