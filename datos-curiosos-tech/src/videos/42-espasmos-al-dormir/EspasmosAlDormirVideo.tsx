import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { ESPASMOS_PALETTE, EspasmosStage } from "./components/EspasmosStage";
import { Scene8OutroCTA } from "./scenes/Scene8OutroCTA";
import {
  ESPASMOS_CONFIG,
  ESPASMOS_CTA_START_LOCAL,
  ESPASMOS_SCENES,
  ESPASMOS_SUBTITLES,
} from "./script";

export const EspasmosAlDormirVideo: React.FC = () => {
  const s1 = ESPASMOS_SCENES.scene1EspasmosCama.from;
  const s2 = ESPASMOS_SCENES.scene2MiocloniasSueno.from;
  const s3 = ESPASMOS_SCENES.scene3PalancasOff.from;
  const s4 = ESPASMOS_SCENES.scene4ChispaAccidental.from;
  const s5 = ESPASMOS_SCENES.scene5CortoMovete.from;
  const s6 = ESPASMOS_SCENES.scene6TresDisparadores.from;
  const s7 = ESPASMOS_SCENES.scene7TotalmenteNormal.from;
  const s8 = ESPASMOS_SCENES.scene8OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: ESPASMOS_PALETTE.bgNight }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {ESPASMOS_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(ESPASMOS_CONFIG.voiceover.src)}
          volume={ESPASMOS_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (Noche, clics de palancas, chispazo, pops, calma)     */}
      {/* =================================================================== */}
      {/* Escena 1: Ambiente nocturno + dos chispazos/sacudidas */}
      <Sequence from={s1} durationInFrames={250} name="sfx-noche-s1">
        <Audio src={staticFile("sfx/espasmos-dormir/noche-suave.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={s1 + 215} durationInFrames={28} name="sfx-sacudida-1-s1">
        <Audio src={staticFile("sfx/espasmos-dormir/chispazo-sutil.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={s1 + 320} durationInFrames={28} name="sfx-sacudida-2-s1">
        <Audio src={staticFile("sfx/espasmos-dormir/chispazo-sutil.wav")} volume={0.26} />
      </Sequence>

      {/* Corte 1 -> 2: Whoosh + pop de cartel Mioclonías */}
      <Sequence from={s2 - 10} durationInFrames={24} name="sfx-whoosh-s2">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.25} />
      </Sequence>
      <Sequence from={s2 + 22} durationInFrames={16} name="sfx-pop-s2">
        <Audio src={staticFile("sfx/espasmos-dormir/pop-icono.wav")} volume={0.26} />
      </Sequence>

      {/* Corte 2 -> 3: Whoosh + 3 clics de palancas (Brazos, Piernas, Cuerpo -> OFF) */}
      <Sequence from={s3 - 10} durationInFrames={24} name="sfx-whoosh-s3">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={s3 + 65} durationInFrames={18} name="sfx-palanca-1-s3">
        <Audio src={staticFile("sfx/espasmos-dormir/palanca-clic.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={s3 + 210} durationInFrames={18} name="sfx-palanca-2-s3">
        <Audio src={staticFile("sfx/espasmos-dormir/palanca-clic.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={s3 + 355} durationInFrames={18} name="sfx-palanca-3-s3">
        <Audio src={staticFile("sfx/espasmos-dormir/palanca-clic.wav")} volume={0.34} />
      </Sequence>

      {/* Corte 3 -> 4: Whoosh + chispa viajando por el cable */}
      <Sequence from={s4 - 10} durationInFrames={24} name="sfx-whoosh-s4">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s4 + 280} durationInFrames={28} name="sfx-chispa-s4">
        <Audio src={staticFile("sfx/espasmos-dormir/chispazo-sutil.wav")} volume={0.34} />
      </Sequence>

      {/* Corte 4 -> 5: Whoosh + cortocircuito «¡Movete!» */}
      <Sequence from={s5 - 10} durationInFrames={24} name="sfx-whoosh-s5">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={s5 + 165} durationInFrames={28} name="sfx-corto-s5">
        <Audio src={staticFile("sfx/espasmos-dormir/chispazo-sutil.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={s5 + 340} durationInFrames={16} name="sfx-zzz-pop-s5">
        <Audio src={staticFile("sfx/espasmos-dormir/pop-icono.wav")} volume={0.22} />
      </Sequence>

      {/* Corte 5 -> 6: Whoosh + 3 pops rápidos para Estrés / Poco sueño / Cafeína */}
      <Sequence from={s6 - 10} durationInFrames={24} name="sfx-whoosh-s6">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={s6 + 15} durationInFrames={16} name="sfx-pop-estres-s6">
        <Audio src={staticFile("sfx/espasmos-dormir/pop-icono.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={s6 + 180} durationInFrames={16} name="sfx-pop-sueno-s6">
        <Audio src={staticFile("sfx/espasmos-dormir/pop-icono.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={s6 + 345} durationInFrames={16} name="sfx-pop-cafeina-s6">
        <Audio src={staticFile("sfx/espasmos-dormir/pop-icono.wav")} volume={0.28} />
      </Sequence>

      {/* Corte 6 -> 7: Whoosh suave + calma nocturna y chime verde menta */}
      <Sequence from={s7 - 10} durationInFrames={24} name="sfx-whoosh-s7">
        <Audio src={staticFile("sfx/tech/transition-whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={s7 + 16} durationInFrames={110} name="sfx-calma-verde-s7">
        <Audio src={staticFile("sfx/espasmos-dormir/calma-verde.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={s7 + 120} durationInFrames={250} name="sfx-noche-s7">
        <Audio src={staticFile("sfx/espasmos-dormir/noche-suave.wav")} volume={0.2} />
      </Sequence>

      {/* Escena 8: Noche tranquila + chime limpio al entrar BrandOutroCTA */}
      <Sequence from={s8} durationInFrames={250} name="sfx-noche-s8">
        <Audio src={staticFile("sfx/espasmos-dormir/noche-suave.wav")} volume={0.18} />
      </Sequence>
      <SfxCue
        sound="unlockChime"
        from={s8 + ESPASMOS_CTA_START_LOCAL}
        volume={0.3}
        durationInFrames={55}
      />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (4350 frames = 72.50s @ 60fps, 8 escenas)        */}
      {/* =================================================================== */}
      <Sequence
        from={ESPASMOS_SCENES.scene1EspasmosCama.from}
        durationInFrames={ESPASMOS_SCENES.scene1EspasmosCama.durationInFrames}
        name={ESPASMOS_SCENES.scene1EspasmosCama.id}
      >
        <EspasmosStage
          videoStartSec={ESPASMOS_SCENES.scene1EspasmosCama.videoStartSec}
          videoEndSec={ESPASMOS_SCENES.scene1EspasmosCama.videoEndSec}
          durationInFrames={ESPASMOS_SCENES.scene1EspasmosCama.durationInFrames}
          subtitles={ESPASMOS_SUBTITLES.scene1EspasmosCama}
          transitionIn="cut"
          badge={{
            text: "¿Por qué pasa esto? 👀",
            accentColor: "#2563EB",
            top: 430,
            appearAtFrame: 220,
          }}
        />
      </Sequence>

      <Sequence
        from={ESPASMOS_SCENES.scene2MiocloniasSueno.from}
        durationInFrames={ESPASMOS_SCENES.scene2MiocloniasSueno.durationInFrames}
        name={ESPASMOS_SCENES.scene2MiocloniasSueno.id}
      >
        <EspasmosStage
          videoStartSec={ESPASMOS_SCENES.scene2MiocloniasSueno.videoStartSec}
          videoEndSec={ESPASMOS_SCENES.scene2MiocloniasSueno.videoEndSec}
          durationInFrames={ESPASMOS_SCENES.scene2MiocloniasSueno.durationInFrames}
          subtitles={ESPASMOS_SUBTITLES.scene2MiocloniasSueno}
          transitionIn="zoom"
          badge={{
            text: "Mioclonías del sueño",
            accentColor: "#0284C7",
            top: 430,
            appearAtFrame: 20,
          }}
        />
      </Sequence>

      <Sequence
        from={ESPASMOS_SCENES.scene3PalancasOff.from}
        durationInFrames={ESPASMOS_SCENES.scene3PalancasOff.durationInFrames}
        name={ESPASMOS_SCENES.scene3PalancasOff.id}
      >
        <EspasmosStage
          videoStartSec={ESPASMOS_SCENES.scene3PalancasOff.videoStartSec}
          videoEndSec={ESPASMOS_SCENES.scene3PalancasOff.videoEndSec}
          durationInFrames={ESPASMOS_SCENES.scene3PalancasOff.durationInFrames}
          subtitles={ESPASMOS_SUBTITLES.scene3PalancasOff}
          transitionIn="slideLeft"
          badge={{
            text: "Modo descanso • OFF",
            accentColor: "#0369A1",
            top: 430,
            appearAtFrame: 22,
          }}
        />
      </Sequence>

      <Sequence
        from={ESPASMOS_SCENES.scene4ChispaAccidental.from}
        durationInFrames={ESPASMOS_SCENES.scene4ChispaAccidental.durationInFrames}
        name={ESPASMOS_SCENES.scene4ChispaAccidental.id}
      >
        <EspasmosStage
          videoStartSec={ESPASMOS_SCENES.scene4ChispaAccidental.videoStartSec}
          videoEndSec={ESPASMOS_SCENES.scene4ChispaAccidental.videoEndSec}
          durationInFrames={ESPASMOS_SCENES.scene4ChispaAccidental.durationInFrames}
          subtitles={ESPASMOS_SUBTITLES.scene4ChispaAccidental}
          transitionIn="zoom"
          sparkPulse
          badge={{
            text: "Señal accidental ⚡",
            accentColor: "#D97706",
            top: 430,
            appearAtFrame: 20,
          }}
        />
      </Sequence>

      <Sequence
        from={ESPASMOS_SCENES.scene5CortoMovete.from}
        durationInFrames={ESPASMOS_SCENES.scene5CortoMovete.durationInFrames}
        name={ESPASMOS_SCENES.scene5CortoMovete.id}
      >
        <EspasmosStage
          videoStartSec={ESPASMOS_SCENES.scene5CortoMovete.videoStartSec}
          videoEndSec={ESPASMOS_SCENES.scene5CortoMovete.videoEndSec}
          durationInFrames={ESPASMOS_SCENES.scene5CortoMovete.durationInFrames}
          subtitles={ESPASMOS_SUBTITLES.scene5CortoMovete}
          transitionIn="zoomOut"
          sparkPulse
          badge={{
            text: "¡Movete! → Zzz...",
            accentColor: "#DC2626",
            top: 430,
            appearAtFrame: 20,
          }}
        />
      </Sequence>

      <Sequence
        from={ESPASMOS_SCENES.scene6TresDisparadores.from}
        durationInFrames={ESPASMOS_SCENES.scene6TresDisparadores.durationInFrames}
        name={ESPASMOS_SCENES.scene6TresDisparadores.id}
      >
        <EspasmosStage
          videoStartSec={ESPASMOS_SCENES.scene6TresDisparadores.videoStartSec}
          videoEndSec={ESPASMOS_SCENES.scene6TresDisparadores.videoEndSec}
          durationInFrames={ESPASMOS_SCENES.scene6TresDisparadores.durationInFrames}
          subtitles={ESPASMOS_SUBTITLES.scene6TresDisparadores}
          transitionIn="slideLeft"
          badge={{
            text: "Estrés • Poco sueño • Cafeína",
            accentColor: "#D97706",
            top: 430,
            appearAtFrame: 18,
          }}
        />
      </Sequence>

      <Sequence
        from={ESPASMOS_SCENES.scene7TotalmenteNormal.from}
        durationInFrames={ESPASMOS_SCENES.scene7TotalmenteNormal.durationInFrames}
        name={ESPASMOS_SCENES.scene7TotalmenteNormal.id}
      >
        <EspasmosStage
          videoStartSec={ESPASMOS_SCENES.scene7TotalmenteNormal.videoStartSec}
          videoEndSec={ESPASMOS_SCENES.scene7TotalmenteNormal.videoEndSec}
          durationInFrames={ESPASMOS_SCENES.scene7TotalmenteNormal.durationInFrames}
          subtitles={ESPASMOS_SUBTITLES.scene7TotalmenteNormal}
          transitionIn="cut"
          badge={{
            text: "Totalmente normal ✅",
            accentColor: ESPASMOS_PALETTE.mint,
            top: 430,
            appearAtFrame: 22,
          }}
        />
      </Sequence>

      <Sequence
        from={ESPASMOS_SCENES.scene8OutroCTA.from}
        durationInFrames={ESPASMOS_SCENES.scene8OutroCTA.durationInFrames}
        name={ESPASMOS_SCENES.scene8OutroCTA.id}
      >
        <Scene8OutroCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
