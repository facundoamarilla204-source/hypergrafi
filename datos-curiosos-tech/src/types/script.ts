import type { SemanticTone } from "../theme/palette";

export type CameraKeyframe = {
  fromScale: number;
  toScale: number;
  fromX: number;
  toX: number;
  fromY: number;
  toY: number;
  rotateDeg?: number;
};

export type SceneVisualMode = "blocked-signal" | "emergency-override" | "external-handshake";

export type TechSceneData = {
  id: string;
  durationSec: number;
  tone: SemanticTone;
  accentTone?: SemanticTone;
  subtitle: string;
  keywords: string[];
  contextBadge: string;
  badgeSublabel?: string;
  visualMode: SceneVisualMode;
  camera: CameraKeyframe;
  telemetry: {
    phoneStatus: string;
    signalBars: number;
    frequencyLabel: string;
    carrierLabel: string;
  };
};

export type TechScriptData = {
  id: string;
  title: string;
  topicTag: string;
  fps: number;
  scenes: TechSceneData[];
};
