import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";

const OPERATION_PILLS = [
  { label: "CANCHAS", purple: true, delay: 295 },
  { label: "HORARIOS", purple: false, delay: 335 },
  { label: "RESERVAS", purple: false, delay: 375 },
  { label: "SEÑAS", purple: true, delay: 435 },
  { label: "CLIENTES", purple: false, delay: 470 },
];

/**
 * Escena 1 — El desafío de administrar un complejo (0.00s – 19.33s, 580 frames)
 * Vista aérea estilizada de un complejo deportivo con 4 canchas sintéticas,
 * overlays dinámicos de horarios/reservas/señas y cierre con la pregunta disparadora.
 */
export const Scene1Challenge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stageScale = interpolate(frame, [0, 680], [0.98, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatA = Math.sin(frame / 18) * 6;
  const floatB = Math.cos(frame / 16) * 6;

  // Transition to unifying question around frame 535 (~17.8s)
  const unifyProgress = spring({
    frame: Math.max(0, frame - 535),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  return (
    <SceneFade fadeInFrames={0} fadeOutFrames={10} background="linear-gradient(180deg, #FFFFFF 0%, #F5F3FF 100%)">
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: "195px 132px 525px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: COLORS.surface,
            border: `2px solid ${COLORS.border}`,
            fontFamily: FONT_BODY,
            fontSize: 24,
            fontWeight: 600,
            color: COLORS.primary,
            letterSpacing: "0.05em",
            width: "fit-content",
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: COLORS.primary }} />
          <span>SISTEMAS A MEDIDA · PLAYCOMUN</span>
        </div>

        {/* Aerial Synthetic Sports Complex Visual */}
        <div
          style={{
            width: "100%",
            height: 490,
            borderRadius: 34,
            backgroundColor: "#FFFFFF",
            border: `2px solid ${COLORS.border}`,
            boxShadow: "0 28px 70px rgba(124, 58, 237, 0.12)",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="860"
            height="480"
            viewBox="0 0 860 480"
            fill="none"
            style={{ transform: `scale(${stageScale})` }}
          >
            {/* Subtle lavender aerial ground grid */}
            <rect x="0" y="0" width="860" height="480" fill="#FAFAFE" />
            <path d="M0 120 H860 M0 240 H860 M0 360 H860 M215 0 V480 M430 0 V480 M645 0 V480" stroke="#EDE9FE" strokeWidth="1.5" />

            {/* Pitch 1 — Cancha 1 (F5) */}
            <g transform="translate(58, 62)">
              <rect x="0" y="0" width="236" height="148" rx="18" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeWidth="3" />
              <line x1="118" y1="6" x2="118" y2="142" stroke="#10B981" strokeWidth="2" strokeDasharray="6 4" />
              <circle cx="118" cy="74" r="24" stroke="#10B981" strokeWidth="2" />
              <rect x="4" y="42" width="26" height="64" rx="4" stroke="#10B981" strokeWidth="2" />
              <rect x="206" y="42" width="26" height="64" rx="4" stroke="#10B981" strokeWidth="2" />
              <rect x="14" y="12" width="112" height="28" rx="14" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.5" />
              <text x="70" y="31" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="700" fontFamily="Work Sans, sans-serif">CANCHA 1 · F5</text>
            </g>

            {/* Pitch 2 — Cancha 2 (F5) */}
            <g transform="translate(318, 62)">
              <rect x="0" y="0" width="236" height="148" rx="18" fill="#7C3AED" fillOpacity="0.12" stroke="#7C3AED" strokeWidth="3" />
              <line x1="118" y1="6" x2="118" y2="142" stroke="#7C3AED" strokeWidth="2" strokeDasharray="6 4" />
              <circle cx="118" cy="74" r="24" stroke="#7C3AED" strokeWidth="2" />
              <rect x="4" y="42" width="26" height="64" rx="4" stroke="#7C3AED" strokeWidth="2" />
              <rect x="206" y="42" width="26" height="64" rx="4" stroke="#7C3AED" strokeWidth="2" />
              <rect x="14" y="12" width="112" height="28" rx="14" fill="#7C3AED" />
              <text x="70" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Work Sans, sans-serif">CANCHA 2 · F5</text>
            </g>

            {/* Pitch 3 — Cancha 3 (F7) */}
            <g transform="translate(58, 240)">
              <rect x="0" y="0" width="320" height="176" rx="18" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeWidth="3" />
              <line x1="160" y1="6" x2="160" y2="170" stroke="#10B981" strokeWidth="2" strokeDasharray="6 4" />
              <circle cx="160" cy="88" r="28" stroke="#10B981" strokeWidth="2" />
              <rect x="4" y="50" width="32" height="76" rx="4" stroke="#10B981" strokeWidth="2" />
              <rect x="284" y="50" width="32" height="76" rx="4" stroke="#10B981" strokeWidth="2" />
              <rect x="16" y="14" width="122" height="28" rx="14" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.5" />
              <text x="77" y="33" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="700" fontFamily="Work Sans, sans-serif">CANCHA 3 · F7</text>
            </g>

            {/* Pitch 4 — Cancha 4 (F7) + Quincho zone */}
            <g transform="translate(402, 240)">
              <rect x="0" y="0" width="246" height="176" rx="18" fill="#10B981" fillOpacity="0.12" stroke="#10B981" strokeWidth="2.5" />
              <line x1="123" y1="6" x2="123" y2="170" stroke="#10B981" strokeWidth="2" strokeDasharray="6 4" />
              <circle cx="123" cy="88" r="24" stroke="#10B981" strokeWidth="2" />
              <rect x="14" y="14" width="118" height="28" rx="14" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.5" />
              <text x="73" y="33" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="700" fontFamily="Work Sans, sans-serif">CANCHA 4 · F7</text>
            </g>

            {/* Quincho / Parrilla side module */}
            <g transform="translate(672, 62)">
              <rect x="0" y="0" width="136" height="354" rx="20" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="2.5" />
              <text x="68" y="42" textAnchor="middle" fill="#7C3AED" fontSize="15" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">ESPACIOS</text>
              <rect x="16" y="66" width="104" height="72" rx="14" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2" />
              <text x="68" y="98" textAnchor="middle" fill="#111111" fontSize="15" fontWeight="700" fontFamily="Work Sans, sans-serif">Quincho</text>
              <text x="68" y="120" textAnchor="middle" fill="#7C3AED" fontSize="13" fontWeight="600" fontFamily="Work Sans, sans-serif">Reservable</text>

              <rect x="16" y="156" width="104" height="72" rx="14" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2" />
              <text x="68" y="188" textAnchor="middle" fill="#111111" fontSize="15" fontWeight="700" fontFamily="Work Sans, sans-serif">Parrillas</text>
              <text x="68" y="210" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="600" fontFamily="Work Sans, sans-serif">Adicionales</text>

              <rect x="16" y="246" width="104" height="86" rx="14" fill="#7C3AED" />
              <text x="68" y="284" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">24 turnos</text>
              <text x="68" y="308" textAnchor="middle" fill="#EDE9FE" fontSize="13" fontWeight="600" fontFamily="Work Sans, sans-serif">Hoy · 86%</text>
            </g>

            {/* Floating Operational Overlays (Horarios, Reservas, Señas) */}
            <g
              transform={`translate(0, ${floatA})`}
              opacity={interpolate(frame, [24, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
            >
              <rect x="34" y="14" width="246" height="62" rx="16" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2.5" />
              <circle cx="66" cy="45" r="15" fill="#7C3AED" />
              <path d="M66 37 V45 L72 48" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <text x="94" y="40" fill="#111111" fontSize="16" fontWeight="700" fontFamily="Work Sans, sans-serif">19:00 · 20:00 · 21:00</text>
              <text x="94" y="59" fill="#7C3AED" fontSize="14" fontWeight="600" fontFamily="Work Sans, sans-serif">3 canchas disponibles</text>
            </g>

            <g
              transform={`translate(0, ${floatB})`}
              opacity={interpolate(frame, [110, 140], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
            >
              <rect x="366" y="170" width="276" height="66" rx="16" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />
              <circle cx="400" cy="203" r="16" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
              <path d="M393 203 L398 208 L408 197" stroke="#047857" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <text x="428" y="198" fill="#111111" fontSize="16" fontWeight="700" fontFamily="Work Sans, sans-serif">Seña recibida · $19.800</text>
              <text x="428" y="219" fill="#4B5563" fontSize="14" fontWeight="600" fontFamily="Work Sans, sans-serif">Reserva confirmada online</text>
            </g>

            {/* Unifying central badge when narrator asks "¿qué pasaría si...?" */}
            {frame >= 530 && (
              <g opacity={unifyProgress}>
                <rect x="180" y="182" width="500" height="116" rx="26" fill="#111111" fillOpacity="0.93" stroke="#A78BFA" strokeWidth="3" />
                <text x="430" y="232" textAnchor="middle" fill="#A78BFA" fontSize="18" fontWeight="700" fontFamily="Work Sans, sans-serif" letterSpacing="2">
                  UNA SOLA PLATAFORMA
                </text>
                <text x="430" y="268" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                  Canchas · Reservas · Señas · Clientes
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Dynamic Operation Pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {OPERATION_PILLS.map((pill) => {
            const p = spring({
              frame: Math.max(0, frame - pill.delay),
              fps,
              config: { damping: 16, stiffness: 170 },
            });
            return (
              <div
                key={pill.label}
                style={{
                  padding: "11px 22px",
                  borderRadius: 16,
                  backgroundColor: pill.purple ? COLORS.primary : "#FFFFFF",
                  border: `2px solid ${pill.purple ? COLORS.primary : COLORS.border}`,
                  fontFamily: FONT_DISPLAY,
                  fontSize: 25,
                  fontWeight: 800,
                  color: pill.purple ? "#FFFFFF" : COLORS.text,
                  letterSpacing: "0.03em",
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px) scale(${interpolate(p, [0, 1], [0.92, 1])})`,
                }}
              >
                {pill.label}
              </div>
            );
          })}
        </div>

        {/* Required Highlighted Headline */}
        <h1
          style={{
            margin: 0,
            fontFamily: FONT_DISPLAY,
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.03em",
            color: COLORS.text,
          }}
        >
          ADMINISTRAR UN COMPLEJO ES{" "}
          <span style={{ color: COLORS.primary }}>MUCHO MÁS</span> QUE ORGANIZAR TURNOS
        </h1>
      </div>
    </SceneFade>
  );
};
