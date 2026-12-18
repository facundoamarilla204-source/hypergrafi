import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BrandOutroCTA } from "../../components";
import { SfxCue } from "../01-face-id/sfx";
import {
  CROSS_SECTION_PALETTE,
  DISYUNTOR_CORTE_LUZ_CONFIG,
  DISYUNTOR_CORTE_LUZ_SCENES,
} from "./script";
import { Scene1BlackoutHook } from "./scenes/Scene1BlackoutHook";
import { Scene2TermicaVsDisyuntor } from "./scenes/Scene2TermicaVsDisyuntor";
import { Scene3ToroidBodyguard } from "./scenes/Scene3ToroidBodyguard";
import { Scene4CountInAndOut } from "./scenes/Scene4CountInAndOut";
import { Scene5PerfectBalance } from "./scenes/Scene5PerfectBalance";
import { Scene6BodyLeakageCutoff } from "./scenes/Scene6BodyLeakageCutoff";

export const DisyuntorCorteLuzVideo: React.FC = () => {
  const s1 = DISYUNTOR_CORTE_LUZ_SCENES.scene1BlackoutHook.from;
  const s2 = DISYUNTOR_CORTE_LUZ_SCENES.scene2TermicaVsDisyuntor.from;
  const s3 = DISYUNTOR_CORTE_LUZ_SCENES.scene3ToroidBodyguard.from;
  const s4 = DISYUNTOR_CORTE_LUZ_SCENES.scene4CountInAndOut.from;
  const s5 = DISYUNTOR_CORTE_LUZ_SCENES.scene5PerfectBalance.from;
  const s6 = DISYUNTOR_CORTE_LUZ_SCENES.scene6BodyLeakageCutoff.from;
  const s7 = DISYUNTOR_CORTE_LUZ_SCENES.scene7OutroCTA.from;

  return (
    <AbsoluteFill style={{ backgroundColor: CROSS_SECTION_PALETTE.bgDeep }}>
      {/* Pista de voz en off sincronizada con public/audio/disyuntor-corte-luz-voice.mp3 */}
      {DISYUNTOR_CORTE_LUZ_CONFIG.voiceover.enabled ? (
        <Audio
          src={staticFile(DISYUNTOR_CORTE_LUZ_CONFIG.voiceover.src)}
          volume={DISYUNTOR_CORTE_LUZ_CONFIG.voiceover.volume}
        />
      ) : null}

      {/* =================================================================== */}
      {/* DISEÑO SONORO (SFX) SINCRONIZADO POR FRAME                          */}
      {/* =================================================================== */}

      {/* Escena 1: Chispa al tocar heladera + pulso hacia tablero + ¡CLACK! apagón */}
      <SfxCue sound="errorLock" from={s1 + 122} volume={0.34} durationInFrames={36} />
      <SfxCue sound="scanSweep" from={s1 + 132} volume={0.28} durationInFrames={52} />
      <SfxCue sound="uiTick" from={s1 + 183} volume={0.42} durationInFrames={16} />
      <SfxCue sound="errorLock" from={s1 + 185} volume={0.38} durationInFrames={44} />

      {/* Transición 1 -> 2 */}
      <SfxCue sound="transitionWhoosh" from={s2 - 8} durationInFrames={28} />

      {/* Escena 2: Clic de tablero + destaque térmica + destaque disyuntor */}
      <SfxCue sound="uiTick" from={s2 + 12} volume={0.28} durationInFrames={16} />
      <SfxCue sound="uiTick" from={s2 + 46} volume={0.26} durationInFrames={16} />
      <SfxCue sound="unlockChime" from={s2 + 162} volume={0.34} durationInFrames={60} />

      {/* Transición 2 -> 3 */}
      <SfxCue sound="transitionWhoosh" from={s3 - 8} durationInFrames={28} />

      {/* Escena 3: Apertura en transparencia del disyuntor + zumbido suave del toroide */}
      <SfxCue sound="scanSweep" from={s3 + 22} volume={0.26} durationInFrames={60} />
      <SfxCue sound="irHum" from={s3 + 80} volume={0.22} durationInFrames={120} />

      {/* Transición 3 -> 4 */}
      <SfxCue sound="transitionWhoosh" from={s4 - 8} durationInFrames={28} />

      {/* Escena 4: Flujo eléctrico suave ida (100% ->) y vuelta (<- 100%) */}
      <SfxCue sound="irHum" from={s4 + 18} volume={0.22} durationInFrames={140} />
      <SfxCue sound="dataSync" from={s4 + 88} volume={0.26} durationInFrames={65} />

      {/* Transición 4 -> 5 */}
      <SfxCue sound="transitionWhoosh" from={s5 - 8} durationInFrames={28} />

      {/* Escena 5: Flujo en equilibrio perfecto + confirmación "Entra = Sale ✅" */}
      <SfxCue sound="irHum" from={s5 + 16} volume={0.2} durationInFrames={150} />
      <SfxCue sound="unlockChime" from={s5 + 42} volume={0.32} durationInFrames={60} />

      {/* Transición 5 -> 6 */}
      <SfxCue sound="transitionWhoosh" from={s6 - 8} durationInFrames={28} />

      {/* Escena 6: Fuga por el cuerpo + alerta 100% != 85% + ¡CLACK! corte en 30 ms */}
      <SfxCue sound="errorLock" from={s6 + 46} volume={0.32} durationInFrames={42} />
      <SfxCue sound="scanSweep" from={s6 + 138} volume={0.3} durationInFrames={54} />
      <SfxCue sound="uiTick" from={s6 + 191} volume={0.44} durationInFrames={16} />
      <SfxCue sound="errorLock" from={s6 + 193} volume={0.36} durationInFrames={36} />
      <SfxCue sound="unlockChime" from={s6 + 218} volume={0.32} durationInFrames={58} />

      {/* Transición 6 -> 7 (Cierre CTA) */}
      <SfxCue sound="transitionWhoosh" from={s7 - 8} durationInFrames={26} />

      {/* Escena 7: Pop limpio en BrandOutroCTA + chime en pulso del ícono "+" */}
      <SfxCue sound="uiTick" from={s7 + 6} volume={0.28} durationInFrames={18} />
      <SfxCue sound="unlockChime" from={s7 + 32} volume={0.38} durationInFrames={65} />

      {/* =================================================================== */}
      {/* 7 ESCENAS VISUALES (2400 frames = 40.0s @ 60fps)                    */}
      {/* =================================================================== */}
      <Sequence
        from={DISYUNTOR_CORTE_LUZ_SCENES.scene1BlackoutHook.from}
        durationInFrames={
          DISYUNTOR_CORTE_LUZ_SCENES.scene1BlackoutHook.durationInFrames
        }
        name={DISYUNTOR_CORTE_LUZ_SCENES.scene1BlackoutHook.id}
      >
        <Scene1BlackoutHook />
      </Sequence>

      <Sequence
        from={DISYUNTOR_CORTE_LUZ_SCENES.scene2TermicaVsDisyuntor.from}
        durationInFrames={
          DISYUNTOR_CORTE_LUZ_SCENES.scene2TermicaVsDisyuntor.durationInFrames
        }
        name={DISYUNTOR_CORTE_LUZ_SCENES.scene2TermicaVsDisyuntor.id}
      >
        <Scene2TermicaVsDisyuntor />
      </Sequence>

      <Sequence
        from={DISYUNTOR_CORTE_LUZ_SCENES.scene3ToroidBodyguard.from}
        durationInFrames={
          DISYUNTOR_CORTE_LUZ_SCENES.scene3ToroidBodyguard.durationInFrames
        }
        name={DISYUNTOR_CORTE_LUZ_SCENES.scene3ToroidBodyguard.id}
      >
        <Scene3ToroidBodyguard />
      </Sequence>

      <Sequence
        from={DISYUNTOR_CORTE_LUZ_SCENES.scene4CountInAndOut.from}
        durationInFrames={
          DISYUNTOR_CORTE_LUZ_SCENES.scene4CountInAndOut.durationInFrames
        }
        name={DISYUNTOR_CORTE_LUZ_SCENES.scene4CountInAndOut.id}
      >
        <Scene4CountInAndOut />
      </Sequence>

      <Sequence
        from={DISYUNTOR_CORTE_LUZ_SCENES.scene5PerfectBalance.from}
        durationInFrames={
          DISYUNTOR_CORTE_LUZ_SCENES.scene5PerfectBalance.durationInFrames
        }
        name={DISYUNTOR_CORTE_LUZ_SCENES.scene5PerfectBalance.id}
      >
        <Scene5PerfectBalance />
      </Sequence>

      <Sequence
        from={DISYUNTOR_CORTE_LUZ_SCENES.scene6BodyLeakageCutoff.from}
        durationInFrames={
          DISYUNTOR_CORTE_LUZ_SCENES.scene6BodyLeakageCutoff.durationInFrames
        }
        name={DISYUNTOR_CORTE_LUZ_SCENES.scene6BodyLeakageCutoff.id}
      >
        <Scene6BodyLeakageCutoff />
      </Sequence>

      <Sequence
        from={DISYUNTOR_CORTE_LUZ_SCENES.scene7OutroCTA.from}
        durationInFrames={
          DISYUNTOR_CORTE_LUZ_SCENES.scene7OutroCTA.durationInFrames
        }
        name={DISYUNTOR_CORTE_LUZ_SCENES.scene7OutroCTA.id}
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={
            DISYUNTOR_CORTE_LUZ_SCENES.scene7OutroCTA.durationInFrames
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
