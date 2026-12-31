import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  CutawayBoltThreads,
  TechnicalGridBackdrop,
  TechnicalSvgDefs,
  WD40_PALETTE,
} from "./TechnicalStage";

/**
 * Portada embebida 1080×1920 (sin subtítulos superpuestos) para Tech50ComoFuncionaWD40Tornillo.
 * Corte transversal metálico de un tornillo oxidado con la rosca iluminándose en cian
 * al entrar el líquido penetrante.
 */
export const CoverFrame: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: WD40_PALETTE.bgGraphite, overflow: "hidden" }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <TechnicalSvgDefs prefix="cov50" />
        <TechnicalGridBackdrop prefix="cov50" />

        {/* Halo radial cian enfocado en la zona de penetración */}
        <circle
          cx={540}
          cy={1020}
          r={430}
          fill="rgba(56, 189, 248, 0.08)"
        />

        {/* Corte transversal del tornillo oxidado con infiltración cian progresiva */}
        <g transform="translate(0, 120)">
          <CutawayBoltThreads
            prefix="cov50"
            rustLevel={0.95}
            fluidProgress={0.72}
            cleanSheen={0.55}
          />

          {/* Cánula fina de aerosol entrando desde la derecha superior */}
          <g transform="translate(760, 625) rotate(-22)">
            <rect
              x={0}
              y={-7}
              width={290}
              height={14}
              rx={7}
              fill="#EF4444"
              stroke="#FCA5A5"
              strokeWidth={1.5}
            />
            <rect x={-12} y={-9} width={18} height={18} rx={4} fill="#E2E8F0" />
          </g>

          {/* Chorro fino cian penetrando por el cuello de la rosca */}
          <path
            d="M 744 636 Q 698 660 688 725"
            fill="none"
            stroke={WD40_PALETTE.fluidBright}
            strokeWidth={8}
            strokeLinecap="round"
            filter="url(#cov50-glow-cyan)"
          />
          <circle cx={726} cy={654} r={5} fill={WD40_PALETTE.fluidBright} opacity={0.85} />
          <circle cx={708} cy={676} r={6} fill={WD40_PALETTE.fluidCore} opacity={0.85} />
          <circle cx={695} cy={704} r={4.5} fill={WD40_PALETTE.fluidBright} opacity={0.9} />
          <circle cx={734} cy={674} r={3.5} fill={WD40_PALETTE.fluidBright} opacity={0.65} />

          {/* Cotas técnicas editoriales */}
          <g fontFamily={BLUEPRINT_FONTS.sans} fontWeight={800}>
            {/* Cota izquierda: óxido */}
            <line
              x1={230}
              y1={1165}
              x2={378}
              y2={1165}
              stroke={WD40_PALETTE.rustBright}
              strokeWidth={2.5}
              strokeDasharray="6 6"
            />
            <circle cx={378} cy={1165} r={6} fill={WD40_PALETTE.rustBright} />
            <rect
              x={64}
              y={1135}
              width={170}
              height={58}
              rx={12}
              fill="rgba(15, 23, 42, 0.92)"
              stroke={WD40_PALETTE.rustCore}
              strokeWidth={2}
            />
            <text x={149} y={1173} textAnchor="middle" fill={WD40_PALETTE.rustBright} fontSize={28}>
              ÓXIDO
            </text>

            {/* Cota derecha: capilaridad */}
            <line
              x1={702}
              y1={865}
              x2={835}
              y2={865}
              stroke={WD40_PALETTE.fluidCore}
              strokeWidth={2.5}
            />
            <circle cx={702} cy={865} r={6} fill={WD40_PALETTE.fluidBright} />
            <rect
              x={818}
              y={835}
              width={210}
              height={58}
              rx={12}
              fill="rgba(15, 23, 42, 0.92)"
              stroke={WD40_PALETTE.fluidCore}
              strokeWidth={2}
            />
            <text x={923} y={873} textAnchor="middle" fill={WD40_PALETTE.fluidBright} fontSize={26}>
              CAPILARIDAD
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
            "linear-gradient(180deg, rgba(11, 18, 32, 0.94) 0%, rgba(11, 18, 32, 0.55) 26%, rgba(11, 18, 32, 0) 45%)",
          pointerEvents: "none",
        }}
      />

      {/* Título principal en zona segura superior (sin subtítulos) */}
      <div
        style={{
          position: "absolute",
          top: 132,
          left: 56,
          right: 56,
          textAlign: "center",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: "rgba(56, 189, 248, 0.14)",
            color: WD40_PALETTE.fluidBright,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 28,
            fontWeight: 800,
            padding: "8px 28px",
            borderRadius: 999,
            border: `2px solid ${WD40_PALETTE.fluidCore}`,
            marginBottom: 26,
            letterSpacing: "0.1em",
          }}
        >
          <span>CORTE TRANSVERSAL · WD-40</span>
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 84,
            fontWeight: 900,
            lineHeight: 1.05,
            color: WD40_PALETTE.textPrimary,
            textShadow: "0 12px 34px rgba(2, 6, 23, 0.85)",
            letterSpacing: "-0.015em",
          }}
        >
          ¿CÓMO DESTRABA{" "}
          <span style={{ color: WD40_PALETTE.fluidCore }}>UN TORNILLO?</span>
        </h1>
      </div>
    </AbsoluteFill>
  );
};
