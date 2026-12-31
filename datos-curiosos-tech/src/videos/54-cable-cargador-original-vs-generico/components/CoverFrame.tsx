import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  CABLE_PALETTE,
  CableCrossSection,
  CableSvgDefs,
  TechnicalGridBackdrop,
} from "./TechnicalCableStage";

/**
 * Portada embebida 1080×1920 (sin subtítulos superpuestos) para Tech54CableCargadorOriginalVsGenerico.
 * Título: "¿POR QUÉ CARGA MÁS LENTO?"
 * Corte transversal comparando dos cables USB-C lado a lado:
 *  - Izquierda: Original (cobre grueso + chip E-Marker en cian/verde)
 *  - Derecha: Genérico (hilos finos CCA en rojo/ámbar)
 */
export const CoverFrame: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: CABLE_PALETTE.bgGraphite, overflow: "hidden" }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <CableSvgDefs prefix="cov54" />
        <TechnicalGridBackdrop prefix="cov54" />

        {/* Línea divisoria central VS */}
        <line
          x1={540}
          y1={640}
          x2={540}
          y2={1660}
          stroke="rgba(148, 163, 184, 0.25)"
          strokeWidth={2.5}
          strokeDasharray="10 10"
        />
        <circle
          cx={540}
          cy={1060}
          r={44}
          fill={CABLE_PALETTE.bgGraphite}
          stroke={CABLE_PALETTE.slateMid}
          strokeWidth={3}
        />
        <text
          x={540}
          y={1072}
          textAnchor="middle"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={32}
          fontWeight={900}
          fill={CABLE_PALETTE.textPrimary}
        >
          VS
        </text>

        {/* LADO IZQUIERDO: Cable Original (Cobre grueso + Chip E-Marker) */}
        <CableCrossSection
          x={275}
          y={1055}
          scale={1.06}
          variant="original"
          prefix="cov54"
          flowPhase={0.35}
        />
        <g transform="translate(275, 1345)" fontFamily={BLUEPRINT_FONTS.sans}>
          <rect
            x={-185}
            y={-38}
            width={370}
            height={76}
            rx={18}
            fill="rgba(16, 185, 129, 0.14)"
            stroke={CABLE_PALETTE.mint}
            strokeWidth={2.5}
          />
          <text x={0} y={10} textAnchor="middle" fill={CABLE_PALETTE.mintBright} fontSize={32} fontWeight={900}>
            ORIGINAL · 65W
          </text>
          {/* Chip E-Marker indicador */}
          <rect
            x={-145}
            y={60}
            width={290}
            height={58}
            rx={14}
            fill="rgba(56, 189, 248, 0.14)"
            stroke={CABLE_PALETTE.cyan}
            strokeWidth={2}
          />
          <text x={0} y={98} textAnchor="middle" fill={CABLE_PALETTE.cyanBright} fontSize={24} fontWeight={800}>
            COBRE + CHIP E-MARKER
          </text>
        </g>

        {/* LADO DERECHO: Cable Genérico (Hilos finos CCA + Calor rojo) */}
        <CableCrossSection
          x={805}
          y={1055}
          scale={1.06}
          variant="generic"
          prefix="cov54"
          flowPhase={0.55}
        />
        <g transform="translate(805, 1345)" fontFamily={BLUEPRINT_FONTS.sans}>
          <rect
            x={-185}
            y={-38}
            width={370}
            height={76}
            rx={18}
            fill="rgba(239, 68, 68, 0.16)"
            stroke={CABLE_PALETTE.heatRed}
            strokeWidth={2.5}
          />
          <text x={0} y={10} textAnchor="middle" fill="#FCA5A5" fontSize={32} fontWeight={900}>
            GENÉRICO · 10W
          </text>
          <rect
            x={-145}
            y={60}
            width={290}
            height={58}
            rx={14}
            fill="rgba(245, 158, 11, 0.14)"
            stroke={CABLE_PALETTE.copperCore}
            strokeWidth={2}
          />
          <text x={0} y={98} textAnchor="middle" fill={CABLE_PALETTE.copperBright} fontSize={24} fontWeight={800}>
            HILOS FINOS · SIN CHIP
          </text>
        </g>
      </svg>

      {/* Degradado superior editorial */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 18, 32, 0.95) 0%, rgba(11, 18, 32, 0.56) 26%, rgba(11, 18, 32, 0) 45%)",
          pointerEvents: "none",
        }}
      />

      {/* Título principal en zona segura superior (sin subtítulos) */}
      <div
        style={{
          position: "absolute",
          top: 126,
          left: 52,
          right: 52,
          textAlign: "center",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            backgroundColor: "rgba(56, 189, 248, 0.14)",
            color: CABLE_PALETTE.cyanBright,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 28,
            fontWeight: 800,
            padding: "8px 28px",
            borderRadius: 999,
            border: `2px solid ${CABLE_PALETTE.cyan}`,
            marginBottom: 24,
            letterSpacing: "0.1em",
          }}
        >
          CORTE TRANSVERSAL · USB-C
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 84,
            fontWeight: 900,
            lineHeight: 1.05,
            color: CABLE_PALETTE.textPrimary,
            textShadow: "0 12px 34px rgba(2, 6, 23, 0.85)",
            letterSpacing: "-0.015em",
          }}
        >
          ¿POR QUÉ CARGA{" "}
          <span style={{ color: CABLE_PALETTE.copperCore }}>MÁS LENTO?</span>
        </h1>
      </div>
    </AbsoluteFill>
  );
};
