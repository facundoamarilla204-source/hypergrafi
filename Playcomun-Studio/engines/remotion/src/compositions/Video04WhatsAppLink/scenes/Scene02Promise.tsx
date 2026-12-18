import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  CursorAnimation,
  DashedConnector,
  KineticWord,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
} from "../../../shared";

/**
 * Escena 02 — La promesa (0:05.90 – 0:12.50 | frames 177–375 | duration 198)
 * Micro-cortes:
 * - f0  (5.9s): Línea punteada violeta baja hacia botón minimalista "Escribir por WhatsApp"
 * - f36 (7.1s): CursorAnimation se desliza y toca el botón en f54 ("un solo botón")
 * - f64 (8.0s): Pop rápido y se abre un chat limpio ("abrir el chat directo")
 * - f110 (9.6s): KineticWord "Un solo / toque" + pill "Gratis · 10 seg"
 */
export const Scene02Promise: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const btnPop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: MOTION_SPRING.snappy,
  });

  // Click happens at local f54 (7.70s right on "botón")
  const clickPress =
    frame >= 52 && frame <= 62
      ? interpolate(frame, [52, 55, 62], [1, 0.93, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  // Chat card pops open right after click (f64)
  const chatOpen = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: MOTION_SPRING.snappy,
  });

  // 10s pill pops on "gratis en diez segundos" (~f118)
  const pillPop = spring({
    frame: Math.max(0, frame - 118),
    fps,
    config: MOTION_SPRING.snappy,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TUTORIAL_COLORS.white,
        paddingTop: REELS_SAFE_ZONES.top + 20,
        paddingBottom: REELS_SAFE_ZONES.bottom + 20,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Top Kinetic Typography */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <KineticWord
          primary="Un solo"
          accent="toque"
          primarySize={78}
          accentSize={86}
          delayFrames={4}
          accentDelayFrames={12}
        />

        <div
          style={{
            marginTop: 12,
            padding: "10px 26px",
            borderRadius: 999,
            backgroundColor: TUTORIAL_COLORS.lavender,
            border: `1.5px solid ${TUTORIAL_COLORS.primaryLight}`,
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 24,
            fontWeight: 700,
            color: TUTORIAL_COLORS.primary,
            opacity: pillPop,
            transform: `scale(${interpolate(pillPop, [0, 1], [0.85, 1])})`,
          }}
        >
          Gratis · En 10 segundos
        </div>
      </div>

      {/* Center Stage: Dashed line -> Phone CTA Button -> Chat pops open */}
      <div
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Incoming dashed violet connector from top */}
        <DashedConnector
          idSuffix="s2-top-to-btn"
          width={240}
          height={92}
          d="M 120 4 C 120 46, 70 46, 120 88"
          color={TUTORIAL_COLORS.primary}
          strokeWidth={3.5}
          delayFrames={0}
          durationFrames={18}
          startDot={{ x: 120, y: 4 }}
          endDot={{ x: 120, y: 88 }}
        />

        {/* Minimalist Mobile CTA Button */}
        <div
          style={{
            position: "relative",
            marginTop: 8,
            padding: "26px 46px",
            borderRadius: 26,
            backgroundColor: frame >= 54 ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.text,
            color: TUTORIAL_COLORS.white,
            boxShadow:
              frame >= 54
                ? "0 24px 56px rgba(124, 58, 237, 0.34)"
                : "0 20px 44px rgba(17, 17, 17, 0.18)",
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            opacity: btnPop,
            transform: `scale(${interpolate(btnPop, [0, 1], [0.84, 1]) * clickPress})`,
          }}
        >
          {/* Linear WhatsApp / Chat Bubble Icon */}
          <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
            <path
              d="M16 4C9.37 4 4 9.02 4 15.2C4 18.08 5.18 20.7 7.12 22.68L5.8 28L11.4 26.15C12.82 26.6 14.38 26.85 16 26.85C22.63 26.85 28 21.82 28 15.65C28 9.48 22.63 4 16 4Z"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M12.2 12.2C12.5 11.7 13.1 11.7 13.5 12.1L14.5 13.5C14.7 13.8 14.6 14.3 14.3 14.6L13.7 15.1C14.3 16.4 15.4 17.5 16.7 18.1L17.2 17.5C17.5 17.2 18 17.1 18.3 17.3L19.7 18.3C20.1 18.6 20.1 19.2 19.7 19.6C18.8 20.5 17.2 20.6 15.6 19.8C13.6 18.8 12.1 17.1 11.4 15.2C10.9 13.8 11.3 12.8 12.2 12.2Z"
              stroke="#FFFFFF"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 36,
              fontWeight: 700,
              letterSpacing: "-0.015em",
            }}
          >
            Escribir por WhatsApp
          </span>
        </div>

        {/* Connector from button down to instant chat window */}
        {frame >= 60 ? (
          <DashedConnector
            idSuffix="s2-btn-to-chat"
            width={160}
            height={68}
            d="M 80 4 C 80 34, 118 34, 80 64"
            color={TUTORIAL_COLORS.primaryLight}
            strokeWidth={3.2}
            delayFrames={60}
            durationFrames={14}
            endDot={{ x: 80, y: 64 }}
          />
        ) : (
          <div style={{ height: 68 }} />
        )}

        {/* Clean Instant Chat Card */}
        <div
          style={{
            width: "100%",
            maxWidth: 740,
            borderRadius: 30,
            backgroundColor: TUTORIAL_COLORS.lavender,
            border: `2px solid ${TUTORIAL_COLORS.border}`,
            boxShadow: "0 24px 60px rgba(124, 58, 237, 0.12)",
            overflow: "hidden",
            opacity: chatOpen,
            transform: `translateY(${interpolate(chatOpen, [0, 1], [36, 0])}px) scale(${interpolate(
              chatOpen,
              [0, 1],
              [0.9, 1]
            )})`,
          }}
        >
          {/* Chat Header */}
          <div
            style={{
              padding: "20px 28px",
              backgroundColor: TUTORIAL_COLORS.white,
              borderBottom: `1.5px solid ${TUTORIAL_COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 999,
                  backgroundColor: TUTORIAL_COLORS.primary,
                  color: TUTORIAL_COLORS.white,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TUTORIAL_FONTS.display,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                TN
              </div>
              <div>
                <div
                  style={{
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 24,
                    fontWeight: 700,
                    color: TUTORIAL_COLORS.text,
                  }}
                >
                  Tu Negocio
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 18,
                    fontWeight: 500,
                    color: TUTORIAL_COLORS.primary,
                  }}
                >
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: 99,
                      backgroundColor: TUTORIAL_COLORS.primary,
                    }}
                  />
                  Chat directo abierto
                </div>
              </div>
            </div>

            <div
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: TUTORIAL_COLORS.lavender,
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 17,
                fontWeight: 700,
                color: TUTORIAL_COLORS.primary,
              }}
            >
              Sin agendar ✓
            </div>
          </div>

          {/* Chat Body */}
          <div style={{ padding: "28px 28px 32px", display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                alignSelf: "flex-end",
                padding: "18px 24px",
                borderRadius: "22px 22px 6px 22px",
                backgroundColor: TUTORIAL_COLORS.white,
                border: `1.5px solid ${TUTORIAL_COLORS.primaryLight}`,
                boxShadow: "0 10px 26px rgba(124, 58, 237, 0.08)",
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 25,
                fontWeight: 600,
                color: TUTORIAL_COLORS.text,
              }}
            >
              ¡Hola! Quiero consultar por sus productos 👋
            </div>
          </div>
        </div>

        {/* Cursor gliding to click "Escribir por WhatsApp" at local frame 54 */}
        <CursorAnimation
          size={44}
          waypoints={[
            { frame: 26, x: 740, y: 310 },
            { frame: 50, x: 520, y: 150 },
            { frame: 54, x: 520, y: 150, click: true },
            { frame: 76, x: 640, y: 210 },
          ]}
        />
      </div>

      <div style={{ height: 16 }} />
    </AbsoluteFill>
  );
};
