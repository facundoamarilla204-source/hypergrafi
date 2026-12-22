import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";
import {
  DARK_PALETTE,
  DarkPlaycomunBackdrop,
  MetricCounter,
  TopPill,
} from "../components/ReelPrimitives";

/**
 * Escena 1 (0:00–0:04.93, frames 0–148) — Gancho con contador (GIMNASIOS)
 * "Si tenés un gimnasio y cobrás cuotas a mano, todos los meses perdés plata sin darte cuenta."
 */
export const Scene1HookCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const iconEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
  });

  const subEnter = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.8 },
  });

  const cardEnter = spring({
    frame: Math.max(0, frame - 56),
    fps,
    config: { damping: 17, stiffness: 210, mass: 0.75 },
  });

  // Corte seco visual al final del gancho
  const impactFlash = interpolate(frame, [138, 148], [0, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <DarkPlaycomunBackdrop glowY="45%" glowOpacity={0.38} />
      <TopPill label="GIMNASIOS" variant="dark" delayFrames={0} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 76px 120px",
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
          {/* Ícono lineal de pesa / gimnasio */}
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 28,
              backgroundColor: "rgba(124, 58, 237, 0.16)",
              border: `2px solid ${DARK_PALETTE.primary}`,
              boxShadow: "0 0 42px rgba(124, 58, 237, 0.42)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: iconEnter,
              transform: `scale(${interpolate(iconEnter, [0, 1], [0.8, 1])})`,
            }}
          >
            <svg width="62" height="62" viewBox="0 0 64 64" fill="none">
              <path
                d="M12 24V40M19 18V46M45 18V46M52 24V40M19 32H45M6 28V36M58 28V36"
                stroke="#F5F3FF"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Contador acelerado */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 600,
                fontSize: 28,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: DARK_PALETTE.secondary,
                marginBottom: 14,
              }}
            >
              Cuotas sin cobrar por mes
            </div>
            <MetricCounter
              from={0}
              to={480000}
              prefix="+$"
              durationFrames={44}
              delayFrames={6}
              fontSize={122}
            />
          </div>

          {/* Remate directo del problema */}
          <div
            style={{
              opacity: subEnter,
              transform: `translateY(${interpolate(subEnter, [0, 1], [24, 0])}px)`,
              fontFamily: FONT_DISPLAY,
              fontWeight: 800,
              fontSize: 46,
              lineHeight: 1.15,
              textAlign: "center",
              color: DARK_PALETTE.inkLight,
              maxWidth: 860,
            }}
          >
            Si cobrás a mano, perdés plata{" "}
            <span style={{ color: DARK_PALETTE.secondary }}>sin darte cuenta.</span>
          </div>

          {/* Indicador secundario de pases */}
          <div
            style={{
              opacity: cardEnter,
              transform: `translateY(${interpolate(cardEnter, [0, 1], [20, 0])}px)`,
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "18px 32px",
              borderRadius: 18,
              backgroundColor: DARK_PALETTE.surfaceElevated,
              border: `1.5px solid ${DARK_PALETTE.borderDark}`,
            }}
          >
            <span
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 32,
                color: DARK_PALETTE.surfaceLight,
              }}
            >
              35 PASES
            </span>
            <span
              style={{
                width: 1.5,
                height: 28,
                backgroundColor: DARK_PALETTE.borderDark,
              }}
            />
            <span
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 500,
                fontSize: 26,
                color: DARK_PALETTE.mutedGray,
              }}
            >
              vencidos sin seguimiento activo
            </span>
          </div>
        </div>
      </AbsoluteFill>

      {/* Flash sutil de corte seco */}
      <AbsoluteFill
        style={{
          backgroundColor: DARK_PALETTE.primary,
          opacity: impactFlash,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
