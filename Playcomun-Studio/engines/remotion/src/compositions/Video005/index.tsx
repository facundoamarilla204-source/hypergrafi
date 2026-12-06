import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { COLORS, useLocalBrandFonts } from "../../components/branding";
import { KaraokeOverlay } from "../../components/captions/KaraokeOverlay";
import { VIDEO005_CAPTIONS } from "./captions";
import { Scene1Challenge } from "./scenes/Scene1Challenge";
import { Scene2Dashboard } from "./scenes/Scene2Dashboard";
import { Scene3CourtsSchedule } from "./scenes/Scene3CourtsSchedule";
import { Scene4OnlineBooking } from "./scenes/Scene4OnlineBooking";
import { Scene5Addons } from "./scenes/Scene5Addons";
import { Scene6DepositLock } from "./scenes/Scene6DepositLock";
import { Scene7Recurring } from "./scenes/Scene7Recurring";
import { Scene8Whatsapp } from "./scenes/Scene8Whatsapp";
import { Scene9MultiComplex } from "./scenes/Scene9MultiComplex";
import { Scene10Outro } from "./scenes/Scene10Outro";

export const VIDEO005_TOTAL_FRAMES = 3126;

/**
 * Video 005 — Sistema de gestión para complejos deportivos (104.20 s @ 30 fps = 3126 frames)
 * Sincronizado con voiceover.mp3 real (102.61 s), música tecnológica ducked (0.06) y SFX discretos.
 */
export const Video005: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      {/* Voz en off real (102.61 s) en primer plano + música electrónica sutil ducked */}
      <Audio src={staticFile("videos/Video005/voiceover.mp3")} volume={1.0} />
      <Audio src={staticFile("videos/Video005/bg-music.wav")} volume={0.06} />

      {/* SFX discretos sincronizados con las transiciones y acciones reales */}
      <Sequence from={676} durationInFrames={12} name="SFX Whoosh S2">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={917} durationInFrames={12} name="SFX Whoosh S3">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={1011} durationInFrames={10} name="SFX Pop Combinar Canchas">
        <Audio src={staticFile("sfx/pop.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={1201} durationInFrames={12} name="SFX Whoosh S4 Móvil">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={1447} durationInFrames={8} name="SFX Click Cancha">
        <Audio src={staticFile("sfx/click.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={1505} durationInFrames={8} name="SFX Click Horario">
        <Audio src={staticFile("sfx/click.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={1658} durationInFrames={8} name="SFX Click Quincho">
        <Audio src={staticFile("sfx/click.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={1868} durationInFrames={18} name="SFX Chime Seña Confirmada">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={1922} durationInFrames={12} name="SFX Whoosh Sync Admin">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={1940} durationInFrames={14} name="SFX Notificación Reserva">
        <Audio src={staticFile("sfx/notification.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={2056} durationInFrames={12} name="SFX Whoosh S7 Turnos Fijos">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={2155} durationInFrames={8} name="SFX Click Aprobar">
        <Audio src={staticFile("sfx/click.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={2271} durationInFrames={12} name="SFX Whoosh S8 WhatsApp">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={2397} durationInFrames={8} name="SFX Click WhatsApp">
        <Audio src={staticFile("sfx/click.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={2497} durationInFrames={12} name="SFX Whoosh S9 Multicomplejo">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={2575} durationInFrames={8} name="SFX Click Complejo Sur">
        <Audio src={staticFile("sfx/click.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={2649} durationInFrames={8} name="SFX Click Complejo Oeste">
        <Audio src={staticFile("sfx/click.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={2720} durationInFrames={12} name="SFX Whoosh S10 Cierre">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={2896} durationInFrames={18} name="SFX Chime Marca Playcomun">
        <Audio src={staticFile("sfx/chime.wav")} volume={0.22} />
      </Sequence>

      {/* 10 escenas sincronizadas con las pausas reales de la locución (102.61 s) */}
      <Sequence from={0} durationInFrames={680} name="Escena 1 — Hook y desafío">
        <Scene1Challenge />
      </Sequence>
      <Sequence from={680} durationInFrames={241} name="Escena 2 — Panel de administración">
        <Scene2Dashboard />
      </Sequence>
      <Sequence from={921} durationInFrames={284} name="Escena 3 — Canchas, horarios y combinación">
        <Scene3CourtsSchedule />
      </Sequence>
      <Sequence from={1205} durationInFrames={415} name="Escena 4 — Reservas online móvil">
        <Scene4OnlineBooking />
      </Sequence>
      <Sequence from={1620} durationInFrames={170} name="Escena 5 — Servicios adicionales">
        <Scene5Addons />
      </Sequence>
      <Sequence from={1790} durationInFrames={270} name="Escena 6 — Seña, bloqueo 10m y sync">
        <Scene6DepositLock />
      </Sequence>
      <Sequence from={2060} durationInFrames={215} name="Escena 7 — Turnos fijos semanales">
        <Scene7Recurring />
      </Sequence>
      <Sequence from={2275} durationInFrames={226} name="Escena 8 — Comunicación por WhatsApp">
        <Scene8Whatsapp />
      </Sequence>
      <Sequence from={2501} durationInFrames={223} name="Escena 9 — Varios complejos">
        <Scene9MultiComplex />
      </Sequence>
      <Sequence from={2724} durationInFrames={402} name="Escena 10 — Cierre Playcomun">
        <Scene10Outro />
      </Sequence>

      {/* Subtítulos karaoke palabra por palabra en zona segura */}
      <KaraokeOverlay phrases={VIDEO005_CAPTIONS} bottomPx={385} />
    </AbsoluteFill>
  );
};
