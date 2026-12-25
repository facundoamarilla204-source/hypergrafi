import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue } from "../01-face-id/sfx";
import { FUEGOS_PALETTE } from "./components/FullBleedStage";
import { Scene1HookMulticolor } from "./scenes/Scene1HookMulticolor";
import { Scene2CarcasaCorte } from "./scenes/Scene2CarcasaCorte";
import { Scene3QuimicaCalor } from "./scenes/Scene3QuimicaCalor";
import { Scene4RojoDorado } from "./scenes/Scene4RojoDorado";
import { Scene5VerdeAzul } from "./scenes/Scene5VerdeAzul";
import { Scene6QuimicaCielo } from "./scenes/Scene6QuimicaCielo";
import { Scene7OutroCTA } from "./scenes/Scene7OutroCTA";
import { FUEGOS_CONFIG, FUEGOS_SCENES } from "./script";

export const ColoresFuegosArtificialesVideo: React.FC = () => {
  const s1 = FUEGOS_SCENES.scene1HookMulticolor.from;
  const s2 = FUEGOS_SCENES.scene2CarcasaCorte.from;
  const s3 = FUEGOS_SCENES.scene3QuimicaCalor.from;
  const s4 = FUEGOS_SCENES.scene4RojoDorado.from;
  const s5 = FUEGOS_SCENES.scene5VerdeAzul.from;
  const s6 = FUEGOS_SCENES.scene6QuimicaCielo.from;
  const s7 = FUEGOS_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: FUEGOS_PALETTE.bgNightDeep }}>
      {/* =================================================================== */}
      {/* VOZ EN OFF (ElevenLabs htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo 1.05) */}
      {/* =================================================================== */}
      {FUEGOS_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(FUEGOS_CONFIG.voiceover.src)}
          volume={FUEGOS_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (Cohetes, explosiones suaves, chisporroteos + tech)   */}
      {/* =================================================================== */}
      {/* Escena 1: Silbido + explosiones multicolor en el cielo */}
      <Sequence from={s1 + 145} durationInFrames={180} name="sfx-firework-s1-a">
        <Audio
          src={staticFile("sfx/fuegos-artificiales/firework-launch-burst.mp3")}
          volume={0.22}
        />
      </Sequence>
      <Sequence from={s1 + 240} durationInFrames={150} name="sfx-crackle-s1">
        <Audio
          src={staticFile("sfx/fuegos-artificiales/firework-crackle.mp3")}
          volume={0.18}
        />
      </Sequence>
      <SfxCue sound="uiTick" from={s1 + 388} volume={0.24} durationInFrames={16} />

      {/* Corte 1 -> 2: Zoom-through a la carcasa */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />
      <SfxCue sound="errorLock" from={s2 + 22} volume={0.22} durationInFrames={24} />
      <SfxCue sound="scanSweep" from={s2 + 165} volume={0.24} durationInFrames={36} />
      <SfxCue sound="uiTick" from={s2 + 390} volume={0.24} durationInFrames={16} />

      {/* Corte 2 -> 3: Átomo excitado a >1.000 °C */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />
      <SfxCue sound="dataSync" from={s3 + 125} volume={0.24} durationInFrames={36} />
      <SfxCue sound="unlockChime" from={s3 + 312} volume={0.26} durationInFrames={55} />

      {/* Corte 3 -> 4: Explosiones Estroncio (Rojo) y Sodio (Dorado) */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />
      <Sequence from={s4 + 10} durationInFrames={180} name="sfx-firework-s4-red">
        <Audio
          src={staticFile("sfx/fuegos-artificiales/firework-launch-burst.mp3")}
          volume={0.2}
        />
      </Sequence>
      <SfxCue sound="transitionWhoosh" from={s4 + 212} durationInFrames={24} />
      <Sequence from={s4 + 218} durationInFrames={165} name="sfx-firework-s4-gold">
        <Audio
          src={staticFile("sfx/fuegos-artificiales/firework-launch-burst.mp3")}
          volume={0.2}
        />
      </Sequence>

      {/* Corte 4 -> 5: Explosiones Bario (Verde) y Cobre (Azul eléctrico) */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />
      <Sequence from={s5 + 12} durationInFrames={180} name="sfx-firework-s5-green">
        <Audio
          src={staticFile("sfx/fuegos-artificiales/firework-launch-burst.mp3")}
          volume={0.2}
        />
      </Sequence>
      <SfxCue sound="transitionWhoosh" from={s5 + 201} durationInFrames={24} />
      <Sequence from={s5 + 212} durationInFrames={180} name="sfx-firework-s5-blue">
        <Audio
          src={staticFile("sfx/fuegos-artificiales/firework-launch-burst.mp3")}
          volume={0.22}
        />
      </Sequence>
      <Sequence from={s5 + 360} durationInFrames={150} name="sfx-crackle-s5-blue">
        <Audio
          src={staticFile("sfx/fuegos-artificiales/firework-crackle.mp3")}
          volume={0.16}
        />
      </Sequence>

      {/* Corte 5 -> 6: Química en el cielo sobre los techos */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />
      <Sequence from={s6 + 30} durationInFrames={150} name="sfx-crackle-s6">
        <Audio
          src={staticFile("sfx/fuegos-artificiales/firework-crackle.mp3")}
          volume={0.18}
        />
      </Sequence>
      <SfxCue sound="uiTick" from={s6 + 285} volume={0.24} durationInFrames={16} />

      {/* Corte 6 -> 7: Zoom-out + BrandOutroCTA */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={28} />
      <Sequence from={s7 + 15} durationInFrames={150} name="sfx-crackle-s7">
        <Audio
          src={staticFile("sfx/fuegos-artificiales/firework-crackle.mp3")}
          volume={0.14}
        />
      </Sequence>
      <SfxCue sound="uiTick" from={s7 + 175} volume={0.26} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 198} volume={0.36} durationInFrames={65} />

      {/* =================================================================== */}
      {/* ESCENAS FULL-BLEED (3350 frames = 55.83s @ 60fps, 7 escenas)        */}
      {/* =================================================================== */}
      <Sequence
        from={FUEGOS_SCENES.scene1HookMulticolor.from}
        durationInFrames={FUEGOS_SCENES.scene1HookMulticolor.durationInFrames}
        name={FUEGOS_SCENES.scene1HookMulticolor.id}
      >
        <Scene1HookMulticolor />
      </Sequence>

      <Sequence
        from={FUEGOS_SCENES.scene2CarcasaCorte.from}
        durationInFrames={FUEGOS_SCENES.scene2CarcasaCorte.durationInFrames}
        name={FUEGOS_SCENES.scene2CarcasaCorte.id}
      >
        <Scene2CarcasaCorte />
      </Sequence>

      <Sequence
        from={FUEGOS_SCENES.scene3QuimicaCalor.from}
        durationInFrames={FUEGOS_SCENES.scene3QuimicaCalor.durationInFrames}
        name={FUEGOS_SCENES.scene3QuimicaCalor.id}
      >
        <Scene3QuimicaCalor />
      </Sequence>

      <Sequence
        from={FUEGOS_SCENES.scene4RojoDorado.from}
        durationInFrames={FUEGOS_SCENES.scene4RojoDorado.durationInFrames}
        name={FUEGOS_SCENES.scene4RojoDorado.id}
      >
        <Scene4RojoDorado />
      </Sequence>

      <Sequence
        from={FUEGOS_SCENES.scene5VerdeAzul.from}
        durationInFrames={FUEGOS_SCENES.scene5VerdeAzul.durationInFrames}
        name={FUEGOS_SCENES.scene5VerdeAzul.id}
      >
        <Scene5VerdeAzul />
      </Sequence>

      <Sequence
        from={FUEGOS_SCENES.scene6QuimicaCielo.from}
        durationInFrames={FUEGOS_SCENES.scene6QuimicaCielo.durationInFrames}
        name={FUEGOS_SCENES.scene6QuimicaCielo.id}
      >
        <Scene6QuimicaCielo />
      </Sequence>

      <Sequence
        from={FUEGOS_SCENES.scene7OutroCTA.from}
        durationInFrames={FUEGOS_SCENES.scene7OutroCTA.durationInFrames}
        name={FUEGOS_SCENES.scene7OutroCTA.id}
      >
        <Scene7OutroCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
