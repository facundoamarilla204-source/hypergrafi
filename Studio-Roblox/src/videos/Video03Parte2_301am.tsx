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
import rawTimestamps from "../../data/parte2-301am-timestamps.json";

const timestamps = rawTimestamps as TimestampsFile;

export const VIDEO03_PARTE2_CONFIG = {
  id: "video03-parte2-301am",
  fps: 60,
  totalFrames: 3480, // 58.0 segundos @ 60fps
  voOffsetSec: 1.4,
};

const HIGHLIGHT_CYAN = [
  "parte",
  "dos",
  "reloj",
  "uno",
  "rio",
  "puente",
  "espada",
  "llave",
  "mesa",
  "guardia",
  "contador",
  "ventana",
];

const HIGHLIGHT_RED = [
  "abiertas",
  "tres",
  "congelarse",
  "tranca",
  "golpeo",
  "enemigo",
  "cero",
  "rodillas",
];

export const Video03Parte2_301am: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Texto en pantalla Escena 1 (0.4s - 3.8s): "PARTE 2 • 3:01 AM"
  const titleVisible = t >= 0.4 && t <= 3.8;
  const titleOpacity = interpolate(t, [0.4, 0.7, 3.4, 3.8], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleScale = interpolate(t, [0.4, 0.65, 0.85], [1.18, 0.97, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Corte brusco a negro en 55.2s -> Texto final: "PARTE 3 PRONTO • SEGUIME"
  const isBlackout = t >= 55.2;
  const outroOpacity = interpolate(t, [55.3, 55.65, 57.8, 58.0], [0, 1, 1, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroScale = interpolate(t, [55.3, 55.6], [0.9, 1.0], {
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
        @font-face {
          font-family: 'InterSemi';
          font-weight: 600;
          src: url('${staticFile("fonts/inter-600-normal.woff2")}') format('woff2');
        }
      `}</style>

      {/* Escena 3D determinística Parte 2 (pueblo congelándose + cabaña + 3:03 AM) */}
      <Scene3DFrame slug="parte2-301am" background="#040812" />

      {/* Texto en pantalla Escena 1: "PARTE 2 • 3:01 AM" */}
      {titleVisible && (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            top: "18%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: titleOpacity,
            transform: `scale(${titleScale.toFixed(3)})`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: "'MontserratExtra', sans-serif",
              fontWeight: 800,
              fontSize: 78,
              lineHeight: 1.08,
              textAlign: "center",
              color: "#ffffff",
              WebkitTextStroke: "14px #060a14",
              paintOrder: "stroke fill",
              textShadow: "0 10px 32px rgba(0, 234, 255, 0.55)",
              letterSpacing: "0.04em",
            }}
          >
            PARTE <span style={{ color: "#00eaff" }}>2</span>
            <br />
            <span style={{ color: "#ff3344", fontSize: 68 }}>• 3:01 AM •</span>
          </div>
        </div>
      )}

      {/* Subtítulos dinámicos estilo retención (cian y rojo en palabras clave) */}
      {!isBlackout && (
        <CaptionsOverlay
          timestamps={timestamps}
          topPercent={73}
          voiceStartOffsetSec={VIDEO03_PARTE2_CONFIG.voOffsetSec}
          mode="retention"
          highlightCyan={HIGHLIGHT_CYAN}
          highlightRed={HIGHLIGHT_RED}
        />
      )}

      {/* Corte brusco a negro + texto final: "PARTE 3 PRONTO • SEGUIME" */}
      {isBlackout && (
        <AbsoluteFill
          style={{
            backgroundColor: "#000000",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 64,
          }}
        >
          <div
            style={{
              opacity: outroOpacity,
              transform: `scale(${outroScale.toFixed(3)})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 22,
            }}
          >
            <div
              style={{
                fontFamily: "'MontserratExtra', sans-serif",
                fontWeight: 800,
                fontSize: 74,
                lineHeight: 1.1,
                textAlign: "center",
                color: "#ffffff",
                letterSpacing: "0.06em",
                textShadow: "0 0 28px rgba(0, 234, 255, 0.55)",
              }}
            >
              PARTE 3 <span style={{ color: "#00eaff" }}>PRONTO</span>
            </div>
            <div
              style={{
                fontFamily: "'InterSemi', sans-serif",
                fontWeight: 600,
                fontSize: 42,
                color: "#ff3344",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                border: "2px solid rgba(0, 234, 255, 0.45)",
                borderRadius: 999,
                padding: "14px 44px",
                background: "rgba(0, 234, 255, 0.08)",
              }}
            >
              • SEGUIME •
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ==================== DISEÑO SONORO ==================== */}

      {/* 1. Voz en off ElevenLabs (inicia en 1.40s = frame 84) */}
      <Sequence from={84}>
        <Audio src={staticFile("audio/parte2-301am/voiceover.mp3")} volume={1.0} />
      </Sequence>

      {/* 2. Música de fondo suspenso minimalista con pulso grave creciente y viento helado (-20 dB ≈ 0.10) */}
      <Sequence from={0} durationInFrames={3312}>
        <Audio
          src={staticFile("audio/parte2-301am/bgm.mp3")}
          loop
          volume={(f) =>
            interpolate(f, [0, 45, 3270, 3312], [0.0, 0.1, 0.11, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 3. Tercera campanada metálica con eco en 6.95s (frame 417) */}
      <Sequence from={417} durationInFrames={300}>
        <Audio src={staticFile("sfx/parte2-301am/bell-toll.mp3")} volume={0.78} />
      </Sequence>

      {/* 4. Pasos rápidos sobre piedra en la huida (12.8s - 20.8s = frame 768) */}
      <Sequence from={768} durationInFrames={480}>
        <Audio
          src={staticFile("sfx/parte2-301am/stone-run.mp3")}
          volume={(f) =>
            interpolate(f, [0, 18, 440, 480], [0.0, 0.42, 0.42, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 5. Crujido de hielo congelando el río y el puente (14.5s = frame 870) */}
      <Sequence from={870} durationInFrames={360}>
        <Audio src={staticFile("sfx/parte2-301am/ice-crack.mp3")} volume={0.55} />
      </Sequence>

      {/* 6. Golpe seco al cerrar la puerta con tranca + ráfaga helada (23.8s = frame 1428) */}
      <Sequence from={1428} durationInFrames={270}>
        <Audio src={staticFile("sfx/parte2-301am/door-bar.mp3")} volume={0.75} />
      </Sequence>

      {/* 7. Clic metálico de la llave sobre la mesa (35.1s = frame 2106) */}
      <Sequence from={2106} durationInFrames={150}>
        <Audio src={staticFile("sfx/parte2-301am/key-click.mp3")} volume={0.68} />
      </Sequence>

      {/* 8. Campanada grave final en 55.05s (frame 3303) */}
      <Sequence from={3303} durationInFrames={177}>
        <Audio src={staticFile("sfx/parte2-301am/bell-toll.mp3")} volume={0.72} />
      </Sequence>

      {/* 9. Riser + golpe sub-grave (boom) en el cambio a 3:03 y corte brusco a negro (53.2s = frame 3192) */}
      <Sequence from={3192} durationInFrames={210}>
        <Audio src={staticFile("sfx/parte2-301am/boom-cierre.mp3")} volume={0.86} />
      </Sequence>
    </AbsoluteFill>
  );
};
