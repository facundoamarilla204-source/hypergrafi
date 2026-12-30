import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  CartoonLightningBolt,
  CartoonRain,
  CartoonStickman,
  RAYOS_PALETTE,
  StormClouds,
} from "./StormCartoonStage";

/**
 * Portada embebida 1080×1920 (sin subtítulos superpuestos) para Tech49RayosNoVanEnLineaRecta.
 * Stickman mirando hacia arriba bajo una tormenta mientras un rayo amarillo/cian baja en zigzag.
 */
export const CoverFrame: React.FC = () => {
  const mainBolt =
    "590,340 500,540 645,695 455,910 610,1085 430,1320 555,1520";
  const leftBranch = "500,540 355,665 390,775";
  const rightBranch = "645,695 795,840 745,985";

  return (
    <AbsoluteFill style={{ backgroundColor: RAYOS_PALETTE.skyTop, overflow: "hidden" }}>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="coverStormSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070B19" />
            <stop offset="45%" stopColor="#122146" />
            <stop offset="78%" stopColor="#1C3764" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <radialGradient id="coverBoltGlow" cx="52%" cy="48%" r="48%">
            <stop offset="0%" stopColor="rgba(34, 211, 238, 0.45)" />
            <stop offset="45%" stopColor="rgba(250, 204, 21, 0.16)" />
            <stop offset="100%" stopColor="rgba(9, 13, 30, 0)" />
          </radialGradient>
        </defs>

        {/* Cielo dramático de tormenta */}
        <rect x={0} y={0} width={1080} height={1920} fill="url(#coverStormSky)" />
        <rect x={0} y={0} width={1080} height={1920} fill="url(#coverBoltGlow)" />

        {/* Siluetas urbanas en perspectiva */}
        <path
          d="M 0 1440 L 0 1120 L 145 1070 L 145 1440 Z"
          fill="#101A33"
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={8}
        />
        <path
          d="M 915 1440 L 915 1050 L 1080 1110 L 1080 1440 Z"
          fill="#101A33"
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={8}
        />

        {/* Calle mojada en perspectiva profunda */}
        <polygon
          points="0,1440 1080,1440 1080,1920 0,1920"
          fill={RAYOS_PALETTE.groundDark}
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={8}
        />
        <polygon
          points="360,1440 720,1440 990,1920 90,1920"
          fill={RAYOS_PALETTE.roadDark}
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={8}
        />
        {/* Reflejo eléctrico en el asfalto mojado */}
        <ellipse
          cx={540}
          cy={1580}
          rx={190}
          ry={36}
          fill="rgba(34, 211, 238, 0.28)"
        />
        <ellipse
          cx={540}
          cy={1570}
          rx={95}
          ry={18}
          fill="rgba(250, 204, 21, 0.42)"
        />

        {/* Lluvia y nubes cel-shaded */}
        <CartoonRain frame={14} count={36} opacity={0.45} />
        <StormClouds frame={0} flashIntensity={0.85} yOffset={-10} />

        {/* Rayo en zigzag amarillo/cian */}
        <CartoonLightningBolt
          points={leftBranch}
          thickness={10}
          color={RAYOS_PALETTE.electricCyan}
          glowColor={RAYOS_PALETTE.electricCyan}
        />
        <CartoonLightningBolt
          points={rightBranch}
          thickness={11}
          color={RAYOS_PALETTE.electricCyan}
          glowColor={RAYOS_PALETTE.electricCyan}
        />
        <CartoonLightningBolt
          points={mainBolt}
          thickness={24}
          color={RAYOS_PALETTE.electricYellow}
          glowColor={RAYOS_PALETTE.electricCyan}
        />

        {/* Línea recta punteada tachada a la izquierda para reforzar el gancho visual */}
        <line
          x1={255}
          y1={560}
          x2={255}
          y2={1320}
          stroke="rgba(255, 253, 245, 0.45)"
          strokeWidth={8}
          strokeDasharray="22 20"
          strokeLinecap="round"
        />
        <g transform="translate(255, 920) rotate(-10)">
          <rect
            x={-68}
            y={-42}
            width={136}
            height={84}
            rx={18}
            fill={RAYOS_PALETTE.dangerRed}
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={7}
          />
          <text
            x={0}
            y={18}
            textAnchor="middle"
            fill="#FFFDF5"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontWeight={900}
            fontSize={48}
          >
            ✕ NO
          </text>
        </g>

        {/* Stickman expresivo mirando hacia arriba */}
        <CartoonStickman
          x={290}
          y={1595}
          scale={1.48}
          pose="lookUpShock"
          shirtColor="#F97316"
          frame={10}
        />
      </svg>

      {/* Degradado superior para contraste impecable del título */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(7, 11, 25, 0.88) 0%, rgba(7, 11, 25, 0.35) 26%, rgba(7, 11, 25, 0) 48%)",
          pointerEvents: "none",
        }}
      />

      {/* Título principal en zona segura superior (sin subtítulos) */}
      <div
        style={{
          position: "absolute",
          top: 138,
          left: 48,
          right: 48,
          textAlign: "center",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: RAYOS_PALETTE.electricCyan,
            color: RAYOS_PALETTE.ink,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 900,
            padding: "8px 30px",
            borderRadius: 999,
            border: `5px solid ${RAYOS_PALETTE.ink}`,
            boxShadow: `0 7px 0 ${RAYOS_PALETTE.ink}`,
            marginBottom: 22,
            letterSpacing: "0.06em",
          }}
        >
          ⚡ FÍSICA EN 1 MINUTO
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 90,
            fontWeight: 900,
            lineHeight: 1.02,
            color: RAYOS_PALETTE.whiteCore,
            WebkitTextStroke: `4.5px ${RAYOS_PALETTE.ink}`,
            paintOrder: "stroke fill",
            textShadow: `0 10px 0 ${RAYOS_PALETTE.ink}, 0 22px 40px rgba(0, 0, 0, 0.78)`,
          }}
        >
          ¿POR QUÉ HACEN{" "}
          <span style={{ color: RAYOS_PALETTE.electricYellow }}>ZIGZAG?</span>
        </h1>
      </div>
    </AbsoluteFill>
  );
};
