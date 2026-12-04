import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";

const PILLS = [
  { label: "SOCIOS", purple: true, delay: 14 },
  { label: "MEMBRESÍAS", purple: false, delay: 24 },
  { label: "ASISTENCIAS", purple: false, delay: 34 },
  { label: "CONTROL", purple: true, delay: 44 },
];

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stageScale = interpolate(frame, [0, 18], [0.97, 1], {
    extrapolateRight: "clamp",
  });
  const liftY = Math.sin(frame / 14) * 7;
  const runX = Math.sin(frame / 12) * 8;

  return (
    <SceneFade fadeInFrames={0} fadeOutFrames={8} background="linear-gradient(180deg, #FFFFFF 0%, #F5F3FF 100%)">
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
            fontSize: 26,
            fontWeight: 600,
            color: COLORS.primary,
            letterSpacing: "0.05em",
            width: "fit-content",
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: COLORS.primary }} />
          <span>SISTEMAS A MEDIDA · PLAYCOMUN</span>
        </div>

        <div
          style={{
            width: "100%",
            height: 440,
            borderRadius: 34,
            backgroundColor: "#FFFFFF",
            border: `2px solid ${COLORS.border}`,
            boxShadow: "0 28px 70px rgba(124, 58, 237, 0.11)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            transform: `scale(${stageScale})`,
          }}
        >
          <svg width="840" height="430" viewBox="0 0 860 460" fill="none">
            <rect x="40" y="380" width="780" height="6" rx="3" fill="#EDE9FE" />
            <circle cx="240" cy="225" r="140" fill="#F5F3FF" />
            <circle cx="620" cy="205" r="120" fill="#F5F3FF" />

            <g transform={`translate(0, ${liftY})`}>
              <circle cx="235" cy="178" r="24" fill="#111111" />
              <path d="M210 216 C210 202 260 202 260 216 L264 294 L206 294 Z" fill="#7C3AED" />
              <path d="M215 294 L202 378 M255 294 L268 378" stroke="#111111" strokeWidth="18" strokeLinecap="round" />
              <path d="M212 220 L172 152 M258 220 L298 152" stroke="#111111" strokeWidth="14" strokeLinecap="round" />
              <rect x="112" y="142" width="246" height="10" rx="5" fill="#111111" />
              <rect x="122" y="118" width="16" height="58" rx="6" fill="#7C3AED" />
              <rect x="102" y="126" width="14" height="42" rx="5" fill="#A78BFA" />
              <rect x="332" y="118" width="16" height="58" rx="6" fill="#7C3AED" />
              <rect x="354" y="126" width="14" height="42" rx="5" fill="#A78BFA" />
            </g>

            <g transform={`translate(${runX}, 0)`}>
              <path d="M510 374 L710 374 L735 354 L525 354 Z" fill="#111111" />
              <path d="M688 354 L714 234 L668 222" stroke="#111111" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="652" y="208" width="44" height="20" rx="6" fill="#7C3AED" />
              <circle cx="604" cy="174" r="22" fill="#111111" />
              <path d="M585 208 L622 208 L614 280 L576 280 Z" fill="#A78BFA" />
              <path d="M590 278 L552 350 M610 278 L646 350" stroke="#111111" strokeWidth="16" strokeLinecap="round" />
              <path d="M594 218 L642 244 M590 220 L554 252" stroke="#111111" strokeWidth="13" strokeLinecap="round" />
            </g>

            <g opacity={interpolate(frame, [8, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <rect x="46" y="34" width="220" height="70" rx="18" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2.5" />
              <circle cx="82" cy="69" r="16" fill="#7C3AED" />
              <path d="M75 69 L80 74 L90 63" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="112" y="56" width="124" height="10" rx="5" fill="#111111" />
              <rect x="112" y="75" width="82" height="8" rx="4" fill="#A78BFA" />
            </g>

            <g opacity={interpolate(frame, [14, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <rect x="594" y="40" width="220" height="72" rx="18" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2.5" />
              <rect x="618" y="62" width="24" height="28" rx="6" fill="#EDE9FE" />
              <rect x="650" y="54" width="24" height="36" rx="6" fill="#A78BFA" />
              <rect x="682" y="48" width="24" height="42" rx="6" fill="#7C3AED" />
              <rect x="722" y="58" width="70" height="10" rx="5" fill="#111111" />
              <rect x="722" y="76" width="48" height="8" rx="4" fill="#7C3AED" />
            </g>
          </svg>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
          {PILLS.map((pill) => {
            const p = spring({ frame: Math.max(0, frame - pill.delay), fps, config: { damping: 16, stiffness: 180 } });
            return (
              <div
                key={pill.label}
                style={{
                  padding: "14px 26px",
                  borderRadius: 18,
                  backgroundColor: pill.purple ? COLORS.primary : "#FFFFFF",
                  border: `2px solid ${pill.purple ? COLORS.primary : COLORS.border}`,
                  fontFamily: FONT_DISPLAY,
                  fontSize: 30,
                  fontWeight: 800,
                  color: pill.purple ? "#FFFFFF" : COLORS.text,
                  letterSpacing: "0.03em",
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px) scale(${interpolate(p, [0, 1], [0.92, 1])})`,
                }}
              >
                {pill.label}
              </div>
            );
          })}
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: FONT_DISPLAY,
            fontSize: 78,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            color: COLORS.text,
          }}
        >
          ¿Cómo se administra un <span style={{ color: COLORS.primary }}>gimnasio</span>?
        </h1>
      </div>
    </SceneFade>
  );
};
