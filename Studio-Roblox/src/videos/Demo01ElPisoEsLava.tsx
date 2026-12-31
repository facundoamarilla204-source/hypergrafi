import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene3DFrame } from "../components/Scene3DFrame";

export const DEMO01_LAVA_CONFIG = {
  id: "demo01-el-piso-es-lava",
  fps: 30,
  totalFrames: 132, // 4.4 segundos @ 30fps
};

export const Demo01ElPisoEsLava: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#7cc6ff" }}>
      <Scene3DFrame slug="demo01-el-piso-es-lava" />
      {/*
        Cuando generes la voz en off con ElevenLabs (`npm run generate:voice -- --slug demo01-el-piso-es-lava ...`):
        1. Importa Audio y staticFile de "remotion":
           <Audio src={staticFile("audio/demo01-el-piso-es-lava/voiceover.mp3")} />
        2. Importa los timestamps de "../../data/demo01-el-piso-es-lava-timestamps.json" y pasalos a:
           <CaptionsOverlay timestamps={timestamps} />
      */}
    </AbsoluteFill>
  );
};
