import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  BUS_PALETTE,
  BusInteriorBackdrop,
  BusSvgDefs,
  ExpressiveStickman,
  GuardBrainCharacter,
} from "./CartoonBusStage";

/**
 * Portada embebida 1080×1920 (sin subtítulos superpuestos) para Tech51CerebroParadaColectivo.
 * Título: "¿CÓMO SABE QUE ES TU PARADA?"
 * Stickman dormitando en el asiento del colectivo mientras su cerebro adentro
 * enciende una sirena/alarma de "¡BAJATE!".
 */
export const CoverFrame: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BUS_PALETTE.bgNight, overflow: "hidden" }}>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <BusSvgDefs prefix="bus" />
        <BusInteriorBackdrop
          prefix="bus"
          scrollOffset={24}
          showBellButton
          bellPressed={false}
        />

        {/* Stickman dormitando en el asiento del colectivo */}
        <ExpressiveStickman
          x={350}
          y={1210}
          scale={1.25}
          mood="dozing"
          headTilt={-14}
          holdPhone
          frame={12}
        />

        {/* Línea punteada de zoom / rayos X desde la cabeza hacia el cerebro-guardia */}
        <line
          x1={420}
          y1={1075}
          x2={645}
          y2={860}
          stroke={BUS_PALETTE.yellow}
          strokeWidth={8}
          strokeDasharray="16 12"
          strokeLinecap="round"
        />

        {/* Burbuja X-Ray del interior del cerebro con sirena encendida */}
        <g transform="translate(680, 810)">
          <circle
            cx={0}
            cy={0}
            r={245}
            fill="rgba(15, 23, 42, 0.94)"
            stroke={BUS_PALETTE.yellow}
            strokeWidth={12}
          />
          <circle
            cx={0}
            cy={0}
            r={225}
            fill="none"
            stroke={BUS_PALETTE.alertRed}
            strokeWidth={6}
            strokeDasharray="14 10"
          />

          {/* Cerebro-guardia con sirena de alarma encendida */}
          <GuardBrainCharacter x={0} y={32} scale={1.08} alertMode frame={2} />

          {/* Cartel "¡BAJATE!" vibrando sobre la alarma */}
          <g transform="translate(0, -198) rotate(-5)">
            <rect
              x={-168}
              y={-44}
              width={336}
              height={88}
              rx={24}
              fill={BUS_PALETTE.alertRed}
              stroke={BUS_PALETTE.ink}
              strokeWidth={9}
            />
            <text
              x={0}
              y={16}
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={52}
              fontWeight={900}
              fill={BUS_PALETTE.white}
              letterSpacing="0.04em"
            >
              ¡BAJATE! 🚨
            </text>
          </g>
        </g>
      </svg>

      {/* Degradado superior para máxima legibilidad del título */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 17, 32, 0.95) 0%, rgba(11, 17, 32, 0.56) 24%, rgba(11, 17, 32, 0) 42%)",
          pointerEvents: "none",
        }}
      />

      {/* Título principal en zona segura superior (sin subtítulos) */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 48,
          right: 48,
          textAlign: "center",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: BUS_PALETTE.cyan,
            color: BUS_PALETTE.ink,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 32,
            fontWeight: 900,
            padding: "8px 30px",
            borderRadius: 999,
            border: `5px solid ${BUS_PALETTE.ink}`,
            boxShadow: `0 7px 0 ${BUS_PALETTE.ink}`,
            marginBottom: 24,
            letterSpacing: "0.06em",
          }}
        >
          PILOTO AUTOMÁTICO MENTAL
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 82,
            fontWeight: 900,
            lineHeight: 1.04,
            color: BUS_PALETTE.white,
            WebkitTextStroke: `4px ${BUS_PALETTE.ink}`,
            paintOrder: "stroke fill",
            textShadow: `0 10px 0 ${BUS_PALETTE.ink}, 0 22px 40px rgba(0,0,0,0.72)`,
          }}
        >
          ¿CÓMO SABE QUE ES{" "}
          <span style={{ color: BUS_PALETTE.yellow }}>TU PARADA?</span>
        </h1>
      </div>
    </AbsoluteFill>
  );
};
