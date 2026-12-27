import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { SALTO_PALETTE, SaltoTierraStage } from "./components/SaltoTierraStage";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  HUMANOS_SALTAN_CONFIG,
  HUMANOS_SALTAN_CTA_START_LOCAL,
  HUMANOS_SALTAN_SCENES,
  HUMANOS_SALTAN_SUBTITLES,
} from "./script";

export const TodosLosHumanosSaltanVideo: React.FC = () => {
  const s1 = HUMANOS_SALTAN_SCENES.scene1CuentaRegresiva.from;
  const s2 = HUMANOS_SALTAN_SCENES.scene2MitoDesastre.from;
  const s3 = HUMANOS_SALTAN_SCENES.scene3TodosEnUnaCiudad.from;
  const s4 = HUMANOS_SALTAN_SCENES.scene4SaltoYAtomo.from;
  const s5 = HUMANOS_SALTAN_SCENES.scene5BalanzaTierra.from;
  const s6 = HUMANOS_SALTAN_SCENES.scene6TierraIntacta.from;
  const s7 = HUMANOS_SALTAN_SCENES.scene7CaosColectivos.from;
  const s8 = HUMANOS_SALTAN_SCENES.scene8OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: SALTO_PALETTE.bgSpace }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {HUMANOS_SALTAN_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(HUMANOS_SALTAN_CONFIG.voiceover.src)}
          volume={HUMANOS_SALTAN_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (Cuenta regresiva, golpe sordo, boing, grillo, caos)  */}
      {/* =================================================================== */}
      {/* Escena 1: Cuenta regresiva breve 3..2..1..¡SALTO! */}
      <Sequence from={s1 + 210} durationInFrames={85} name="sfx-cuenta-regresiva-s1">
        <Audio src={staticFile("sfx/humanos-saltan/cuenta-regresiva.wav")} volume={0.28} />
      </Sequence>

      {/* Corte 1 -> 2: Whoosh + sello rojo MITO */}
      <Sequence from={s2 - 10} durationInFrames={24} name="sfx-whoosh-s2">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s2 + 275} durationInFrames={45} name="sfx-mito-thud-s2">
        <Audio src={staticFile("sfx/humanos-saltan/golpe-sordo.wav")} volume={0.32} />
      </Sequence>

      {/* Corte 2 -> 3: Whoosh + pop ciudad */}
      <Sequence from={s3 - 10} durationInFrames={24} name="sfx-whoosh-s3">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
      </Sequence>
      <SfxCue sound="uiTick" from={s3 + 30} volume={0.24} durationInFrames={16} />

      {/* Corte 3 -> 4: Whoosh + golpe sordo al caer + boing cómico del átomo */}
      <Sequence from={s4 - 10} durationInFrames={24} name="sfx-whoosh-s4">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s4 + 205} durationInFrames={45} name="sfx-golpe-caida-s4">
        <Audio src={staticFile("sfx/humanos-saltan/golpe-sordo.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s4 + 270} durationInFrames={36} name="sfx-boing-atomo-s4">
        <Audio src={staticFile("sfx/humanos-saltan/boing-atomo.wav")} volume={0.32} />
      </Sequence>

      {/* Corte 4 -> 5: Whoosh + grillo cómico de silencio en la balanza */}
      <Sequence from={s5 - 10} durationInFrames={24} name="sfx-whoosh-s5">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={s5 + 30} durationInFrames={144} name="sfx-grillo-balanza-s5">
        <Audio src={staticFile("sfx/humanos-saltan/grillo-silencio.wav")} volume={0.26} />
      </Sequence>

      {/* Corte 5 -> 6: Whoosh suave + chime Tierra intacta */}
      <Sequence from={s6 - 10} durationInFrames={24} name="sfx-whoosh-s6">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.2} />
      </Sequence>
      <SfxCue sound="unlockChime" from={s6 + 24} volume={0.24} durationInFrames={50} />

      {/* Corte 6 -> 7: Whoosh + murmullo de multitud y bocina de colectivo */}
      <Sequence from={s7 - 10} durationInFrames={24} name="sfx-whoosh-s7">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s7 + 16} durationInFrames={228} name="sfx-multitud-caos-s7">
        <Audio src={staticFile("sfx/humanos-saltan/multitud-caos.wav")} volume={0.26} />
      </Sequence>

      {/* Escena 8: Chime limpio al entrar BrandOutroCTA */}
      <SfxCue
        sound="unlockChime"
        from={s8 + HUMANOS_SALTAN_CTA_START_LOCAL}
        volume={0.3}
        durationInFrames={55}
      />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (4080 frames = 68.00s @ 60fps, 8 escenas)        */}
      {/* =================================================================== */}
      <Sequence
        from={HUMANOS_SALTAN_SCENES.scene1CuentaRegresiva.from}
        durationInFrames={HUMANOS_SALTAN_SCENES.scene1CuentaRegresiva.durationInFrames}
        name={HUMANOS_SALTAN_SCENES.scene1CuentaRegresiva.id}
      >
        <SaltoTierraStage
          videoStartSec={HUMANOS_SALTAN_SCENES.scene1CuentaRegresiva.videoStartSec}
          videoEndSec={HUMANOS_SALTAN_SCENES.scene1CuentaRegresiva.videoEndSec}
          durationInFrames={HUMANOS_SALTAN_SCENES.scene1CuentaRegresiva.durationInFrames}
          subtitles={HUMANOS_SALTAN_SUBTITLES.scene1CuentaRegresiva}
          transitionIn="cut"
          badge={{
            text: "3... 2... 1... ¡SALTO! 🚀",
            accentColor: SALTO_PALETTE.skyBlue,
            top: 430,
            appearAtFrame: 215,
          }}
        />
      </Sequence>

      <Sequence
        from={HUMANOS_SALTAN_SCENES.scene2MitoDesastre.from}
        durationInFrames={HUMANOS_SALTAN_SCENES.scene2MitoDesastre.durationInFrames}
        name={HUMANOS_SALTAN_SCENES.scene2MitoDesastre.id}
      >
        <SaltoTierraStage
          videoStartSec={HUMANOS_SALTAN_SCENES.scene2MitoDesastre.videoStartSec}
          videoEndSec={HUMANOS_SALTAN_SCENES.scene2MitoDesastre.videoEndSec}
          durationInFrames={HUMANOS_SALTAN_SCENES.scene2MitoDesastre.durationInFrames}
          subtitles={HUMANOS_SALTAN_SUBTITLES.scene2MitoDesastre}
          transitionIn="zoom"
          badge={{
            text: "MITO ❌",
            accentColor: SALTO_PALETTE.alertRed,
            top: 430,
            appearAtFrame: 260,
          }}
        />
      </Sequence>

      <Sequence
        from={HUMANOS_SALTAN_SCENES.scene3TodosEnUnaCiudad.from}
        durationInFrames={HUMANOS_SALTAN_SCENES.scene3TodosEnUnaCiudad.durationInFrames}
        name={HUMANOS_SALTAN_SCENES.scene3TodosEnUnaCiudad.id}
      >
        <SaltoTierraStage
          videoStartSec={HUMANOS_SALTAN_SCENES.scene3TodosEnUnaCiudad.videoStartSec}
          videoEndSec={HUMANOS_SALTAN_SCENES.scene3TodosEnUnaCiudad.videoEndSec}
          durationInFrames={HUMANOS_SALTAN_SCENES.scene3TodosEnUnaCiudad.durationInFrames}
          subtitles={HUMANOS_SALTAN_SUBTITLES.scene3TodosEnUnaCiudad}
          transitionIn="slideLeft"
          badge={{
            text: "8.000 millones juntos",
            accentColor: "#0284C7",
            top: 430,
            appearAtFrame: 20,
          }}
        />
      </Sequence>

      <Sequence
        from={HUMANOS_SALTAN_SCENES.scene4SaltoYAtomo.from}
        durationInFrames={HUMANOS_SALTAN_SCENES.scene4SaltoYAtomo.durationInFrames}
        name={HUMANOS_SALTAN_SCENES.scene4SaltoYAtomo.id}
      >
        <SaltoTierraStage
          videoStartSec={HUMANOS_SALTAN_SCENES.scene4SaltoYAtomo.videoStartSec}
          videoEndSec={HUMANOS_SALTAN_SCENES.scene4SaltoYAtomo.videoEndSec}
          durationInFrames={HUMANOS_SALTAN_SCENES.scene4SaltoYAtomo.durationInFrames}
          subtitles={HUMANOS_SALTAN_SUBTITLES.scene4SaltoYAtomo}
          transitionIn="zoom"
          badge={{
            text: "0,000000000001 cm",
            accentColor: "#D97706",
            top: 430,
            appearAtFrame: 265,
          }}
        />
      </Sequence>

      <Sequence
        from={HUMANOS_SALTAN_SCENES.scene5BalanzaTierra.from}
        durationInFrames={HUMANOS_SALTAN_SCENES.scene5BalanzaTierra.durationInFrames}
        name={HUMANOS_SALTAN_SCENES.scene5BalanzaTierra.id}
      >
        <SaltoTierraStage
          videoStartSec={HUMANOS_SALTAN_SCENES.scene5BalanzaTierra.videoStartSec}
          videoEndSec={HUMANOS_SALTAN_SCENES.scene5BalanzaTierra.videoEndSec}
          durationInFrames={HUMANOS_SALTAN_SCENES.scene5BalanzaTierra.durationInFrames}
          subtitles={HUMANOS_SALTAN_SUBTITLES.scene5BalanzaTierra}
          transitionIn="zoomOut"
          badge={{
            text: "Trillones de veces más 🌍",
            accentColor: "#1D4ED8",
            top: 430,
            appearAtFrame: 22,
          }}
        />
      </Sequence>

      <Sequence
        from={HUMANOS_SALTAN_SCENES.scene6TierraIntacta.from}
        durationInFrames={HUMANOS_SALTAN_SCENES.scene6TierraIntacta.durationInFrames}
        name={HUMANOS_SALTAN_SCENES.scene6TierraIntacta.id}
      >
        <SaltoTierraStage
          videoStartSec={HUMANOS_SALTAN_SCENES.scene6TierraIntacta.videoStartSec}
          videoEndSec={HUMANOS_SALTAN_SCENES.scene6TierraIntacta.videoEndSec}
          durationInFrames={HUMANOS_SALTAN_SCENES.scene6TierraIntacta.durationInFrames}
          subtitles={HUMANOS_SALTAN_SUBTITLES.scene6TierraIntacta}
          transitionIn="cut"
          badge={{
            text: "Tierra intacta ✅",
            accentColor: SALTO_PALETTE.mint,
            top: 430,
            appearAtFrame: 22,
          }}
        />
      </Sequence>

      <Sequence
        from={HUMANOS_SALTAN_SCENES.scene7CaosColectivos.from}
        durationInFrames={HUMANOS_SALTAN_SCENES.scene7CaosColectivos.durationInFrames}
        name={HUMANOS_SALTAN_SCENES.scene7CaosColectivos.id}
      >
        <SaltoTierraStage
          videoStartSec={HUMANOS_SALTAN_SCENES.scene7CaosColectivos.videoStartSec}
          videoEndSec={HUMANOS_SALTAN_SCENES.scene7CaosColectivos.videoEndSec}
          durationInFrames={HUMANOS_SALTAN_SCENES.scene7CaosColectivos.durationInFrames}
          subtitles={HUMANOS_SALTAN_SUBTITLES.scene7CaosColectivos}
          transitionIn="slideLeft"
          badge={{
            text: "¿Y ahora cómo volvemos? 🚌",
            accentColor: "#EA580C",
            top: 430,
            appearAtFrame: 22,
          }}
        />
      </Sequence>

      <Sequence
        from={HUMANOS_SALTAN_SCENES.scene8OutroCTA.from}
        durationInFrames={HUMANOS_SALTAN_SCENES.scene8OutroCTA.durationInFrames}
        name={HUMANOS_SALTAN_SCENES.scene8OutroCTA.id}
      >
        <Scene8OutroCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
