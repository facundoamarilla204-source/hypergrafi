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

const MODERN_HOMES = [
  { x: 96, y: 556, label: "Buenos Aires", trigger: 210 },
  { x: 376, y: 556, label: "Madrid", trigger: 232 },
  { x: 656, y: 556, label: "Tokio", trigger: 254 },
  { x: 96, y: 760, label: "CDMX", trigger: 276 },
  { x: 376, y: 760, label: "Nueva York", trigger: 298 },
  { x: 656, y: 760, label: "Bogotá", trigger: 320 },
] as const;

/**
 * Escena 6 (Párrafo 6) — De atajo de laboratorio a salvavidas mundial.
 * Del teclado del laboratorio salen ondas luminosas cian (#38BDF8) que viajan hacia
 * millones de pequeños escritorios modernos iluminados en distintas casas
 * ("El salvavidas de millones 💻✅").
 */
export const Scene6GlobalLifesaver: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CTRL_ALT_SCENES.scene6GlobalLifesaver;

  const labEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 360),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const wavesActive = frame >= 155;

  return (
    <CrossSectionStage
      subtitles={CTRL_ALT_SUBTITLES.scene6GlobalLifesaver}
      durationInFrames={durationInFrames}
      stageBackground="linear-gradient(180deg, #0E1B33 0%, #12213B 55%, #0D1729 100%)"
      stageBorderColor="rgba(56, 189, 248, 0.45)"
    >
      <svg
        width={992}
        height={1100}
        viewBox="0 0 992 1100"
        fill="none"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Estrellas sutiles de cielo nocturno global */}
        {[
          [110, 90],
          [240, 66],
          [780, 80],
          [880, 140],
          [140, 260],
          [860, 290],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={3} fill="#BAE6FD" opacity={0.45} />
        ))}

        {/* ============================================================= */}
        {/* ONDAS LUMINOSAS CIAN SALIENDO DEL TECLADO DEL LABORATORIO     */}
        {/* ============================================================= */}
        {wavesActive ? (
          <g
            style={{
              filter: `drop-shadow(0 0 18px ${CTRL_ALT_PALETTE.cyan})`,
            }}
          >
            {[0, 1, 2, 3].map((idx) => {
              const cycle = ((frame - 155 + idx * 28) % 112) / 112;
              const radius = 95 + cycle * 470;
              const opacity = Math.sin(cycle * Math.PI) * 0.72;
              return (
                <circle
                  key={idx}
                  cx={496}
                  cy={246}
                  r={radius}
                  stroke={
                    idx % 2 === 0 ? CTRL_ALT_PALETTE.cyan : CTRL_ALT_PALETTE.mint
                  }
                  strokeWidth={5}
                  strokeDasharray="16 12"
                  opacity={opacity}
                />
              );
            })}
          </g>
        ) : null}

        {/* ============================================================= */}
        {/* TECLADO CLÁSICO DEL LABORATORIO IBM (ORIGEN SUPERIOR)         */}
        {/* ============================================================= */}
        <g
          transform={`translate(246, ${interpolate(labEnter, [0, 1], [150, 118])})`}
          opacity={labEnter}
        >
          {/* Halo cian detrás del teclado */}
          <ellipse
            cx={250}
            cy={128}
            rx={265}
            ry={110}
            fill={CTRL_ALT_PALETTE.cyan}
            opacity={wavesActive ? 0.14 : 0.05}
          />
          {/* Chasis vintage */}
          <rect
            x={20}
            y={46}
            width={460}
            height={164}
            rx={22}
            fill={CTRL_ALT_PALETTE.beigeCase}
            stroke="#0F172A"
            strokeWidth={6}
          />
          <rect x={40} y={66} width={420} height={124} rx={12} fill="#1E293B" />

          {/* Teclas iluminadas Ctrl + Alt + Supr */}
          <rect
            x={54}
            y={132}
            width={74}
            height={44}
            rx={8}
            fill={CTRL_ALT_PALETTE.mint}
            style={{ filter: `drop-shadow(0 0 14px ${CTRL_ALT_PALETTE.mint})` }}
          />
          <text x={91} y={160} textAnchor="middle" fill="#052E16" fontFamily={BLUEPRINT_FONTS.mono} fontSize={18} fontWeight={900}>
            Ctrl
          </text>

          <rect
            x={138}
            y={132}
            width={66}
            height={44}
            rx={8}
            fill={CTRL_ALT_PALETTE.mint}
            style={{ filter: `drop-shadow(0 0 14px ${CTRL_ALT_PALETTE.mint})` }}
          />
          <text x={171} y={160} textAnchor="middle" fill="#052E16" fontFamily={BLUEPRINT_FONTS.mono} fontSize={18} fontWeight={900}>
            Alt
          </text>

          <rect x={216} y={132} width={144} height={44} rx={8} fill="#64748B" />

          <rect
            x={372}
            y={132}
            width={74}
            height={44}
            rx={8}
            fill={CTRL_ALT_PALETTE.cyan}
            style={{ filter: `drop-shadow(0 0 14px ${CTRL_ALT_PALETTE.cyan})` }}
          />
          <text x={409} y={160} textAnchor="middle" fill="#082F49" fontFamily={BLUEPRINT_FONTS.mono} fontSize={18} fontWeight={900}>
            Supr
          </text>

          {/* Filas superiores decorativas */}
          <rect x={54} y={78} width={392} height={42} rx={8} fill="#334155" />

          {/* Etiqueta "LAB IBM • 1981" */}
          <rect x={144} y={8} width={212} height={36} rx={18} fill="#0F172A" stroke={CTRL_ALT_PALETTE.amber} strokeWidth={3} />
          <text x={250} y={32} textAnchor="middle" fill={CTRL_ALT_PALETTE.amberLight} fontFamily={BLUEPRINT_FONTS.mono} fontSize={18} fontWeight={900}>
            LAB IBM • 1981
          </text>
        </g>

        {/* ============================================================= */}
        {/* MILLONES DE ESCRITORIOS MODERNOS EN DISTINTAS CASAS           */}
        {/* ============================================================= */}
        {MODERN_HOMES.map((home) => {
          const saved = frame >= home.trigger;
          const pop = spring({
            frame: Math.max(0, frame - (home.trigger - 35)),
            fps,
            config: FRIENDLY_SPRING.pop,
          });
          const savedGlow = saved ? CTRL_ALT_PALETTE.mint : CTRL_ALT_PALETTE.coral;

          return (
            <g
              key={home.label}
              transform={`translate(${home.x}, ${home.y}) scale(${interpolate(pop, [0, 1], [0.75, 1])})`}
              opacity={pop}
            >
              {/* Casa / habitación en corte transversal miniatura */}
              <rect
                x={0}
                y={0}
                width={240}
                height={172}
                rx={22}
                fill="#162238"
                stroke={saved ? CTRL_ALT_PALETTE.cyan : "#334155"}
                strokeWidth={saved ? 4 : 3}
                style={{
                  filter: saved
                    ? "drop-shadow(0 0 18px rgba(56, 189, 248, 0.35))"
                    : "none",
                }}
              />
              {/* Techo casita sutil */}
              <path
                d="M 18 0 L 120 -26 L 222 0"
                fill="#1E293B"
                stroke={saved ? CTRL_ALT_PALETTE.cyan : "#475569"}
                strokeWidth={3.5}
                strokeLinejoin="round"
              />

              {/* Escritorio y monitor miniatura */}
              <rect x={28} y={118} width={184} height={12} rx={5} fill="#475569" />
              <rect
                x={68}
                y={40}
                width={104}
                height={68}
                rx={10}
                fill="#091121"
                stroke={savedGlow}
                strokeWidth={4}
              />
              <rect x={110} y={108} width={20} height={10} fill="#64748B" />

              {/* Estado en pantalla */}
              <text
                x={120}
                y={82}
                textAnchor="middle"
                fill={savedGlow}
                fontFamily={BLUEPRINT_FONTS.mono}
                fontSize={22}
                fontWeight={900}
              >
                {saved ? "OK ✓" : "ERR"}
              </text>

              {/* Ciudad */}
              <text
                x={120}
                y={156}
                textAnchor="middle"
                fill="#CBD5E1"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={20}
                fontWeight={800}
              >
                {home.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Badge inferior: "El salvavidas de millones 💻✅" */}
      <div
        style={{
          position: "absolute",
          bottom: 52,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(badgePop, [0, 1], [0.5, 1])})`,
          opacity: badgePop,
          zIndex: 15,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.95)",
            border: `4px solid ${CTRL_ALT_PALETTE.cyan}`,
            borderRadius: 999,
            padding: "16px 38px",
            boxShadow:
              "0 0 38px rgba(56, 189, 248, 0.48), 0 16px 32px rgba(0,0,0,0.45)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 38,
              fontWeight: 900,
              color: "#ECFDF5",
              whiteSpace: "nowrap",
            }}
          >
            El salvavidas de millones 💻✅
          </span>
        </div>
      </div>
    </CrossSectionStage>
  );
};
