import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, NERVE_PALETTE } from "../components/FullBleedStage";
import { PIERNA_DORMIDA_SCENES, PIERNA_DORMIDA_SUBTITLES } from "../script";
import {
  BrainNodeSvg,
  NeuralNetworkBackdrop,
} from "../svg/NerveIllustrations";

export const Scene5PiernaDormida: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const alertPop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.62 },
  });

  const offlinePop = spring({
    frame: Math.max(0, frame - 190),
    fps,
    config: { damping: 15, stiffness: 210, mass: 0.68 },
  });

  // Apagado progresivo del cable inferior
  const powerDown = interpolate(frame, [0, 95], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const blink = Math.sin(frame * 0.22) > 0 ? 1 : 0.45;

  return (
    <FullBleedStage
      subtitles={PIERNA_DORMIDA_SUBTITLES.scene5PiernaDormida}
      durationInFrames={PIERNA_DORMIDA_SCENES.scene5PiernaDormida.durationInFrames}
      transitionIn="cut"
    >
      <NeuralNetworkBackdrop
        animFrame={frame}
        accentColor={NERVE_PALETTE.dormantBlue}
        dimmed
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Tramo superior (Cerebro esperando señal, con tenue cian) */}
        <rect
          x="475"
          y="740"
          width="130"
          height="320"
          rx="48"
          fill="rgba(56, 189, 248, 0.08)"
          stroke="rgba(56, 189, 248, 0.4)"
          strokeWidth="5"
          strokeDasharray="18 14"
        />

        {/* Punto de corte/bloqueo en el medio */}
        <g transform="translate(540, 1080)">
          <circle
            cx="0"
            cy="0"
            r="56"
            fill="rgba(32, 14, 18, 0.95)"
            stroke={NERVE_PALETTE.coralBlock}
            strokeWidth="6"
          />
          <line
            x1="-22"
            y1="-22"
            x2="22"
            y2="22"
            stroke={NERVE_PALETTE.coralBlock}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <line
            x1="22"
            y1="-22"
            x2="-22"
            y2="22"
            stroke={NERVE_PALETTE.coralBlock}
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>

        {/* Tramo inferior apagado a gris/azul oscuro (pierna dormida) */}
        <rect
          x="475"
          y="1145"
          width="130"
          height="540"
          rx="52"
          fill="rgba(30, 41, 59, 0.72)"
          stroke="#334155"
          strokeWidth="5"
        />
        {/* Último resto de luz desvaneciéndose */}
        <line
          x1="540"
          y1="1180"
          x2="540"
          y2="1645"
          stroke={NERVE_PALETTE.cyanSignal}
          strokeWidth="8"
          strokeDasharray="18 22"
          opacity={powerDown * 0.65}
        />

        {/* Nodo pie apagado abajo */}
        <g transform="translate(540, 1730)" opacity={0.45}>
          <circle cx="0" cy="0" r="72" fill="#0F172A" stroke="#334155" strokeWidth="5" />
          <path
            d="M -26 -24 L -16 18 L 34 26 C 46 28, 46 42, 30 42 L -28 42 C -38 42, -44 34, -44 22 L -44 -24 Z"
            fill="#475569"
          />
        </g>

        {/* Cerebro arriba en estado de alerta */}
        <BrainNodeSvg
          cx={540}
          cy={650}
          scale={1.15}
          color={NERVE_PALETTE.amberSpark}
          animFrame={frame}
        />

        {/* Onda de radar saliendo del cerebro buscando el pie */}
        <circle
          cx="540"
          cy="650"
          r={interpolate(frame % 60, [0, 60], [95, 220])}
          fill="none"
          stroke={NERVE_PALETTE.amberSpark}
          strokeWidth="4"
          opacity={interpolate(frame % 60, [0, 60], [0.65, 0])}
        />
      </svg>

      {/* Cartel de alerta junto al cerebro: "¿Dónde está el pie? ❓" */}
      {frame >= 38 && (
        <div
          style={{
            position: "absolute",
            top: 805,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(alertPop, [0, 1], [0.7, 1])})`,
            opacity: alertPop,
            padding: "16px 36px",
            borderRadius: 24,
            backgroundColor: "rgba(38, 28, 12, 0.95)",
            border: `3.5px solid ${NERVE_PALETTE.amberSpark}`,
            color: "#FEF3C7",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 38,
            fontWeight: 900,
            boxShadow: "0 0 34px rgba(251, 191, 36, 0.45)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          ¿Dónde está el pie? ❓
        </div>
      )}

      {/* Badge inferior: "Sin conexión" */}
      {frame >= 185 && (
        <div
          style={{
            position: "absolute",
            bottom: 325,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(offlinePop, [0, 1], [0.75, 1])})`,
            opacity: offlinePop,
            padding: "18px 44px",
            borderRadius: 26,
            backgroundColor: "rgba(15, 23, 42, 0.95)",
            border: "3.5px solid #475569",
            color: "#CBD5E1",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 42,
            fontWeight: 900,
            display: "flex",
            alignItems: "center",
            gap: 16,
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              backgroundColor: NERVE_PALETTE.coralBlock,
              opacity: blink,
              boxShadow: "0 0 14px rgba(255, 107, 74, 0.9)",
            }}
          />
          Sin conexión
        </div>
      )}
    </FullBleedStage>
  );
};
