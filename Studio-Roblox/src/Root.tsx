import React from "react";
import { Composition } from "remotion";
import {
  DEMO01_LAVA_CONFIG,
  Demo01ElPisoEsLava,
} from "./videos/Demo01ElPisoEsLava";
import {
  VIDEO01_PISO13_CONFIG,
  Video01ElPiso13,
} from "./videos/Video01ElPiso13";
import {
  DEMO_HISTORIAS_CONFIG,
  DemoRobloxHistorias,
} from "./videos/DemoRobloxHistorias";
import {
  VIDEO02_PUENTE_CONFIG,
  Video02NoMiresElPuente,
} from "./videos/Video02NoMiresElPuente";
import {
  VIDEO03_PARTE2_CONFIG,
  Video03Parte2_301am,
} from "./videos/Video03Parte2_301am";
import {
  VIDEO04_SOTANO_CONFIG,
  Video04ElSotano303am,
} from "./videos/Video04ElSotano303am";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={VIDEO04_SOTANO_CONFIG.id}
        component={Video04ElSotano303am}
        durationInFrames={VIDEO04_SOTANO_CONFIG.totalFrames}
        fps={VIDEO04_SOTANO_CONFIG.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id={VIDEO03_PARTE2_CONFIG.id}
        component={Video03Parte2_301am}
        durationInFrames={VIDEO03_PARTE2_CONFIG.totalFrames}
        fps={VIDEO03_PARTE2_CONFIG.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id={VIDEO02_PUENTE_CONFIG.id}
        component={Video02NoMiresElPuente}
        durationInFrames={VIDEO02_PUENTE_CONFIG.totalFrames}
        fps={VIDEO02_PUENTE_CONFIG.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id={DEMO_HISTORIAS_CONFIG.id}
        component={DemoRobloxHistorias}
        durationInFrames={DEMO_HISTORIAS_CONFIG.totalFrames}
        fps={DEMO_HISTORIAS_CONFIG.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id={VIDEO01_PISO13_CONFIG.id}
        component={Video01ElPiso13}
        durationInFrames={VIDEO01_PISO13_CONFIG.totalFrames}
        fps={VIDEO01_PISO13_CONFIG.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id={DEMO01_LAVA_CONFIG.id}
        component={Demo01ElPisoEsLava}
        durationInFrames={DEMO01_LAVA_CONFIG.totalFrames}
        fps={DEMO01_LAVA_CONFIG.fps}
        width={1080}
        height={1920}
      />
    </>
  );
};
