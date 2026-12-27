import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { INTERNET_PALETTE, InternetStage } from "./components/InternetStage";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  INTERNET_CORTADO_CONFIG,
  INTERNET_CORTADO_CTA_START_LOCAL,
  INTERNET_CORTADO_SCENES,
  INTERNET_CORTADO_SUBTITLES,
} from "./script";

export const InternetCortadoUnDiaVideo: React.FC = () => {
  const s1 = INTERNET_CORTADO_SCENES.scene1SinWifi.from;
  const s2 = INTERNET_CORTADO_SCENES.scene2AppsMuertas.from;
  const s3 = INTERNET_CORTADO_SCENES.scene3SuperError.from;
  const s4 = INTERNET_CORTADO_SCENES.scene4AeropuertoCaos.from;
  const s5 = INTERNET_CORTADO_SCENES.scene5BolsaCrash.from;
  const s6 = INTERNET_CORTADO_SCENES.scene6NocheVereda.from;
  const s7 = INTERNET_CORTADO_SCENES.scene7AmanecerVuelta.from;
  const s8 = INTERNET_CORTADO_SCENES.scene8OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: INTERNET_PALETTE.bgDark }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {INTERNET_CORTADO_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(INTERNET_CORTADO_CONFIG.voiceover.src)}
          volume={INTERNET_CORTADO_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (Desconexión, posnet, aeropuerto, bolsa, noche, rain) */}
      {/* =================================================================== */}
      {/* Escena 1: Desconexión de WiFi + golpe/error del router */}
      <Sequence from={s1 + 22} durationInFrames={45} name="sfx-wifi-disconnect-s1">
        <Audio src={staticFile("sfx/internet-cortado/wifi-disconnect.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={s1 + 310} durationInFrames={24} name="sfx-router-error-s1">
        <Audio src={staticFile("sfx/tech/error-lock.wav")} volume={0.24} />
      </Sequence>

      {/* Corte 1 -> 2: Whoosh + desconexión de apps */}
      <Sequence from={s2 - 10} durationInFrames={24} name="sfx-whoosh-s2">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s2 + 120} durationInFrames={45} name="sfx-apps-dead-s2">
        <Audio src={staticFile("sfx/internet-cortado/wifi-disconnect.wav")} volume={0.22} />
      </Sequence>

      {/* Corte 2 -> 3: Whoosh + beep de posnet fallando */}
      <Sequence from={s3 - 10} durationInFrames={24} name="sfx-whoosh-s3">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s3 + 115} durationInFrames={54} name="sfx-posnet-error-s3">
        <Audio src={staticFile("sfx/internet-cortado/posnet-error.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={s3 + 295} durationInFrames={54} name="sfx-posnet-error-2-s3">
        <Audio src={staticFile("sfx/internet-cortado/posnet-error.wav")} volume={0.2} />
      </Sequence>

      {/* Corte 3 -> 4: Whoosh + ambiente de aeropuerto y radar */}
      <Sequence from={s4 - 10} durationInFrames={24} name="sfx-whoosh-s4">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s4 + 18} durationInFrames={252} name="sfx-aeropuerto-s4">
        <Audio src={staticFile("sfx/internet-cortado/aeropuerto-ambiente.wav")} volume={0.24} />
      </Sequence>

      {/* Corte 4 -> 5: Whoosh + alerta financiera de desplome */}
      <Sequence from={s5 - 10} durationInFrames={24} name="sfx-whoosh-s5">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={s5 + 16} durationInFrames={156} name="sfx-bolsa-alerta-s5">
        <Audio src={staticFile("sfx/internet-cortado/bolsa-alerta.wav")} volume={0.24} />
      </Sequence>

      {/* Corte 5 -> 6: Whoosh suave + noche cálida en la vereda */}
      <Sequence from={s6 - 10} durationInFrames={24} name="sfx-whoosh-s6">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={s6 + 15} durationInFrames={270} name="sfx-noche-calida-s6">
        <Audio src={staticFile("sfx/internet-cortado/noche-calida.wav")} volume={0.22} />
      </Sequence>

      {/* Corte 6 -> 7: Whoosh + lluvia de notificaciones al amanecer */}
      <Sequence from={s7 - 10} durationInFrames={24} name="sfx-whoosh-s7">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={s7 + 20} durationInFrames={168} name="sfx-lluvia-notificaciones-s7">
        <Audio src={staticFile("sfx/internet-cortado/lluvia-notificaciones.wav")} volume={0.34} />
      </Sequence>
      <SfxCue sound="unlockChime" from={s7 + 16} volume={0.24} durationInFrames={50} />

      {/* Escena 8: Chime limpio al entrar BrandOutroCTA */}
      <SfxCue
        sound="unlockChime"
        from={s8 + INTERNET_CORTADO_CTA_START_LOCAL}
        volume={0.3}
        durationInFrames={55}
      />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (4000 frames = 66.67s @ 60fps, 8 escenas)        */}
      {/* =================================================================== */}
      <Sequence
        from={INTERNET_CORTADO_SCENES.scene1SinWifi.from}
        durationInFrames={INTERNET_CORTADO_SCENES.scene1SinWifi.durationInFrames}
        name={INTERNET_CORTADO_SCENES.scene1SinWifi.id}
      >
        <InternetStage
          videoStartSec={INTERNET_CORTADO_SCENES.scene1SinWifi.videoStartSec}
          videoEndSec={INTERNET_CORTADO_SCENES.scene1SinWifi.videoEndSec}
          durationInFrames={INTERNET_CORTADO_SCENES.scene1SinWifi.durationInFrames}
          subtitles={INTERNET_CORTADO_SUBTITLES.scene1SinWifi}
          transitionIn="cut"
          badge={{
            text: "Minuto 1 • Sin conexión",
            accentColor: INTERNET_PALETTE.alertRed,
            top: 430,
            appearAtFrame: 22,
          }}
        />
      </Sequence>

      <Sequence
        from={INTERNET_CORTADO_SCENES.scene2AppsMuertas.from}
        durationInFrames={INTERNET_CORTADO_SCENES.scene2AppsMuertas.durationInFrames}
        name={INTERNET_CORTADO_SCENES.scene2AppsMuertas.id}
      >
        <InternetStage
          videoStartSec={INTERNET_CORTADO_SCENES.scene2AppsMuertas.videoStartSec}
          videoEndSec={INTERNET_CORTADO_SCENES.scene2AppsMuertas.videoEndSec}
          durationInFrames={INTERNET_CORTADO_SCENES.scene2AppsMuertas.durationInFrames}
          subtitles={INTERNET_CORTADO_SUBTITLES.scene2AppsMuertas}
          transitionIn="zoomOut"
          alertPulse
          badge={{
            text: "Minuto 5 • Apps muertas",
            accentColor: "#DC2626",
            top: 430,
            appearAtFrame: 16,
          }}
        />
      </Sequence>

      <Sequence
        from={INTERNET_CORTADO_SCENES.scene3SuperError.from}
        durationInFrames={INTERNET_CORTADO_SCENES.scene3SuperError.durationInFrames}
        name={INTERNET_CORTADO_SCENES.scene3SuperError.id}
      >
        <InternetStage
          videoStartSec={INTERNET_CORTADO_SCENES.scene3SuperError.videoStartSec}
          videoEndSec={INTERNET_CORTADO_SCENES.scene3SuperError.videoEndSec}
          durationInFrames={INTERNET_CORTADO_SCENES.scene3SuperError.durationInFrames}
          subtitles={INTERNET_CORTADO_SUBTITLES.scene3SuperError}
          transitionIn="slideLeft"
          alertPulse
          badge={{
            text: "Hora 1 • ERROR DE RED",
            accentColor: "#DC2626",
            top: 430,
            appearAtFrame: 18,
          }}
        />
      </Sequence>

      <Sequence
        from={INTERNET_CORTADO_SCENES.scene4AeropuertoCaos.from}
        durationInFrames={INTERNET_CORTADO_SCENES.scene4AeropuertoCaos.durationInFrames}
        name={INTERNET_CORTADO_SCENES.scene4AeropuertoCaos.id}
      >
        <InternetStage
          videoStartSec={INTERNET_CORTADO_SCENES.scene4AeropuertoCaos.videoStartSec}
          videoEndSec={INTERNET_CORTADO_SCENES.scene4AeropuertoCaos.videoEndSec}
          durationInFrames={INTERNET_CORTADO_SCENES.scene4AeropuertoCaos.durationInFrames}
          subtitles={INTERNET_CORTADO_SUBTITLES.scene4AeropuertoCaos}
          transitionIn="zoom"
          alertPulse
          badge={{
            text: "Hora 3 • Vuelos frenados",
            accentColor: "#EA580C",
            top: 430,
            appearAtFrame: 18,
          }}
        />
      </Sequence>

      <Sequence
        from={INTERNET_CORTADO_SCENES.scene5BolsaCrash.from}
        durationInFrames={INTERNET_CORTADO_SCENES.scene5BolsaCrash.durationInFrames}
        name={INTERNET_CORTADO_SCENES.scene5BolsaCrash.id}
      >
        <InternetStage
          videoStartSec={INTERNET_CORTADO_SCENES.scene5BolsaCrash.videoStartSec}
          videoEndSec={INTERNET_CORTADO_SCENES.scene5BolsaCrash.videoEndSec}
          durationInFrames={INTERNET_CORTADO_SCENES.scene5BolsaCrash.durationInFrames}
          subtitles={INTERNET_CORTADO_SUBTITLES.scene5BolsaCrash}
          transitionIn="zoom"
          alertPulse
          badge={{
            text: "-$1.000.000.000",
            accentColor: "#B91C1C",
            top: 430,
            appearAtFrame: 16,
          }}
        />
      </Sequence>

      <Sequence
        from={INTERNET_CORTADO_SCENES.scene6NocheVereda.from}
        durationInFrames={INTERNET_CORTADO_SCENES.scene6NocheVereda.durationInFrames}
        name={INTERNET_CORTADO_SCENES.scene6NocheVereda.id}
      >
        <InternetStage
          videoStartSec={INTERNET_CORTADO_SCENES.scene6NocheVereda.videoStartSec}
          videoEndSec={INTERNET_CORTADO_SCENES.scene6NocheVereda.videoEndSec}
          durationInFrames={INTERNET_CORTADO_SCENES.scene6NocheVereda.durationInFrames}
          subtitles={INTERNET_CORTADO_SUBTITLES.scene6NocheVereda}
          transitionIn="cut"
          badge={{
            text: "Hora 12 • Paz rara",
            accentColor: "#D97706",
            top: 430,
            appearAtFrame: 20,
          }}
        />
      </Sequence>

      <Sequence
        from={INTERNET_CORTADO_SCENES.scene7AmanecerVuelta.from}
        durationInFrames={INTERNET_CORTADO_SCENES.scene7AmanecerVuelta.durationInFrames}
        name={INTERNET_CORTADO_SCENES.scene7AmanecerVuelta.id}
      >
        <InternetStage
          videoStartSec={INTERNET_CORTADO_SCENES.scene7AmanecerVuelta.videoStartSec}
          videoEndSec={INTERNET_CORTADO_SCENES.scene7AmanecerVuelta.videoEndSec}
          durationInFrames={INTERNET_CORTADO_SCENES.scene7AmanecerVuelta.durationInFrames}
          subtitles={INTERNET_CORTADO_SUBTITLES.scene7AmanecerVuelta}
          transitionIn="zoomOut"
          badge={{
            text: "¡Volvió! 📱",
            accentColor: INTERNET_PALETTE.onlineGreen,
            top: 430,
            appearAtFrame: 18,
          }}
        />
      </Sequence>

      <Sequence
        from={INTERNET_CORTADO_SCENES.scene8OutroCTA.from}
        durationInFrames={INTERNET_CORTADO_SCENES.scene8OutroCTA.durationInFrames}
        name={INTERNET_CORTADO_SCENES.scene8OutroCTA.id}
      >
        <Scene8OutroCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
