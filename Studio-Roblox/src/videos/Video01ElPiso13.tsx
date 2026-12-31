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
import rawTimestamps from "../../data/el-piso-13-timestamps.json";

const timestamps = rawTimestamps as TimestampsFile;

export const VIDEO01_PISO13_CONFIG = {
  id: "video01-el-piso-13",
  fps: 60,
  totalFrames: 2940, // 49.0 segundos @ 60fps
  voOffsetSec: 0.6,
};

const HIGHLIGHT_RED = [
  "trece",
  "salgas",
  "nadie",
  "helado",
  "mismo",
  "reflejo",
  "cara",
  "arriba",
];

const HIGHLIGHT_YELLOW = [
  "roblox",
  "ascensor",
  "quince",
  "tres",
  "manana",
  "boton",
  "lucas",
  "telefono",
  "departamento",
  "puerta",
  "computadora",
  "vidriera",
];

export const Video01ElPiso13: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Texto inicial de impacto (0:01 - 0:04): "EL PISO 13 NO EXISTE"
  const titleVisible = t >= 0.85 && t <= 4.15;
  const titleOpacity = interpolate(t, [0.85, 1.15, 3.75, 4.15], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleScale = interpolate(t, [0.85, 1.05, 1.25], [1.22, 0.96, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Texto sutil de cierre arriba (últimos ~2.6s antes del corte a negro en 48.2s)
  const outroVisible = t >= 45.4 && t < 48.2;
  const outroOpacity = interpolate(t, [45.4, 46.0, 48.0, 48.2], [0, 0.92, 0.92, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Corte a negro en 48.2s
  const isBlackout = t >= 48.2;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070d" }}>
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

      {/* Escena 3D determinística de 5 actos (Three.js estilo Roblox) */}
      <Scene3DFrame slug="el-piso-13" background="#05070d" />

      {/* Texto en pantalla Escena 1 (0:01 - 0:04): "EL PISO 13 NO EXISTE" */}
      {titleVisible && (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            top: "20%",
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
              fontSize: 92,
              lineHeight: 1.02,
              textAlign: "center",
              color: "#ffffff",
              WebkitTextStroke: "14px #0c0a12",
              paintOrder: "stroke fill",
              textShadow: "0 12px 36px rgba(255, 28, 44, 0.55)",
              letterSpacing: "0.03em",
            }}
          >
            EL PISO <span style={{ color: "#ff3040" }}>13</span>
            <br />
            NO EXISTE
          </div>
        </div>
      )}

      {/* Cierre: texto sutil arriba durante zoom lento al reflejo sin rostro */}
      {outroVisible && (
        <div
          style={{
            position: "absolute",
            left: 60,
            right: 60,
            top: "14%",
            display: "flex",
            justifyContent: "center",
            opacity: outroOpacity,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: "'InterSemi', sans-serif",
              fontWeight: 600,
              fontSize: 40,
              color: "rgba(240, 244, 255, 0.92)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              background: "rgba(8, 12, 24, 0.58)",
              border: "1px solid rgba(180, 205, 255, 0.28)",
              borderRadius: 999,
              padding: "14px 36px",
              boxShadow: "0 8px 28px rgba(0,0,0,0.45)",
            }}
          >
            Seguime para más historias
          </div>
        </div>
      )}

      {/* Subtítulos dinámicos estilo retención (bloques 2-3 palabras, amarillo/rojo en keywords) */}
      {!isBlackout && (
        <CaptionsOverlay
          timestamps={timestamps}
          topPercent={73}
          voiceStartOffsetSec={VIDEO01_PISO13_CONFIG.voOffsetSec}
          mode="retention"
          highlightYellow={HIGHLIGHT_YELLOW}
          highlightRed={HIGHLIGHT_RED}
        />
      )}

      {/* ==================== DISEÑO SONORO ==================== */}

      {/* 1. Voz en off ElevenLabs (inicia en 0.60s = frame 36) */}
      <Sequence from={36}>
        <Audio src={staticFile("audio/el-piso-13/voiceover.mp3")} volume={1.0} />
      </Sequence>

      {/* 2. Música de fondo minimalista de suspenso (-22 dB ≈ 0.08) hasta corte a negro */}
      <Sequence from={0} durationInFrames={2892}>
        <Audio
          src={staticFile("audio/el-piso-13/bgm.mp3")}
          loop
          volume={(f) =>
            interpolate(f, [0, 45, 2860, 2892], [0.0, 0.08, 0.08, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 3. Lluvia nocturna al inicio (Escena 1: 0.0s - 9.7s) */}
      <Sequence from={0} durationInFrames={582}>
        <Audio
          src={staticFile("sfx/el-piso-13/rain.mp3")}
          loop
          volume={(f) =>
            interpolate(f, [0, 30, 520, 582], [0.0, 0.22, 0.22, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 4. Ding metálico del ascensor al llegar al piso 13 (22.9s = frame 1374) */}
      <Sequence from={1374} durationInFrames={120}>
        <Audio src={staticFile("sfx/el-piso-13/elevator-ding.mp3")} volume={0.62} />
      </Sequence>

      {/* 5. Zumbido eléctrico de tubo fluorescente parpadeando (23.2s - 39.0s) */}
      <Sequence from={1392} durationInFrames={948}>
        <Audio
          src={staticFile("sfx/el-piso-13/fluorescent-hum.mp3")}
          loop
          volume={(f) =>
            interpolate(f, [0, 35, 910, 948], [0.0, 0.14, 0.14, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 6. Pasos sobre piso de cerámica en el pasillo silencioso (Escena 4: 26.7s - 29.7s) */}
      <Sequence from={1602} durationInFrames={180}>
        <Audio
          src={staticFile("sfx/el-piso-13/footsteps.mp3")}
          volume={(f) =>
            interpolate(f, [0, 15, 155, 180], [0.0, 0.36, 0.36, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 7. Cierre rápido de puertas metálicas del ascensor (Escena 5A: 38.05s = frame 2283) */}
      <Sequence from={2283} durationInFrames={150}>
        <Audio src={staticFile("sfx/el-piso-13/elevator-close.mp3")} volume={0.68} />
      </Sequence>

      {/* 8. Lluvia nocturna al volver a la calle (Escena 5B: 39.2s - 48.2s) */}
      <Sequence from={2352} durationInFrames={540}>
        <Audio
          src={staticFile("sfx/el-piso-13/rain.mp3")}
          loop
          volume={(f) =>
            interpolate(f, [0, 24, 520, 540], [0.0, 0.2, 0.2, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 9. Riser + golpe seco sub-grave (boom) en el giro final y corte a negro (44.8s - 48.8s) */}
      <Sequence from={2688} durationInFrames={240}>
        <Audio src={staticFile("sfx/el-piso-13/riser-boom.mp3")} volume={0.85} />
      </Sequence>
    </AbsoluteFill>
  );
};
