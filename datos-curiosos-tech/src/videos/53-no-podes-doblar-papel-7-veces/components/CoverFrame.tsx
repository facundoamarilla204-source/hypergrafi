import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  PAPEL_PALETTE,
  PapelSvgDefs,
  PaperStickman,
  StudyDeskBackdrop,
} from "./PapelStage";

/**
 * Portada embebida 1080×1920 (sin subtítulos superpuestos) para Tech53NoPodesDoblarPapel7Veces.
 * Título: "¿POR QUÉ NO SE DOBLA 7 VECES?"
 * Stickman haciendo fuerza extrema sobre una hoja blanca gigante con contador "6/7"
 * y cartel rojo "TRABADO".
 */
export const CoverFrame: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PAPEL_PALETTE.bgNight, overflow: "hidden" }}>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <PapelSvgDefs prefix="pap" />
        <StudyDeskBackdrop prefix="pap" showLamp />

        {/* Halo rojo detrás del esfuerzo */}
        <circle cx={540} cy={1260} r={420} fill="url(#pap-red-glow)" />

        {/* Stickman haciendo fuerza extrema sobre la hoja doblada */}
        <PaperStickman
          x={520}
          y={1040}
          scale={1.42}
          mood="strain"
          leaning={6}
          frame={6}
        />

        {/* Hoja blanca gigante apilada / bloque grueso resistiéndose en el escritorio */}
        <g transform="translate(540, 1410)">
          {/* Capas apiladas en bloque rígido */}
          {Array.from({ length: 7 }, (_, i) => (
            <rect
              key={i}
              x={-285}
              y={-32 - i * 16}
              width={570}
              height={32}
              rx={14}
              fill={i % 2 === 0 ? PAPEL_PALETTE.paperWhite : "#E2E8F0"}
              stroke={PAPEL_PALETTE.ink}
              strokeWidth={8}
            />
          ))}
          {/* Borde curvo grueso en tensión */}
          <path
            d="M -285 -128 C -345 -128 -345 0 -285 0"
            fill="none"
            stroke={PAPEL_PALETTE.paperWhite}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M -285 -128 C -345 -128 -345 0 -285 0"
            fill="none"
            stroke={PAPEL_PALETTE.ink}
            strokeWidth={8}
            strokeLinecap="round"
          />
        </g>

        {/* Contador "6/7" a la izquierda */}
        <g transform="translate(215, 865) rotate(-8)">
          <rect
            x={-115}
            y={-64}
            width={230}
            height={128}
            rx={28}
            fill={PAPEL_PALETTE.yellow}
            stroke={PAPEL_PALETTE.ink}
            strokeWidth={11}
          />
          <text
            x={0}
            y={28}
            textAnchor="middle"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={82}
            fontWeight={900}
            fill={PAPEL_PALETTE.ink}
          >
            6/7
          </text>
        </g>

        {/* Cartel rojo "TRABADO" a la derecha */}
        <g transform="translate(815, 920) rotate(9)">
          <rect
            x={-185}
            y={-52}
            width={370}
            height={104}
            rx={24}
            fill={PAPEL_PALETTE.alertRed}
            stroke={PAPEL_PALETTE.ink}
            strokeWidth={11}
          />
          <text
            x={0}
            y={20}
            textAnchor="middle"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={58}
            fontWeight={900}
            fill={PAPEL_PALETTE.white}
            letterSpacing="0.05em"
          >
            TRABADO
          </text>
        </g>
      </svg>

      {/* Degradado superior para máxima legibilidad del título */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(12, 18, 34, 0.95) 0%, rgba(12, 18, 34, 0.58) 25%, rgba(12, 18, 34, 0) 44%)",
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
            backgroundColor: PAPEL_PALETTE.cyan,
            color: PAPEL_PALETTE.ink,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 32,
            fontWeight: 900,
            padding: "8px 30px",
            borderRadius: 999,
            border: `5px solid ${PAPEL_PALETTE.ink}`,
            boxShadow: `0 7px 0 ${PAPEL_PALETTE.ink}`,
            marginBottom: 22,
            letterSpacing: "0.06em",
          }}
        >
          CRECIMIENTO EXPONENCIAL · ×2
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 80,
            fontWeight: 900,
            lineHeight: 1.04,
            color: PAPEL_PALETTE.white,
            WebkitTextStroke: `4px ${PAPEL_PALETTE.ink}`,
            paintOrder: "stroke fill",
            textShadow: `0 10px 0 ${PAPEL_PALETTE.ink}, 0 22px 40px rgba(0,0,0,0.72)`,
          }}
        >
          ¿POR QUÉ NO SE DOBLA{" "}
          <span style={{ color: PAPEL_PALETTE.yellow }}>7 VECES?</span>
        </h1>
      </div>
    </AbsoluteFill>
  );
};
