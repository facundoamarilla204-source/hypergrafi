import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { SONAS_PALETTE, SonasCaesStage } from "./components/SonasCaesStage";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  SONAS_CAES_CONFIG,
  SONAS_CAES_CTA_START_LOCAL,
  SONAS_CAES_SCENES,
  SONAS_CAES_SUBTITLES,
} from "./script";

export const SonasQueTeCaesSaltoVideo: React.FC = () => {
  const s1 = SONAS_CAES_SCENES.scene1SaltoCama.from;
  const s2 = SONAS_CAES_SCENES.scene2SacudidaHipnica.from;
  const s3 = SONAS_CAES_SCENES.scene3CuerpoRelajado.from;
  const s4 = SONAS_CAES_SCENES.scene4PanicoArbol.from;
  const s5 = SONAS_CAES_SCENES.scene5BotonEmergencia.from;
  const s6 = SONAS_CAES_SCENES.scene6DespertarColchon.from;
  const s7 = SONAS_CAES_SCENES.scene7TresDisparadores.from;
  const s8 = SONAS_CAES_SCENES.scene8OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: SONAS_PALETTE.bgNight }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {SONAS_CAES_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(SONAS_CAES_CONFIG.voiceover.src)}
          volume={SONAS_CAES_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (Noche, salto, alarma, golpe botón, chispazo, calma)  */}
      {/* =================================================================== */}
      {/* Escena 1: Ambiente nocturno suave + salto brusco en la cama */}
      <Sequence from={s1} durationInFrames={240} name="sfx-noche-s1">
        <Audio src={staticFile("sfx/sonas-caes/noche-suave.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={s1 + 290} durationInFrames={40} name="sfx-salto-cama-s1">
        <Audio src={staticFile("sfx/sonas-caes/salto-cama.wav")} volume={0.34} />
      </Sequence>

      {/* Corte 1 -> 2: Whoosh + chime digital del cerebro */}
      <Sequence from={s2 - 10} durationInFrames={24} name="sfx-whoosh-s2">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
      </Sequence>
      <SfxCue sound="uiTick" from={s2 + 28} volume={0.24} durationInFrames={16} />

      {/* Corte 2 -> 3: Whoosh suave + calma nocturna */}
      <Sequence from={s3 - 10} durationInFrames={24} name="sfx-whoosh-s3">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={s3 + 12} durationInFrames={240} name="sfx-calma-s3">
        <Audio src={staticFile("sfx/sonas-caes/noche-suave.wav")} volume={0.2} />
      </Sequence>

      {/* Corte 3 -> 4: Whoosh + alarma cómica "¡NOS CAEMOS!" */}
      <Sequence from={s4 - 10} durationInFrames={24} name="sfx-whoosh-s4">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s4 + 18} durationInFrames={84} name="sfx-alarma-s4">
        <Audio src={staticFile("sfx/sonas-caes/alarma-comica.wav")} volume={0.26} />
      </Sequence>

      {/* Corte 4 -> 5: Whoosh + golpe de botón EMERGENCIA + chispazo eléctrico */}
      <Sequence from={s5 - 10} durationInFrames={24} name="sfx-whoosh-s5">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={s5 + 75} durationInFrames={28} name="sfx-boton-golpe-s5">
        <Audio src={staticFile("sfx/sonas-caes/boton-golpe.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s5 + 95} durationInFrames={45} name="sfx-chispazo-s5">
        <Audio src={staticFile("sfx/sonas-caes/chispazo-electrico.wav")} volume={0.32} />
      </Sequence>

      {/* Corte 5 -> 6: Whoosh + salto en cama + suspiro de alivio */}
      <Sequence from={s6 - 10} durationInFrames={24} name="sfx-whoosh-s6">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s6 + 14} durationInFrames={40} name="sfx-sacudon-s6">
        <Audio src={staticFile("sfx/sonas-caes/salto-cama.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={s6 + 210} durationInFrames={108} name="sfx-suspiro-s6">
        <Audio src={staticFile("sfx/sonas-caes/suspiro-calma.wav")} volume={0.26} />
      </Sequence>

      {/* Corte 6 -> 7: Whoosh + 3 pops rápidos para Cansancio / Estrés / Cafeína */}
      <Sequence from={s7 - 10} durationInFrames={24} name="sfx-whoosh-s7">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
      </Sequence>
      <SfxCue sound="uiTick" from={s7 + 12} volume={0.26} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s7 + 135} volume={0.26} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s7 + 260} volume={0.26} durationInFrames={16} />

      {/* Escena 8: Calma nocturna + chime limpio al entrar BrandOutroCTA */}
      <Sequence from={s8} durationInFrames={240} name="sfx-noche-s8">
        <Audio src={staticFile("sfx/sonas-caes/noche-suave.wav")} volume={0.18} />
      </Sequence>
      <SfxCue
        sound="unlockChime"
        from={s8 + SONAS_CAES_CTA_START_LOCAL}
        volume={0.3}
        durationInFrames={55}
      />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (3620 frames = 60.33s @ 60fps, 8 escenas)        */}
      {/* =================================================================== */}
      <Sequence
        from={SONAS_CAES_SCENES.scene1SaltoCama.from}
        durationInFrames={SONAS_CAES_SCENES.scene1SaltoCama.durationInFrames}
        name={SONAS_CAES_SCENES.scene1SaltoCama.id}
      >
        <SonasCaesStage
          videoStartSec={SONAS_CAES_SCENES.scene1SaltoCama.videoStartSec}
          videoEndSec={SONAS_CAES_SCENES.scene1SaltoCama.videoEndSec}
          durationInFrames={SONAS_CAES_SCENES.scene1SaltoCama.durationInFrames}
          subtitles={SONAS_CAES_SUBTITLES.scene1SaltoCama}
          transitionIn="cut"
          badge={{
            text: "¡Salto en la cama! 🛏️",
            accentColor: "#2563EB",
            top: 430,
            appearAtFrame: 295,
          }}
        />
      </Sequence>

      <Sequence
        from={SONAS_CAES_SCENES.scene2SacudidaHipnica.from}
        durationInFrames={SONAS_CAES_SCENES.scene2SacudidaHipnica.durationInFrames}
        name={SONAS_CAES_SCENES.scene2SacudidaHipnica.id}
      >
        <SonasCaesStage
          videoStartSec={SONAS_CAES_SCENES.scene2SacudidaHipnica.videoStartSec}
          videoEndSec={SONAS_CAES_SCENES.scene2SacudidaHipnica.videoEndSec}
          durationInFrames={SONAS_CAES_SCENES.scene2SacudidaHipnica.durationInFrames}
          subtitles={SONAS_CAES_SUBTITLES.scene2SacudidaHipnica}
          transitionIn="zoom"
          badge={{
            text: "Sacudida hípnica",
            accentColor: "#0284C7",
            top: 430,
            appearAtFrame: 20,
          }}
        />
      </Sequence>

      <Sequence
        from={SONAS_CAES_SCENES.scene3CuerpoRelajado.from}
        durationInFrames={SONAS_CAES_SCENES.scene3CuerpoRelajado.durationInFrames}
        name={SONAS_CAES_SCENES.scene3CuerpoRelajado.id}
      >
        <SonasCaesStage
          videoStartSec={SONAS_CAES_SCENES.scene3CuerpoRelajado.videoStartSec}
          videoEndSec={SONAS_CAES_SCENES.scene3CuerpoRelajado.videoEndSec}
          durationInFrames={SONAS_CAES_SCENES.scene3CuerpoRelajado.durationInFrames}
          subtitles={SONAS_CAES_SUBTITLES.scene3CuerpoRelajado}
          transitionIn="cut"
          badge={{
            text: "Ritmo ↓ • Músculos OFF",
            accentColor: "#0369A1",
            top: 430,
            appearAtFrame: 24,
          }}
        />
      </Sequence>

      <Sequence
        from={SONAS_CAES_SCENES.scene4PanicoArbol.from}
        durationInFrames={SONAS_CAES_SCENES.scene4PanicoArbol.durationInFrames}
        name={SONAS_CAES_SCENES.scene4PanicoArbol.id}
      >
        <SonasCaesStage
          videoStartSec={SONAS_CAES_SCENES.scene4PanicoArbol.videoStartSec}
          videoEndSec={SONAS_CAES_SCENES.scene4PanicoArbol.videoEndSec}
          durationInFrames={SONAS_CAES_SCENES.scene4PanicoArbol.durationInFrames}
          subtitles={SONAS_CAES_SUBTITLES.scene4PanicoArbol}
          transitionIn="zoom"
          alertPulse
          badge={{
            text: "¡NOS CAEMOS! 🚨",
            accentColor: SONAS_PALETTE.alertRed,
            top: 430,
            appearAtFrame: 18,
          }}
        />
      </Sequence>

      <Sequence
        from={SONAS_CAES_SCENES.scene5BotonEmergencia.from}
        durationInFrames={SONAS_CAES_SCENES.scene5BotonEmergencia.durationInFrames}
        name={SONAS_CAES_SCENES.scene5BotonEmergencia.id}
      >
        <SonasCaesStage
          videoStartSec={SONAS_CAES_SCENES.scene5BotonEmergencia.videoStartSec}
          videoEndSec={SONAS_CAES_SCENES.scene5BotonEmergencia.videoEndSec}
          durationInFrames={SONAS_CAES_SCENES.scene5BotonEmergencia.durationInFrames}
          subtitles={SONAS_CAES_SUBTITLES.scene5BotonEmergencia}
          transitionIn="zoom"
          alertPulse
          badge={{
            text: "⚡ EMERGENCIA",
            accentColor: "#DC2626",
            top: 430,
            appearAtFrame: 18,
          }}
        />
      </Sequence>

      <Sequence
        from={SONAS_CAES_SCENES.scene6DespertarColchon.from}
        durationInFrames={SONAS_CAES_SCENES.scene6DespertarColchon.durationInFrames}
        name={SONAS_CAES_SCENES.scene6DespertarColchon.id}
      >
        <SonasCaesStage
          videoStartSec={SONAS_CAES_SCENES.scene6DespertarColchon.videoStartSec}
          videoEndSec={SONAS_CAES_SCENES.scene6DespertarColchon.videoEndSec}
          durationInFrames={SONAS_CAES_SCENES.scene6DespertarColchon.durationInFrames}
          subtitles={SONAS_CAES_SUBTITLES.scene6DespertarColchon}
          transitionIn="zoomOut"
          badge={{
            text: "Nunca te moviste 😅",
            accentColor: "#1D4ED8",
            top: 430,
            appearAtFrame: 210,
          }}
        />
      </Sequence>

      <Sequence
        from={SONAS_CAES_SCENES.scene7TresDisparadores.from}
        durationInFrames={SONAS_CAES_SCENES.scene7TresDisparadores.durationInFrames}
        name={SONAS_CAES_SCENES.scene7TresDisparadores.id}
      >
        <SonasCaesStage
          videoStartSec={SONAS_CAES_SCENES.scene7TresDisparadores.videoStartSec}
          videoEndSec={SONAS_CAES_SCENES.scene7TresDisparadores.videoEndSec}
          durationInFrames={SONAS_CAES_SCENES.scene7TresDisparadores.durationInFrames}
          subtitles={SONAS_CAES_SUBTITLES.scene7TresDisparadores}
          transitionIn="slideLeft"
          badge={{
            text: "Cansancio • Estrés • Cafeína",
            accentColor: "#D97706",
            top: 430,
            appearAtFrame: 18,
          }}
        />
      </Sequence>

      <Sequence
        from={SONAS_CAES_SCENES.scene8OutroCTA.from}
        durationInFrames={SONAS_CAES_SCENES.scene8OutroCTA.durationInFrames}
        name={SONAS_CAES_SCENES.scene8OutroCTA.id}
      >
        <Scene8OutroCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
