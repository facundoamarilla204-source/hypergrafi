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

/**
 * Escena 2 (Párrafo 2) — No era para el público.
 * Cartel limpio estilo blueprint: un teclado técnico rodeado por una etiqueta
 * amarilla vibrante ("Uso interno • No para usuarios 🔒").
 */
export const Scene2InternalBlueprint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CTRL_ALT_SCENES.scene2InternalBlueprint;

  const boardEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const tagPop = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const stampPop = spring({
    frame: Math.max(0, frame - 148),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const pulse = 0.65 + Math.sin(frame * 0.14) * 0.25;

  return (
    <CrossSectionStage
      subtitles={CTRL_ALT_SUBTITLES.scene2InternalBlueprint}
      durationInFrames={durationInFrames}
      stageBackground="linear-gradient(180deg, #0D213F 0%, #0F1E38 55%, #0B162C 100%)"
      stageBorderColor="rgba(56, 189, 248, 0.35)"
    >
      {/* Fondo blueprint técnico con grilla y cotas */}
      <svg
        width={992}
        height={1100}
        viewBox="0 0 992 1100"
        fill="none"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Grilla blueprint */}
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 56}
            y1={0}
            x2={i * 56}
            y2={1100}
            stroke="#38BDF8"
            strokeWidth={1}
            opacity={0.12}
          />
        ))}
        {Array.from({ length: 20 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1={0}
            y1={i * 56}
            x2={992}
            y2={i * 56}
            stroke="#38BDF8"
            strokeWidth={1}
            opacity={0.12}
          />
        ))}

        {/* Marco de plano de ingeniería */}
        <rect
          x={42}
          y={42}
          width={908}
          height={1016}
          rx={24}
          stroke="#38BDF8"
          strokeWidth={3}
          strokeOpacity={0.35}
          strokeDasharray="14 10"
        />

        {/* Cabecera técnica del plano */}
        <text
          x={74}
          y={96}
          fill="#7DD3FC"
          fontFamily={BLUEPRINT_FONTS.mono}
          fontSize={22}
          fontWeight={800}
          letterSpacing="0.08em"
        >
          SPEC // IBM-5150-KB-INT09
        </text>
        <text
          x={918}
          y={96}
          textAnchor="end"
          fill="#FBBF24"
          fontFamily={BLUEPRINT_FONTS.mono}
          fontSize={22}
          fontWeight={800}
        >
          CONFIDENCIAL
        </text>

        {/* Teclado estilo plano técnico en el centro */}
        <g
          transform={`translate(96, ${interpolate(boardEnter, [0, 1], [380, 320])})`}
          opacity={boardEnter}
        >
          {/* Chasis del teclado */}
          <rect
            x={0}
            y={0}
            width={800}
            height={316}
            rx={28}
            fill="rgba(15, 23, 42, 0.85)"
            stroke="#38BDF8"
            strokeWidth={5}
            style={{ filter: "drop-shadow(0 0 24px rgba(56, 189, 248, 0.28))" }}
          />
          {/* Filas de teclas esquemáticas */}
          {[0, 1, 2, 3].map((row) =>
            Array.from({ length: 12 }).map((_, col) => {
              const x = 32 + col * 62;
              const y = 34 + row * 62;
              const isCtrl = row === 3 && col === 0;
              const isAlt = row === 3 && col === 2;
              const isSupr = row === 3 && col === 11;
              const isSpecial = isCtrl || isAlt || isSupr;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width={52}
                  height={48}
                  rx={9}
                  fill={
                    isSpecial
                      ? "rgba(52, 211, 153, 0.28)"
                      : "rgba(56, 189, 248, 0.1)"
                  }
                  stroke={isSpecial ? CTRL_ALT_PALETTE.mint : "#38BDF8"}
                  strokeWidth={isSpecial ? 4 : 2}
                  strokeOpacity={isSpecial ? 0.95 : 0.45}
                />
              );
            })
          )}
          {/* Etiquetas de teclas destacadas */}
          <text x={58} y={252} textAnchor="middle" fill={CTRL_ALT_PALETTE.mint} fontFamily={BLUEPRINT_FONTS.mono} fontSize={15} fontWeight={900}>
            CTRL
          </text>
          <text x={182} y={252} textAnchor="middle" fill={CTRL_ALT_PALETTE.mint} fontFamily={BLUEPRINT_FONTS.mono} fontSize={15} fontWeight={900}>
            ALT
          </text>
          <text x={740} y={252} textAnchor="middle" fill={CTRL_ALT_PALETTE.cyan} fontFamily={BLUEPRINT_FONTS.mono} fontSize={14} fontWeight={900}>
            SUPR
          </text>

          {/* Arco punteado amarillo rodeando el teclado */}
          <rect
            x={-22}
            y={-22}
            width={844}
            height={360}
            rx={38}
            stroke={CTRL_ALT_PALETTE.amber}
            strokeWidth={5}
            strokeDasharray="18 14"
            opacity={pulse}
            style={{ filter: "drop-shadow(0 0 18px rgba(251, 191, 36, 0.55))" }}
          />
        </g>

        {/* Líneas de cota inferior */}
        <line x1={120} y1={724} x2={872} y2={724} stroke="#38BDF8" strokeWidth={2.5} opacity={0.45} />
        <line x1={120} y1={710} x2={120} y2={738} stroke="#38BDF8" strokeWidth={2.5} opacity={0.45} />
        <line x1={872} y1={710} x2={872} y2={738} stroke="#38BDF8" strokeWidth={2.5} opacity={0.45} />
      </svg>

      {/* Etiqueta amarilla principal rodeando el teclado */}
      <div
        style={{
          position: "absolute",
          top: 158,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(tagPop, [0, 1], [0.45, 1])})`,
          opacity: tagPop,
          zIndex: 12,
        }}
      >
        <div
          style={{
            backgroundColor: CTRL_ALT_PALETTE.amber,
            border: "5px solid #FFFBEB",
            borderRadius: 28,
            padding: "20px 38px",
            boxShadow:
              "0 0 42px rgba(251, 191, 36, 0.55), 0 16px 34px rgba(0,0,0,0.45)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 38,
              fontWeight: 900,
              color: "#0F172A",
              whiteSpace: "nowrap",
            }}
          >
            Uso interno • No para usuarios 🔒
          </span>
        </div>
      </div>

      {/* Sello inferior "SOLO LABORATORIO" */}
      <div
        style={{
          position: "absolute",
          bottom: 130,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(stampPop, [0, 1], [1.4, 1])}) rotate(-3deg)`,
          opacity: stampPop,
          zIndex: 12,
        }}
      >
        <div
          style={{
            border: `5px solid ${CTRL_ALT_PALETTE.coral}`,
            backgroundColor: "rgba(255, 107, 74, 0.14)",
            borderRadius: 20,
            padding: "16px 42px",
            boxShadow: "0 0 28px rgba(255, 107, 74, 0.35)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.mono,
              fontSize: 34,
              fontWeight: 900,
              color: CTRL_ALT_PALETTE.coral,
              letterSpacing: "0.08em",
            }}
          >
            SOLO INGENIEROS • NO PÚBLICO
          </span>
        </div>
      </div>
    </CrossSectionStage>
  );
};
