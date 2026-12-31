import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CaptionsOverlay, TimestampsFile } from "../components/CaptionsOverlay";
import { Scene3DFrame } from "../components/Scene3DFrame";
import rawTimestamps from "../../data/el-sotano-303am-timestamps.json";

const timestamps = rawTimestamps as TimestampsFile;

export const VIDEO04_SOTANO_CONFIG = {
  id: "video04-el-sotano-303am",
  fps: 60,
  totalFrames: 2310, // 38.5 segundos @ 60fps — sincronizado sin cortes al voiceover continuo
  voOffsetSec: 0.6,
};

const HIGHLIGHT_CYAN = [
  "reloj",
  "hielo",
  "vidrio",
  "llave",
  "trampilla",
  "alfombra",
  "sotano",
  "tablero",
  "electrico",
  "interruptor",
  "nombre",
  "usuario",
  "espada",
  "azul",
  "linterna",
  "puerta",
];

const HIGHLIGHT_RED = [
  "tres",
  "sombra",
  "rodillas",
  "contador",
  "cero",
  "descarga",
  "apago",
  "golpes",
  "secos",
  "raspaba",
  "adentro",
];

export const Video04ElSotano303am: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Corte brusco a negro en 36.2s -> Texto visual final únicamente: "3:04 AM"
  const isBlackout = t >= 36.2;
  const endOpacity = interpolate(t, [36.3, 36.65, 38.3, 38.5], [0, 1, 1, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const endScale = interpolate(t, [36.3, 36.65], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <style>{`
        @font-face {
          font-family: 'MontserratExtra';
          font-weight: 800;
          src: url('${staticFile("fonts/montserrat-latin-800-normal.woff2")}') format('woff2');
        }
      `}</style>

      {/* Escena 3D determinística sincronizada exactamente al audio continuo */}
      <Scene3DFrame slug="el-sotano-303am" background="#03060d" />

      {/* Subtítulos dinámicos estilo retención sincronizados al voiceover continuo */}
      {!isBlackout && (
        <CaptionsOverlay
          timestamps={timestamps}
          topPercent={73}
          voiceStartOffsetSec={VIDEO04_SOTANO_CONFIG.voOffsetSec}
          mode="retention"
          highlightCyan={HIGHLIGHT_CYAN}
          highlightRed={HIGHLIGHT_RED}
        />
      )}

      {/* Corte brusco a negro + texto final solo visual: "3:04 AM" */}
      {isBlackout && (
        <AbsoluteFill
          style={{
            backgroundColor: "#000000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              opacity: endOpacity,
              transform: `scale(${endScale.toFixed(3)})`,
              fontFamily: "'MontserratExtra', sans-serif",
              fontWeight: 800,
              fontSize: 132,
              letterSpacing: "0.1em",
              color: "#ff2a3c",
              textShadow: "0 0 42px rgba(255, 42, 60, 0.7), 0 0 12px rgba(255, 120, 130, 0.5)",
            }}
          >
            3:04 AM
          </div>
        </AbsoluteFill>
      )}

      {/* ==================== VOZ EN OFF CONTINUA (SIN CORTES) ==================== */}
      <Sequence from={36}>
        <Audio src={staticFile("audio/el-sotano-303am/voiceover.mp3")} volume={1.0} />
      </Sequence>

      {/* ==================== MÚSICA Y DISEÑO SONORO ==================== */}

      {/* Drone grave minimalista y pulso electrónico tenue (-21 dB ≈ 0.09) hasta corte a negro */}
      <Sequence from={0} durationInFrames={2172}>
        <Audio
          src={staticFile("audio/el-sotano-303am/bgm.mp3")}
          loop
          volume={(f) =>
            interpolate(f, [0, 36, 2140, 2172], [0.0, 0.09, 0.09, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 1. Crujido de hielo cubriendo el vidrio de la ventana (3.8s = frame 228) */}
      <Sequence from={228} durationInFrames={210}>
        <Audio src={staticFile("sfx/el-sotano-303am/glass-frost.mp3")} volume={0.55} />
      </Sequence>

      {/* 2. Giro metálico de llave + chirrido de trampilla abriéndose (6.6s = frame 396) */}
      <Sequence from={396} durationInFrames={240}>
        <Audio src={staticFile("sfx/el-sotano-303am/trapdoor-creak.mp3")} volume={0.62} />
      </Sequence>

      {/* 3. Zumbido eléctrico del tablero (10.5s -> 28.05s = frame 630, corta de golpe al apagón) */}
      <Sequence from={630} durationInFrames={1053}>
        <Audio
          src={staticFile("sfx/el-sotano-303am/electric-hum.mp3")}
          loop
          volume={(f) =>
            interpolate(f, [0, 24, 1046, 1053], [0.0, 0.15, 0.18, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 4. Vibración energética y chispas de advertencia de la espada azul (23.4s = frame 1404) */}
      <Sequence from={1404} durationInFrames={180}>
        <Audio src={staticFile("sfx/el-sotano-303am/sword-spark.mp3")} volume={0.68} />
      </Sequence>

      {/* 5. Apagón súbito de la linterna (28.0s = frame 1680) */}
      <Sequence from={1680} durationInFrames={120}>
        <Audio src={staticFile("sfx/el-sotano-303am/power-down.mp3")} volume={0.78} />
      </Sequence>

      {/* 6. Tres golpes secos en la puerta del sótano + raspado sobre madera (29.1s = frame 1746) */}
      <Sequence from={1746} durationInFrames={300}>
        <Audio src={staticFile("sfx/el-sotano-303am/door-knocks-scratch.mp3")} volume={0.82} />
      </Sequence>

      {/* 7. Riser + golpe sub-grave (boom) en el corte brusco a negro (34.2s = frame 2052) */}
      <Sequence from={2052} durationInFrames={210}>
        <Audio src={staticFile("sfx/el-sotano-303am/boom-cierre.mp3")} volume={0.88} />
      </Sequence>
    </AbsoluteFill>
  );
};
