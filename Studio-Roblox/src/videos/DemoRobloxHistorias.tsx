import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene3DFrame } from "../components/Scene3DFrame";

export const DEMO_HISTORIAS_CONFIG = {
  id: "demo-roblox-historias",
  fps: 30,
  totalFrames: 180, // 6.0 segundos @ 30fps
};

export const DemoRobloxHistorias: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#cde7ff" }}>
      <Scene3DFrame slug="demo-roblox-historias" background="#cde7ff" />
    </AbsoluteFill>
  );
};
