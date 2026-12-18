import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DashedConnector,
  KineticWord,
  MOTION_EASE,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
} from "../../../shared";

/**
 * Escena 01 — El problema y el gancho (0:00.0 – 0:05.90 | frames 0–177)
 * Micro-cortes:
 * - f0  (0.0s): Ícono lineal de contacto/chat entra con spring pop
 * - f46 (1.5s): Línea curva punteada conecta al globo "Agendame y escribime"
 * - f122 (4.1s): Tachado diagonal violeta #7C3AED + ícono reloj/duda ("estás perdiendo ventas")
 * - f132 (4.4s): Tipografía cinética "Dejá de decir / agendame"
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1: Contact/chat icon pop (f0)
  const iconPop = spring({
    frame,
    fps,
    config: MOTION_SPRING.snappy,
  });

  // Beat 2: Speech bubble pops in on "'agendame'" (~1.6s = f48)
  const bubblePop = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: MOTION_SPRING.snappy,
  });

  // Beat 3: Diagonal violet strike on "estás perdiendo ventas" (~4.2s = f126)
  const strikeProgress = interpolate(frame, [120, 136], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  // Subtle shake on the struck bubble when slashed
  const bubbleShake =
    frame >= 120 && frame <= 138
      ? Math.sin((frame - 120) * 1.4) * interpolate(frame, [120, 138], [6, 0])
      : 0;

  const bubbleDim = interpolate(frame, [122, 138], [1, 0.52], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Doubt/clock badge pops in with the strike
  const doubtPop = spring({
    frame: Math.max(0, frame - 126),
    fps,
    config: { damping: 15, stiffness: 280, mass: 0.75 },
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${TUTORIAL_COLORS.white} 0%, ${TUTORIAL_COLORS.lavender} 100%)`,
        paddingTop: REELS_SAFE_ZONES.top + 30,
        paddingBottom: REELS_SAFE_ZONES.bottom + 20,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Top kinetic punchline */}
      <div style={{ width: "100%", display: "flex", justifyContent: "center", marginTop: 24 }}>
        <KineticWord
          primary="Dejá de decir"
          accent="agendame"
          primarySize={74}
          accentSize={82}
          delayFrames={10}
          accentDelayFrames={36}
        />
      </div>

      {/* Center visual focus: Linear Contact Icon -> Dashed Curve -> Speech Bubble + Diagonal Strike */}
      <div
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        {/* Linear Contact / Phonebook Icon */}
        <div
          style={{
            width: 146,
            height: 146,
            borderRadius: 38,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2.5px solid ${TUTORIAL_COLORS.border}`,
            boxShadow: "0 20px 50px rgba(124, 58, 237, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: iconPop,
            transform: `scale(${interpolate(iconPop, [0, 1], [0.72, 1])}) translateY(${interpolate(
              iconPop,
              [0, 1],
              [20, 0]
            )}px)`,
          }}
        >
          <svg width="74" height="74" viewBox="0 0 48 48" fill="none">
            <rect
              x="9"
              y="6"
              width="30"
              height="36"
              rx="6"
              stroke={TUTORIAL_COLORS.text}
              strokeWidth="2.8"
            />
            <circle cx="24" cy="19" r="5.5" stroke={TUTORIAL_COLORS.primary} strokeWidth="2.8" />
            <path
              d="M15.5 33.5C16.8 29.2 20 27 24 27C28 27 31.2 29.2 32.5 33.5"
              stroke={TUTORIAL_COLORS.text}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path d="M6 15H11M6 24H11M6 33H11" stroke={TUTORIAL_COLORS.primaryLight} strokeWidth="2.8" strokeLinecap="round" />
          </svg>
        </div>

        {/* Animated Curved Dashed Connector */}
        <DashedConnector
          idSuffix="s1-contact-to-bubble"
          width={220}
          height={96}
          d="M 110 8 C 110 48, 175 42, 110 88"
          color={TUTORIAL_COLORS.primaryLight}
          strokeWidth={3.5}
          delayFrames={30}
          durationFrames={18}
          startDot={{ x: 110, y: 8 }}
          endDot={{ x: 110, y: 88 }}
        />

        {/* Speech Bubble: "Agendame y escribime" + Diagonal Strike */}
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 780,
            opacity: bubblePop,
            transform: `translateX(${bubbleShake}px) scale(${interpolate(
              bubblePop,
              [0, 1],
              [0.84, 1]
            )})`,
          }}
        >
          <div
            style={{
              position: "relative",
              padding: "42px 46px",
              borderRadius: 34,
              backgroundColor: TUTORIAL_COLORS.white,
              border: `2.5px solid ${
                strikeProgress > 0.1 ? TUTORIAL_COLORS.primaryLight : TUTORIAL_COLORS.border
              }`,
              boxShadow: "0 24px 60px rgba(17, 17, 17, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              opacity: bubbleDim,
            }}
          >
            {/* Chat icon */}
            <svg width="48" height="48" viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0 }}>
              <path
                d="M18 5C10.82 5 5 10.15 5 16.5C5 19.6 6.4 22.4 8.6 24.4L7 31L13.8 27.6C15.1 27.88 16.52 28 18 28C25.18 28 31 22.85 31 16.5C31 10.15 25.18 5 18 5Z"
                stroke={TUTORIAL_COLORS.text}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <circle cx="13" cy="16.5" r="1.8" fill={TUTORIAL_COLORS.text} />
              <circle cx="18" cy="16.5" r="1.8" fill={TUTORIAL_COLORS.text} />
              <circle cx="23" cy="16.5" r="1.8" fill={TUTORIAL_COLORS.text} />
            </svg>

            <span
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 44,
                fontWeight: 700,
                color: TUTORIAL_COLORS.text,
                letterSpacing: "-0.02em",
              }}
            >
              “Agendame y escribime”
            </span>
          </div>

          {/* Diagonal Violet Strike Overlay */}
          {strikeProgress > 0.01 ? (
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 780 140"
              preserveAspectRatio="none"
              style={{
                position: "absolute",
                inset: 0,
                overflow: "visible",
                pointerEvents: "none",
              }}
            >
              <path
                d="M 28 128 L 752 12"
                stroke={TUTORIAL_COLORS.primary}
                strokeWidth="12"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - strikeProgress}
              />
            </svg>
          ) : null}

          {/* Doubt / Clock Lost-Sales Pill */}
          <div
            style={{
              position: "absolute",
              right: 20,
              bottom: -48,
              padding: "14px 26px",
              borderRadius: 999,
              backgroundColor: TUTORIAL_COLORS.text,
              color: TUTORIAL_COLORS.white,
              boxShadow: "0 18px 40px rgba(17, 17, 17, 0.22)",
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              opacity: doubtPop,
              transform: `scale(${interpolate(doubtPop, [0, 1], [0.7, 1])}) translateY(${interpolate(
                doubtPop,
                [0, 1],
                [16, 0]
              )}px)`,
            }}
          >
            {/* Linear Clock Icon */}
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9.5" stroke={TUTORIAL_COLORS.primaryLight} strokeWidth="2.2" />
              <path
                d="M12 7.5V12L15 14"
                stroke={TUTORIAL_COLORS.white}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: "-0.01em",
              }}
            >
              Fricción = ventas perdidas
            </span>
          </div>
        </div>
      </div>

      {/* Bottom spacer for clean safe-zone balance */}
      <div style={{ height: 24 }} />
    </AbsoluteFill>
  );
};
