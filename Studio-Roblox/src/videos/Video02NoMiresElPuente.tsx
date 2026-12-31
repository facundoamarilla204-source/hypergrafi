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
import rawTimestamps from "../../data/no-mires-el-puente-timestamps.json";

const timestamps = rawTimestamps as TimestampsFile;

export const VIDEO02_PUENTE_CONFIG = {
  id: "video02-no-mires-el-puente",
  fps: 60,
  totalFrames: 3600, // 60.0 segundos @ 60fps
  voOffsetSec: 0.6,
};

const HIGHLIGHT_CYAN = [
  "roblox",
  "campana",
  "torre",
  "tres",
  "reloj",
  "fogata",
  "espada",
  "puente",
  "fuego",
  "mano",
  "puertas",
];

const HIGHLIGHT_RED = [
  "nunca",
  "mires",
  "apagaron",
  "sombra",
  "atacarme",
  "peligro",
  "abiertas",
];

export const Video02NoMiresElPuente: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Texto en pantalla Escena 1 (0.7s - 4.4s): "3:00 AM — NO MIRES EL PUENTE"
  const titleVisible = t >= 0.7 && t <= 4.4;
  const titleOpacity = interpolate(t, [0.7, 1.0, 4.0, 4.4], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleScale = interpolate(t, [0.7, 0.92, 1.12], [1.2, 0.97, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Corte brusco a negro en 57.6s -> Texto final: "PARTE 2 PRONTO • SEGUIME"
  const isBlackout = t >= 57.6;
  const outroOpacity = interpolate(t, [57.7, 58.05, 59.8, 60.0], [0, 1, 1, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroScale = interpolate(t, [57.7, 58.0], [0.9, 1.0], {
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

      {/* Escena 3D determinística de 6 actos (Three.js estilo Roblox - Blox Nocturno) */}
      <Scene3DFrame slug="no-mires-el-puente" background="#040812" />

      {/* Texto en pantalla Escena 1: "3:00 AM — NO MIRES EL PUENTE" */}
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
              fontSize: 64,
              color: "#00eaff",
              letterSpacing: "0.14em",
              WebkitTextStroke: "10px #060a14",
              paintOrder: "stroke fill",
              textShadow: "0 0 28px rgba(0, 234, 255, 0.7)",
              marginBottom: 10,
            }}
          >
            3:00 AM
          </div>
          <div
            style={{
              fontFamily: "'MontserratExtra', sans-serif",
              fontWeight: 800,
              fontSize: 82,
              lineHeight: 1.04,
              textAlign: "center",
              color: "#ffffff",
              WebkitTextStroke: "14px #060a14",
              paintOrder: "stroke fill",
              textShadow: "0 12px 34px rgba(255, 34, 52, 0.55)",
              letterSpacing: "0.025em",
            }}
          >
            NO MIRES <span style={{ color: "#ff3344" }}>EL PUENTE</span>
          </div>
        </div>
      )}

      {/* Subtítulos dinámicos estilo retención (cian y rojo en palabras clave) */}
      {!isBlackout && (
        <CaptionsOverlay
          timestamps={timestamps}
          topPercent={73}
          voiceStartOffsetSec={VIDEO02_PUENTE_CONFIG.voOffsetSec}
          mode="retention"
          highlightCyan={HIGHLIGHT_CYAN}
          highlightRed={HIGHLIGHT_RED}
        />
      )}

      {/* Corte brusco a negro + texto final de cierre (57.6s - 60.0s) */}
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
              PARTE 2 <span style={{ color: "#00eaff" }}>PRONTO</span>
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

      {/* 1. Voz en off ElevenLabs (inicia en 0.60s = frame 36) */}
      <Sequence from={36}>
        <Audio src={staticFile("audio/no-mires-el-puente/voiceover.mp3")} volume={1.0} />
      </Sequence>

      {/* 2. Música de fondo suspenso minimalista (-20 dB ≈ 0.10) hasta corte a negro */}
      <Sequence from={0} durationInFrames={3456}>
        <Audio
          src={staticFile("audio/no-mires-el-puente/bgm.mp3")}
          loop
          volume={(f) =>
            interpolate(f, [0, 45, 3420, 3456], [0.0, 0.1, 0.1, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 3. Grillos y viento nocturno al inicio (0.0s - 24.8s, cae cuando suena la campana) */}
      <Sequence from={0} durationInFrames={1488}>
        <Audio
          src={staticFile("sfx/no-mires-el-puente/night-crickets.mp3")}
          loop
          volume={(f) =>
            interpolate(f, [0, 36, 1410, 1488], [0.0, 0.18, 0.16, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 4. Crepitar de fogata en la plaza (0.0s - 42.2s, sutil de fondo) */}
      <Sequence from={0} durationInFrames={2532}>
        <Audio
          src={staticFile("sfx/no-mires-el-puente/campfire.mp3")}
          loop
          volume={(f) =>
            interpolate(f, [0, 40, 2460, 2532], [0.0, 0.14, 0.14, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 5. Primera campanada metálica profunda con eco en 24.85s (frame 1491) */}
      <Sequence from={1491} durationInFrames={300}>
        <Audio src={staticFile("sfx/no-mires-el-puente/bell-toll.mp3")} volume={0.78} />
      </Sequence>

      {/* 6. Zumbido suave al encender la espada de energía cian en 32.90s (frame 1974) */}
      <Sequence from={1974} durationInFrames={180}>
        <Audio src={staticFile("sfx/no-mires-el-puente/sword-ignite.mp3")} volume={0.62} />
      </Sequence>

      {/* 7. Pasos lentos sobre el puente de madera (35.6s - 41.6s = frame 2136, 360 frames) */}
      <Sequence from={2136} durationInFrames={360}>
        <Audio
          src={staticFile("sfx/no-mires-el-puente/wood-steps.mp3")}
          volume={(f) =>
            interpolate(f, [0, 18, 320, 360], [0.0, 0.42, 0.42, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* 8. Segunda campanada metálica al cierre en 57.45s (frame 3447) */}
      <Sequence from={3447} durationInFrames={153}>
        <Audio src={staticFile("sfx/no-mires-el-puente/bell-toll.mp3")} volume={0.72} />
      </Sequence>

      {/* 9. Riser + golpe sub-grave (boom) en el cierre y corte brusco a negro (55.6s - 59.1s) */}
      <Sequence from={3336} durationInFrames={210}>
        <Audio src={staticFile("sfx/no-mires-el-puente/boom-cierre.mp3")} volume={0.86} />
      </Sequence>
    </AbsoluteFill>
  );
};
