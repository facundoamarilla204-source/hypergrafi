import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Solution } from "./scenes/Scene2Solution";
import { Scene3Plans } from "./scenes/Scene3Plans";
import { Scene4TrainersClients } from "./scenes/Scene4TrainersClients";
import { Scene5Stock } from "./scenes/Scene5Stock";
import { Scene6Dashboard } from "./scenes/Scene6Dashboard";
import { Scene7CTA } from "./scenes/Scene7CTA";

const TRANSITION_FRAMES = 15;

export const FitAdmiPromo: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  // Transition start frames (sum of prior scenes minus overlap)
  // S1: 105 -> T1 at 90
  // S2: 105 -> T2 at 180
  // S3: 120 -> T3 at 285
  // S4: 120 -> T4 at 390
  // S5: 120 -> T5 at 495
  // S6: 125 -> T6 at 605
  // S7: 145 -> ends at 750
  const transitionFrames = [90, 180, 285, 390, 495, 605];
  const uiClickFrames = [12, 24, 36, 120, 200, 224, 305, 330, 410, 435, 515, 535];

  return (
    <AbsoluteFill style={{ backgroundColor: "#080B12" }}>
      {/* Background Music with smooth fade-in and fade-out */}
      <Audio
        src={staticFile("audio/bgm-beat.mp3")}
        loop
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 0.6 * fps], [0, 0.28], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(
            f,
            [durationInFrames - 1.2 * fps, durationInFrames],
            [0.28, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          return Math.min(fadeIn, fadeOut);
        }}
      />

      {/* Transition Whooshes */}
      {transitionFrames.map((startFrame, idx) => (
        <Sequence key={`whoosh-${idx}`} from={startFrame} durationInFrames={30}>
          <Audio src={staticFile("audio/whoosh-short.mp3")} volume={0.32} />
        </Sequence>
      ))}

      {/* Subtle UI Clicks / Pops */}
      {uiClickFrames.map((startFrame, idx) => (
        <Sequence key={`click-${idx}`} from={startFrame} durationInFrames={20}>
          <Audio
            src={staticFile(idx % 2 === 0 ? "audio/click-soft.mp3" : "audio/pop.mp3")}
            volume={0.28}
          />
        </Sequence>
      ))}

      {/* Solution & CTA Bass Impacts */}
      <Sequence from={92} durationInFrames={45}>
        <Audio src={staticFile("audio/impact-bass-1.mp3")} volume={0.35} />
      </Sequence>
      <Sequence from={608} durationInFrames={45}>
        <Audio src={staticFile("audio/impact-bass-1.mp3")} volume={0.35} />
      </Sequence>

      {/* Main 7-Scene Timeline */}
      <TransitionSeries>
        <TransitionSeries.Sequence name="1. Gancho inicial" durationInFrames={105}>
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence name="2. Solución FitAdmi" durationInFrames={105}>
          <Scene2Solution />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence name="3. Paso 1: Membresías" durationInFrames={120}>
          <Scene3Plans />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence name="4. Paso 2: Entrenadores y Clientes" durationInFrames={120}>
          <Scene4TrainersClients />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence name="5. Paso 3: Productos y Stock" durationInFrames={120}>
          <Scene5Stock />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence name="6. Resultado: Todo en un lugar" durationInFrames={125}>
          <Scene6Dashboard />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence name="7. Cierre con CTA" durationInFrames={145}>
          <Scene7CTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
