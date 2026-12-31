import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type TextVariant = "impact" | "card" | "whisper" | "comic";
export type TextPosition = "top" | "center" | "bottom";

export interface OnScreenTextProps {
  /** Texto breve en pantalla (idealmente 1 a 4 palabras, sin narración) */
  text: string;
  /** Subtexto opcional muy breve (ej. una hora o etiqueta) */
  subtext?: string;
  /** Estilo visual del cartel */
  variant?: TextVariant;
  /** Posición vertical respetando zonas seguras */
  position?: TextPosition;
  /** Color principal del texto */
  color?: string;
  /** Color de fondo (para variante "card") */
  cardBg?: string;
  /** Duración total del Sequence en frames (para fade-out limpio al final) */
  durationInFrames?: number;
}

/**
 * Carteles y textos breves en pantalla para narrativa 100% visual (sin voz en off).
 */
export const OnScreenText: React.FC<OnScreenTextProps> = ({
  text,
  subtext,
  variant = "impact",
  position = "top",
  color = "#ffffff",
  cardBg = "#1c1424",
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.7 },
  });

  const fadeOut =
    durationInFrames && durationInFrames > 10
      ? interpolate(
          frame,
          [durationInFrames - 8, durationInFrames],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 1;

  const scale = interpolate(pop, [0, 1], [0.65, 1]);
  const translateY = interpolate(pop, [0, 1], [24, 0]);

  const verticalStyle: React.CSSProperties =
    position === "top"
      ? { top: "14%" }
      : position === "bottom"
        ? { bottom: "16%" }
        : { top: "50%", transform: "translateY(-50%)" };

  const fontSize =
    variant === "impact"
      ? 92
      : variant === "comic"
        ? 84
        : variant === "card"
          ? 64
          : 52;

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: fadeOut,
        ...verticalStyle,
      }}
    >
      <div
        style={{
          transform: `translateY(${translateY}px) scale(${scale}) rotate(${
            variant === "comic" ? -4 : 0
          }deg)`,
          background: variant === "card" ? cardBg : "transparent",
          border: variant === "card" ? "6px solid #1c1424" : "none",
          borderRadius: variant === "card" ? 26 : 0,
          padding: variant === "card" ? "20px 42px" : 0,
          boxShadow:
            variant === "card" ? "0 12px 0 rgba(28, 20, 36, 0.9)" : "none",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "'Nunito', system-ui, sans-serif",
            fontWeight: 900,
            fontSize,
            lineHeight: 1.05,
            letterSpacing: variant === "impact" ? "0.02em" : "0.01em",
            color,
            WebkitTextStroke:
              variant === "whisper" ? "6px #1c1424" : "12px #1c1424",
            paintOrder: "stroke fill",
            textShadow:
              variant === "whisper"
                ? "0 4px 14px rgba(0,0,0,0.45)"
                : "0 8px 0 rgba(28, 20, 36, 0.85)",
          }}
        >
          {text}
        </div>
        {subtext && (
          <div
            style={{
              marginTop: 10,
              fontFamily: "'Nunito', system-ui, sans-serif",
              fontWeight: 800,
              fontSize: 34,
              color: "#ffd43b",
              WebkitTextStroke: "7px #1c1424",
              paintOrder: "stroke fill",
            }}
          >
            {subtext}
          </div>
        )}
      </div>
    </div>
  );
};
