import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  InterrogationRoomBackdrop,
  POLY_PALETTE,
  PolyStickman,
  PolySvgDefs,
  PolygraphPaperChart,
} from "./PoligrafoStage";

/**
 * Portada embebida 1080×1920 (sin subtítulos superpuestos) para Tech52ComoFuncionaDetectorMentiras.
 * Título: "¿FUNCIONA EL DETECTOR DE MENTIRAS?"
 * Stickman sudando frente a un polígrafo con agujas disparadas en rojo.
 */
export const CoverFrame: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: POLY_PALETTE.bgRoom, overflow: "hidden" }}>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <PolySvgDefs prefix="poly" />
        <InterrogationRoomBackdrop prefix="poly" frame={8} lampTint="warm" showTable />

        {/* Halo rojo dramático sobre el polígrafo */}
        <circle cx={540} cy={1460} r={420} fill="url(#poly-red-glow)" />

        {/* Stickman sudando nervioso sentado frente a la mesa */}
        <PolyStickman
          x={540}
          y={1025}
          scale={1.38}
          mood="panic"
          wired
          frame={10}
        />

        {/* Polígrafo con agujas disparadas en rojo sobre la mesa */}
        <PolygraphPaperChart
          x={160}
          y={1375}
          width={760}
          height={250}
          mode="spike"
          frame={14}
          accentColor={POLY_PALETTE.alertRed}
        />

        {/* Sello rojo inclinado "¡MENTIRA!" */}
        <g transform="translate(805, 925) rotate(12)">
          <rect
            x={-165}
            y={-48}
            width={330}
            height={96}
            rx={22}
            fill={POLY_PALETTE.alertRed}
            stroke={POLY_PALETTE.ink}
            strokeWidth={10}
          />
          <text
            x={0}
            y={18}
            textAnchor="middle"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={52}
            fontWeight={900}
            fill={POLY_PALETTE.white}
            letterSpacing="0.05em"
          >
            ¡MENTIRA!
          </text>
        </g>
      </svg>

      {/* Degradado superior para máxima legibilidad del título */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 16, 32, 0.95) 0%, rgba(11, 16, 32, 0.58) 25%, rgba(11, 16, 32, 0) 44%)",
          pointerEvents: "none",
        }}
      />

      {/* Título principal en zona segura superior (sin subtítulos) */}
      <div
        style={{
          position: "absolute",
          top: 112,
          left: 48,
          right: 48,
          textAlign: "center",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: POLY_PALETTE.alertRed,
            color: POLY_PALETTE.white,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 32,
            fontWeight: 900,
            padding: "8px 30px",
            borderRadius: 999,
            border: `5px solid ${POLY_PALETTE.ink}`,
            boxShadow: `0 7px 0 ${POLY_PALETTE.ink}`,
            marginBottom: 22,
            letterSpacing: "0.06em",
          }}
        >
          MITO VS. REALIDAD · POLÍGRAFO
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 1.04,
            color: POLY_PALETTE.white,
            WebkitTextStroke: `4px ${POLY_PALETTE.ink}`,
            paintOrder: "stroke fill",
            textShadow: `0 10px 0 ${POLY_PALETTE.ink}, 0 22px 40px rgba(0,0,0,0.72)`,
          }}
        >
          ¿FUNCIONA EL{" "}
          <span style={{ color: POLY_PALETTE.yellow }}>DETECTOR DE MENTIRAS?</span>
        </h1>
      </div>
    </AbsoluteFill>
  );
};
