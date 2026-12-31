import React, { useMemo } from "react";
import { interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export interface WordTimestamp {
  w: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
}

export interface TimestampsFile {
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  paragraphs: Array<{
    paragraph: number;
    startSec: number;
    endSec: number;
    text: string;
    words: WordTimestamp[];
  }>;
}

export interface CaptionsOverlayProps {
  timestamps?: TimestampsFile | null;
  /** Posición vertical en porcentaje (default: 73% para tercio medio-bajo seguro) */
  topPercent?: number;
  /** Offset en segundos si la voz en off comienza después del segundo 0 */
  voiceStartOffsetSec?: number;
  /** Modo de subtítulos: "single" (1 palabra) o "retention" (bloques de 2-3 palabras con resaltado) */
  mode?: "single" | "retention";
  /** Palabras clave (en minúsculas sin puntuación) resaltadas en amarillo */
  highlightYellow?: string[];
  /** Palabras clave (en minúsculas sin puntuación) resaltadas en cian */
  highlightCyan?: string[];
  /** Palabras clave (en minúsculas sin puntuación) resaltadas en rojo */
  highlightRed?: string[];
}

interface WordChunk {
  words: WordTimestamp[];
  startSec: number;
  endSec: number;
}

const normalizeWord = (w: string) =>
  w
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

export const CaptionsOverlay: React.FC<CaptionsOverlayProps> = ({
  timestamps,
  topPercent = 73,
  voiceStartOffsetSec = 0,
  mode = "single",
  highlightYellow = [],
  highlightCyan = [],
  highlightRed = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const yellowSet = useMemo(() => new Set(highlightYellow.map(normalizeWord)), [highlightYellow]);
  const cyanSet = useMemo(() => new Set(highlightCyan.map(normalizeWord)), [highlightCyan]);
  const redSet = useMemo(() => new Set(highlightRed.map(normalizeWord)), [highlightRed]);

  const chunks = useMemo<WordChunk[]>(() => {
    if (!timestamps) return [];
    const result: WordChunk[] = [];
    for (const p of timestamps.paragraphs) {
      let buf: WordTimestamp[] = [];
      for (let i = 0; i < p.words.length; i++) {
        const w = p.words[i];
        buf.push(w);
        const endsSentence = /[.!?…]$/.test(w.w);
        const nextGap = i < p.words.length - 1 ? p.words[i + 1].startSec - w.endSec : 99;
        const charLen = buf.reduce((acc, item) => acc + item.w.length, 0);
        if (buf.length >= 3 || (buf.length >= 2 && charLen >= 13) || endsSentence || nextGap > 0.35) {
          result.push({
            words: buf,
            startSec: buf[0].startSec,
            endSec: buf[buf.length - 1].endSec,
          });
          buf = [];
        }
      }
      if (buf.length > 0) {
        result.push({
          words: buf,
          startSec: buf[0].startSec,
          endSec: buf[buf.length - 1].endSec,
        });
      }
    }
    return result;
  }, [timestamps]);

  if (!timestamps) return null;

  const t = frame / fps - voiceStartOffsetSec;
  if (t < 0) return null;

  if (mode === "single") {
    const allWords = timestamps.paragraphs.flatMap((p) => p.words);
    const active = allWords.find((w) => t >= w.startSec && t <= w.endSec + 0.08);
    if (!active) return null;

    return (
      <>
        <style>{`
          @font-face {
            font-family: 'MontserratExtra';
            font-weight: 800;
            src: url('${staticFile("fonts/montserrat-latin-800-normal.woff2")}') format('woff2');
          }
        `}</style>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${topPercent}%`,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: "'MontserratExtra', sans-serif",
              fontWeight: 800,
              fontSize: 102,
              lineHeight: 1,
              color: "#ffffff",
              WebkitTextStroke: "14px #1d1a24",
              paintOrder: "stroke fill",
              textShadow: "0 8px 0 rgba(29,26,36,0.45)",
              letterSpacing: "0.01em",
              padding: "8px 24px",
            }}
          >
            {active.w}
          </div>
        </div>
      </>
    );
  }

  // Modo retención: bloques de 2-3 palabras centrados, palabra activa con pop y keywords en amarillo/rojo
  const activeChunk = chunks.find((c) => t >= c.startSec - 0.03 && t <= c.endSec + 0.14);
  if (!activeChunk) return null;

  const chunkAge = Math.max(0, t - activeChunk.startSec);
  const chunkScale = interpolate(chunkAge, [0, 0.07, 0.14], [0.86, 1.05, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <style>{`
        @font-face {
          font-family: 'MontserratExtra';
          font-weight: 800;
          src: url('${staticFile("fonts/montserrat-latin-800-normal.woff2")}') format('woff2');
        }
      `}</style>
      <div
        style={{
          position: "absolute",
          left: 48,
          right: 48,
          top: `${topPercent}%`,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "14px 32px",
            transform: `scale(${chunkScale.toFixed(3)})`,
            textAlign: "center",
            maxWidth: 960,
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const norm = normalizeWord(word.w);
            const isSpoken = t >= word.startSec - 0.02 && t <= word.endSec + 0.08;
            const isRed = redSet.has(norm);
            const isCyan = cyanSet.has(norm);
            const isYellow = yellowSet.has(norm);

            let color = "#ffffff";
            if (isRed) color = "#ff3344";
            else if (isCyan) color = "#00eaff";
            else if (isYellow) color = "#ffd93b";
            else if (isSpoken) color = "#e0f7ff";

            const wordScale = isSpoken ? 1.12 : 1.0;

            return (
              <span
                key={`${word.startFrame}-${idx}`}
                style={{
                  fontFamily: "'MontserratExtra', sans-serif",
                  fontWeight: 800,
                  fontSize: isRed ? 80 : 72,
                  lineHeight: 1.12,
                  color,
                  WebkitTextStroke: "14px #0e0c14",
                  paintOrder: "stroke fill",
                  textShadow: isRed
                    ? "0 8px 22px rgba(255,30,45,0.55), 0 6px 0 rgba(10,8,14,0.85)"
                    : isCyan
                      ? "0 8px 22px rgba(0,234,255,0.5), 0 6px 0 rgba(10,8,14,0.85)"
                      : "0 6px 0 rgba(10,8,14,0.8)",
                  letterSpacing: "0.015em",
                  textTransform: "uppercase",
                  display: "inline-block",
                  transform: `scale(${wordScale})`,
                }}
              >
                {word.w}
              </span>
            );
          })}
        </div>
      </div>
    </>
  );
};
