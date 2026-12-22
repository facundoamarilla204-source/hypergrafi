import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import {
  CTRL_ALT_PALETTE,
  CrossSectionStage,
} from "../components/CrossSectionStage";
import { CTRL_ALT_SCENES, CTRL_ALT_SUBTITLES } from "../script";
import {
  DavidBradleySvg,
  IbmPcCrtSvg,
  LabCrossSectionBackdrop,
} from "../svg/LabIllustrations";

/**
 * Escena 3 (Párrafo 3) — El laboratorio de IBM en 1981.
 * Oficina vintage en corte transversal ("IBM • 1981"): David Bradley frente a la
 * IBM PC clásica con monitor CRT negro y letras verdes fosforescentes.
 */
export const Scene3IbmLab1981: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CTRL_ALT_SCENES.scene3IbmLab1981;

  const badgePop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const devEnter = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const pcEnter = spring({
    frame: Math.max(0, frame - 80),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const namePop = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const typingBob = Math.sin(frame * 0.35) * 3;

  return (
    <CrossSectionStage
      subtitles={CTRL_ALT_SUBTITLES.scene3IbmLab1981}
      durationInFrames={durationInFrames}
      stageBorderColor="rgba(251, 191, 36, 0.3)"
    >
      <LabCrossSectionBackdrop variant="ibm1981" lampIntensity={1.1} />

      {/* Badge superior "IBM • 1981" */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(badgePop, [0, 1], [0.5, 1])})`,
          opacity: badgePop,
          zIndex: 14,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: `4px solid ${CTRL_ALT_PALETTE.amber}`,
            borderRadius: 999,
            padding: "14px 40px",
            boxShadow: "0 0 28px rgba(251, 191, 36, 0.38)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.mono,
              fontSize: 38,
              fontWeight: 900,
              color: CTRL_ALT_PALETTE.amberLight,
              letterSpacing: "0.08em",
            }}
          >
            IBM • 1981
          </span>
        </div>
      </div>

      {/* Personaje David Bradley sentado a la izquierda */}
      <div
        style={{
          position: "absolute",
          left: 112,
          top: 394,
          transform: `translateY(${interpolate(devEnter, [0, 1], [40, 0]) + typingBob}px)`,
          opacity: devEnter,
          zIndex: 10,
        }}
      >
        <DavidBradleySvg mood="coding" scale={1.06} />
      </div>

      {/* Etiqueta flotante "David Bradley" */}
      <div
        style={{
          position: "absolute",
          left: 94,
          top: 318,
          transform: `scale(${interpolate(namePop, [0, 1], [0.5, 1])})`,
          opacity: namePop,
          zIndex: 12,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: `3px solid ${CTRL_ALT_PALETTE.mint}`,
            borderRadius: 999,
            padding: "10px 26px",
            boxShadow: "0 0 22px rgba(52, 211, 153, 0.38)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 800,
              color: CTRL_ALT_PALETTE.mint,
            }}
          >
            David Bradley • Ing. IBM
          </span>
        </div>
      </div>

      {/* IBM PC 5150 clásica con monitor CRT verde fosforescente sobre el escritorio */}
      <div
        style={{
          position: "absolute",
          right: 112,
          top: 294,
          transform: `translateY(${interpolate(pcEnter, [0, 1], [36, 0])}px)`,
          opacity: pcEnter,
          filter: "drop-shadow(0 0 26px rgba(74, 222, 128, 0.25))",
          zIndex: 11,
        }}
      >
        <IbmPcCrtSvg screenState="coding" frame={frame} width={392} />
      </div>

      {/* Teclado beige vintage sobre el escritorio frente a la PC */}
      <svg
        width={260}
        height={64}
        viewBox="0 0 260 64"
        fill="none"
        style={{
          position: "absolute",
          left: 345,
          top: 626,
          opacity: pcEnter,
          zIndex: 12,
        }}
      >
        <path
          d="M 12 46 L 34 12 L 226 12 L 248 46 Z"
          fill={CTRL_ALT_PALETTE.beigeCase}
          stroke="#0F172A"
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <line x1={46} y1={24} x2={214} y2={24} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
        <line x1={36} y1={36} x2={224} y2={36} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
      </svg>

      {/* Pie informativo en la canaleta inferior */}
      <div
        style={{
          position: "absolute",
          bottom: 72,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: pcEnter,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(7, 20, 13, 0.9)",
            border: `3px solid ${CTRL_ALT_PALETTE.crtGreen}`,
            borderRadius: 20,
            padding: "12px 30px",
            boxShadow: "0 0 24px rgba(74, 222, 128, 0.28)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.mono,
              fontSize: 28,
              fontWeight: 800,
              color: CTRL_ALT_PALETTE.crtGreen,
            }}
          >
            IBM 5150 • PRIMERA PC PERSONAL
          </span>
        </div>
      </div>
    </CrossSectionStage>
  );
};
