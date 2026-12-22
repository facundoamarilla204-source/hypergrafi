import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  LIGHT_PALETTE,
  LightPlaycomunBackdrop,
  MetricCounter,
  TopPill,
} from "../components/LightPrimitives";

/**
 * Escena 1 (0:00–0:04.83, frames 0–145) — Gancho con contador (GIMNASIOS)
 */
export const Scene1HookCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const iconPop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
  });

  const subPop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 18, stiffness: 190, mass: 0.8 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 17, stiffness: 205, mass: 0.75 },
  });

  return (
    <AbsoluteFill>
      <LightPlaycomunBackdrop />
      <TopPill label="GIMNASIOS" delayFrames={0} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 80px 120px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 34,
            width: "100%",
          }}
        >
          {/* Ícono lineal de gimnasio en #111111 sobre superficie #F5F3FF */}
          <div
            style={{
              width: 116,
              height: 116,
              borderRadius: 28,
              backgroundColor: LIGHT_PALETTE.surface,
              border: `2px solid ${LIGHT_PALETTE.borderStrong}`,
              boxShadow: LIGHT_PALETTE.shadowCard,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: iconPop,
              transform: `scale(${interpolate(iconPop, [0, 1], [0.84, 1])})`,
            }}
          >
            <svg width="62" height="62" viewBox="0 0 64 64" fill="none">
              <path
                d="M12 24V40M19 18V46M45 18V46M52 24V40M19 32H45M6 28V36M58 28V36"
                stroke="#111111"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Contador principal */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 600,
                fontSize: 27,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: LIGHT_PALETTE.primary,
                marginBottom: 14,
              }}
            >
              Cuotas que se pierden por mes
            </div>
            <MetricCounter
              from={0}
              to={480000}
              prefix="+$"
              durationFrames={44}
              delayFrames={6}
              fontSize={124}
            />
          </div>

          {/* Remate tipográfico */}
          <div
            style={{
              opacity: subPop,
              transform: `translateY(${interpolate(subPop, [0, 1], [24, 0])}px)`,
              fontFamily: FONT_DISPLAY,
              fontWeight: 800,
              fontSize: 46,
              lineHeight: 1.14,
              textAlign: "center",
              color: LIGHT_PALETTE.ink,
              maxWidth: 860,
            }}
          >
            Si cobrás a mano, perdés plata{" "}
            <span style={{ color: LIGHT_PALETTE.primary }}>sin darte cuenta.</span>
          </div>

          {/* Tarjeta secundaria de pases */}
          <div
            style={{
              opacity: badgePop,
              transform: `translateY(${interpolate(badgePop, [0, 1], [20, 0])}px)`,
              display: "flex",
              alignItems: "center",
              gap: 20,
              padding: "20px 34px",
              borderRadius: 18,
              backgroundColor: LIGHT_PALETTE.bg,
              border: `1.5px solid ${LIGHT_PALETTE.border}`,
              boxShadow: LIGHT_PALETTE.shadowCard,
            }}
          >
            <span
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 32,
                color: LIGHT_PALETTE.primary,
              }}
            >
              35 PASES
            </span>
            <span
              style={{
                width: 1.5,
                height: 28,
                backgroundColor: LIGHT_PALETTE.border,
              }}
            />
            <span
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 500,
                fontSize: 26,
                color: LIGHT_PALETTE.muted,
              }}
            >
              vencidos sin seguimiento activo
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
