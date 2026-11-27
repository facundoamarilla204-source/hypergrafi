import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadWorkSans } from "@remotion/google-fonts/WorkSans";

const { fontFamily: FONT_DISPLAY } = loadJakarta("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const { fontFamily: FONT_BODY } = loadWorkSans("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);

const COLORS = {
  bg: "#FFFFFF",
  violet: "#7C3AED",
  lavender: "#F5F3FF",
  border: "#DDD6FE",
  text: "#111111",
  muted: "#4B5563",
};

const PILLARS = [
  {
    title: "Diseño",
    sub: "Identidad clara en Light Mode",
    delay: 8,
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect x="6" y="6" width="14" height="14" rx="4" stroke="#FFFFFF" strokeWidth="3.5" />
        <circle cx="31" cy="13" r="7" stroke="#FFFFFF" strokeWidth="3.5" />
        <path
          d="M6 34L17 24L27 34L38 22"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Tecnología",
    sub: "Motores modulares reproducibles",
    delay: 17,
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <path
          d="M15 14L7 22L15 30M29 14L37 22L29 30M24 10L20 34"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Automatización",
    sub: "Render y control de calidad guiado",
    delay: 26,
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="22" r="7" stroke="#FFFFFF" strokeWidth="3.5" />
        <path
          d="M22 6V11M22 33V38M6 22H11M33 22H38M11 11L15 15M29 29L33 33M33 11L29 15M15 29L11 33"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

/**
 * Prueba técnica mínima equivalente en Remotion (1080x1920, 30 FPS, 8s = 240 frames).
 */
export const SmokeTest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Escena 1: 0 - 75f (0 - 2.5s)
  const s1In = spring({ frame, fps, config: { damping: 22, stiffness: 130 } });
  const s1Exit = interpolate(frame, [63, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const barScale = interpolate(frame, [16, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Transición wipe: 68 - 83f
  const wipeScale = interpolate(frame, [68, 75, 83], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Escena 2: 75 - 165f (2.5 - 5.5s)
  const s2Local = Math.max(0, frame - 75);
  const s2Exit = interpolate(frame, [153, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Escena 3: 165 - 240f (5.5 - 8.0s)
  const s3Local = Math.max(0, frame - 165);
  const s3Spring = spring({
    frame: s3Local,
    fps,
    config: { damping: 22, stiffness: 120 },
  });
  const s3Zoom = interpolate(s3Local, [30, 75], [1, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Audio src={staticFile("smoke-audio.wav")} />

      {/* ESCENA 1: 0 - 2.5s */}
      <Sequence from={0} durationInFrames={76}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "160px 88px",
            opacity: 1 - s1Exit,
            transform: `translateY(${-32 * s1Exit}px)`,
          }}
        >
          <div
            style={{
              padding: "12px 28px",
              borderRadius: 999,
              backgroundColor: COLORS.lavender,
              color: COLORS.violet,
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 36,
              opacity: s1In,
              transform: `translateY(${interpolate(s1In, [0, 1], [24, 0])}px)`,
            }}
          >
            Prueba Técnica · Remotion
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: FONT_DISPLAY,
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 1.06,
              textAlign: "center",
              color: COLORS.text,
              opacity: s1In,
              transform: `translateY(${interpolate(s1In, [0, 1], [40, 0])}px) scale(${interpolate(s1In, [0, 1], [0.95, 1])})`,
            }}
          >
            Playcomun Studio
          </h1>

          <div
            style={{
              width: 180,
              height: 10,
              borderRadius: 999,
              backgroundColor: COLORS.violet,
              marginTop: 40,
              transform: `scaleX(${barScale})`,
            }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* TRANSICIÓN SIMPLE */}
      {frame >= 68 && frame <= 83 && (
        <AbsoluteFill style={{ justifyContent: "center", pointerEvents: "none" }}>
          <div
            style={{
              width: "100%",
              height: 8,
              backgroundColor: COLORS.violet,
              transform: `scaleX(${wipeScale})`,
              transformOrigin: frame <= 75 ? "left" : "right",
            }}
          />
        </AbsoluteFill>
      )}

      {/* ESCENA 2: 2.5 - 5.5s */}
      <Sequence from={75} durationInFrames={91}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "160px 88px",
            opacity: 1 - s2Exit,
            transform: `translateY(${-24 * s2Exit}px)`,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 820,
              display: "flex",
              flexDirection: "column",
              gap: 36,
              alignItems: "center",
            }}
          >
            <h2
              style={{
                margin: "0 0 12px 0",
                fontFamily: FONT_DISPLAY,
                fontSize: 54,
                fontWeight: 700,
                color: COLORS.text,
                textAlign: "center",
              }}
            >
              Pilares del sistema
            </h2>

            {PILLARS.map((item) => {
              const p = spring({
                frame: Math.max(0, s2Local - item.delay),
                fps,
                config: { damping: 20, stiffness: 140 },
              });
              return (
                <div
                  key={item.title}
                  style={{
                    width: "100%",
                    padding: "40px 44px",
                    borderRadius: 28,
                    backgroundColor: COLORS.lavender,
                    border: `2px solid ${COLORS.border}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 32,
                    opacity: p,
                    transform: `translateX(${interpolate(p, [0, 1], [-48, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: 20,
                      backgroundColor: COLORS.violet,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: FONT_DISPLAY,
                        fontSize: 40,
                        fontWeight: 700,
                        color: COLORS.text,
                      }}
                    >
                      {item.title}
                    </p>
                    <p
                      style={{
                        margin: "8px 0 0 0",
                        fontFamily: FONT_BODY,
                        fontSize: 26,
                        fontWeight: 500,
                        color: COLORS.muted,
                      }}
                    >
                      {item.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ESCENA 3: 5.5 - 8.0s */}
      <Sequence from={165} durationInFrames={75}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "160px 88px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: s3Spring,
              transform: `scale(${interpolate(s3Spring, [0, 1], [0.94, 1]) * s3Zoom})`,
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 28,
                backgroundColor: COLORS.violet,
                marginBottom: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <polygon points="18,12 38,24 18,36" fill="#FFFFFF" />
              </svg>
            </div>
            <h2
              style={{
                margin: 0,
                fontFamily: FONT_DISPLAY,
                fontSize: 74,
                fontWeight: 800,
                lineHeight: 1.12,
                textAlign: "center",
                color: COLORS.text,
                maxWidth: 860,
              }}
            >
              Sistema de producción audiovisual
            </h2>
            <p
              style={{
                margin: "32px 0 0 0",
                fontFamily: FONT_BODY,
                fontSize: 30,
                fontWeight: 600,
                color: COLORS.violet,
                letterSpacing: "0.04em",
              }}
            >
              Playcomun · Fase 5.2
            </p>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
