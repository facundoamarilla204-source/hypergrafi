import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { COLORS, useLocalBrandFonts } from "../../components/branding";
import { KaraokeOverlay } from "../../components/captions/KaraokeOverlay";
import { VIDEO004_CAPTIONS } from "./captions";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Complexity } from "./scenes/Scene2Complexity";
import { Scene3Dashboard } from "./scenes/Scene3Dashboard";
import { Scene4Members } from "./scenes/Scene4Members";
import { Scene5DniCheckin } from "./scenes/Scene5DniCheckin";
import { Scene6Centralized } from "./scenes/Scene6Centralized";
import { Scene7Outro } from "./scenes/Scene7Outro";

/**
 * Video 004 — Sistema de gestión para gimnasios (50.0 s @ 30 fps = 1500 frames)
 * Sincronizado con voiceover.mp3 real (49.48 s), música ducked (0.06) y SFX discretos.
 */
export const Video004: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      {/* Voz en off real (ElevenLabs) + música ducked (0.06) */}
      <Audio src={staticFile("videos/Video004/voiceover.mp3")} volume={1.0} />
      <Audio src={staticFile("videos/Video004/bg-music-50s.wav")} volume={0.06} />

      {/* SFX sincronizados con transiciones y acciones */}
      <Sequence from={234} durationInFrames={12} name="SFX Whoosh S2">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={575} durationInFrames={12} name="SFX Whoosh S3">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={708} durationInFrames={12} name="SFX Whoosh S4">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={786} durationInFrames={8} name="SFX Click Socio">
        <Audio src={staticFile("sfx/click.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={917} durationInFrames={12} name="SFX Whoosh S5">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={975} durationInFrames={18} name="SFX Chime Permitido">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={1095} durationInFrames={15} name="SFX Impact Denegado">
        <Audio src={staticFile("sfx/impact.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={1160} durationInFrames={12} name="SFX Whoosh S6">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={1305} durationInFrames={18} name="SFX Chime Outro">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.22} />
      </Sequence>

      {/* 7 escenas sincronizadas con las pausas reales de la locución */}
      <Sequence from={0} durationInFrames={237} name="Escena 1 — Hook">
        <Scene1Hook />
      </Sequence>
      <Sequence from={237} durationInFrames={341} name="Escena 2 — La complejidad">
        <Scene2Complexity />
      </Sequence>
      <Sequence from={578} durationInFrames={133} name="Escena 3 — Panel principal">
        <Scene3Dashboard />
      </Sequence>
      <Sequence from={711} durationInFrames={209} name="Escena 4 — Socios y membresías">
        <Scene4Members />
      </Sequence>
      <Sequence from={920} durationInFrames={243} name="Escena 5 — Control de asistencia por DNI">
        <Scene5DniCheckin />
      </Sequence>
      <Sequence from={1163} durationInFrames={139} name="Escena 6 — Todo centralizado">
        <Scene6Centralized />
      </Sequence>
      <Sequence from={1302} durationInFrames={198} name="Escena 7 — Cierre Playcomun">
        <Scene7Outro />
      </Sequence>

      {/* Subtítulos karaoke sincronizados con la voz */}
      <KaraokeOverlay phrases={VIDEO004_CAPTIONS} bottomPx={385} />
    </AbsoluteFill>
  );
};
