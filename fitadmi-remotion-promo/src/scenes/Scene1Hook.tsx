import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, monoFont } from "../theme";
import { SceneChrome } from "../components/SceneChrome";

const CHAOS_CARDS = [
  {
    tag: "EXCEL",
    title: "Planilla_Socios_FINAL_v4.xlsx",
    sub: "Fórmula rota en fila 142 · Sin respaldo",
    delay: 12,
    rotate: "-2.5deg",
    xOffset: -12,
  },
  {
    tag: "WHATSAPP",
    title: "“¿Me pasás el alias? Creo que venció ayer”",
    sub: "28 mensajes sin responder",
    delay: 24,
    rotate: "2deg",
    xOffset: 14,
  },
  {
    tag: "CAJA MANUAL",
    title: "Faltan $42.500 en el cierre del día",
    sub: "Cobros anotados en papel",
    delay: 36,
    rotate: "-1.5deg",
    xOffset: -8,
  },
];

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.45 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const titleTranslateY = interpolate(frame, [0, 0.5 * fps], [48, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <SceneChrome accentColor={COLORS.red}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 56,
        }}
      >
        {/* Top warning pill */}
        <div
          style={{
            alignSelf: "flex-start",
            padding: "12px 24px",
            borderRadius: 999,
            backgroundColor: COLORS.redBg,
            border: "1px solid rgba(239, 68, 68, 0.4)",
            opacity: titleOpacity,
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 24,
              fontWeight: 700,
              color: "#FCA5A5",
              letterSpacing: "0.06em",
            }}
          >
            EL PROBLEMA DE TODOS LOS DÍAS
          </span>
        </div>

        {/* Main Hook Headline */}
        <h1
          style={{
            margin: 0,
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            color: COLORS.white,
            opacity: titleOpacity,
            translate: `0px ${titleTranslateY}px`,
          }}
        >
          ¿Todavía administrás tu gimnasio{" "}
          <span style={{ color: COLORS.red }}>de forma manual?</span>
        </h1>

        {/* Chaotic manual admin cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          {CHAOS_CARDS.map((card, i) => {
            const cardOpacity = interpolate(
              frame,
              [card.delay, card.delay + 12],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const cardY = interpolate(
              frame,
              [card.delay, card.delay + 16],
              [60, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 14, stiffness: 160 }),
              }
            );
            const shakeX =
              frame > card.delay + 16
                ? Math.sin((frame - card.delay) * 0.45 + i * 2) * 3
                : 0;

            return (
              <div
                key={card.tag}
                style={{
                  backgroundColor: COLORS.bgCard,
                  border: "1px solid rgba(239, 68, 68, 0.32)",
                  borderRadius: 24,
                  padding: "28px 32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                  opacity: cardOpacity,
                  translate: `${card.xOffset + shakeX}px ${cardY}px`,
                  rotate: card.rotate,
                  boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span
                    style={{
                      fontFamily: monoFont,
                      fontSize: 20,
                      fontWeight: 700,
                      color: "#F87171",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {card.tag}
                  </span>
                  <span
                    style={{
                      fontSize: 34,
                      fontWeight: 700,
                      color: COLORS.white,
                      lineHeight: 1.2,
                    }}
                  >
                    {card.title}
                  </span>
                  <span style={{ fontSize: 26, color: COLORS.muted }}>
                    {card.sub}
                  </span>
                </div>

                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    backgroundColor: COLORS.redBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.red,
                    flexShrink: 0,
                  }}
                >
                  !
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneChrome>
  );
};
