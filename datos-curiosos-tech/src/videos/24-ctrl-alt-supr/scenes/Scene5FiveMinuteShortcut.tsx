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
 * Escena 5 (Párrafo 5) — 5 minutos y una combinación imposible de errar.
 * Primer plano cenital de un teclado mecánico vintage:
 * - Mano izquierda presiona Ctrl + Alt
 * - Mano derecha presiona Supr en el extremo opuesto ("Combinación imposible por accidente")
 * - Un pulso verde menta (#34D399) viaja por el cable directo a la CPU y reinicia la pantalla en 1 segundo.
 */
export const Scene5FiveMinuteShortcut: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CTRL_ALT_SCENES.scene5FiveMinuteShortcut;

  const kbEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 195),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Secuencia de pulsación: Ctrl (295), Alt (312), Supr (328)
  const ctrlPressed = frame >= 295;
  const altPressed = frame >= 312;
  const suprPressed = frame >= 328;

  const leftHandIn = spring({
    frame: Math.max(0, frame - 260),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const rightHandIn = spring({
    frame: Math.max(0, frame - 285),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  // Pulso verde menta viajando por el cable del teclado hacia la CPU (frames 330..366)
  const signalProgress = interpolate(frame, [330, 366], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isRebooted = frame >= 364;
  const rebootPop = spring({
    frame: Math.max(0, frame - 364),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  return (
    <CrossSectionStage
      subtitles={CTRL_ALT_SUBTITLES.scene5FiveMinuteShortcut}
      durationInFrames={durationInFrames}
      stageBackground="linear-gradient(180deg, #131F33 0%, #19243A 56%, #111827 100%)"
      stageBorderColor={
        suprPressed
          ? "rgba(52, 211, 153, 0.55)"
          : "rgba(56, 189, 248, 0.3)"
      }
    >
      {/* Badge superior: "Combinación imposible por accidente" */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(badgePop, [0, 1], [0.5, 1])})`,
          opacity: badgePop,
          zIndex: 16,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: `4px solid ${CTRL_ALT_PALETTE.mint}`,
            borderRadius: 999,
            padding: "14px 34px",
            boxShadow: "0 0 32px rgba(52, 211, 153, 0.4)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              color: CTRL_ALT_PALETTE.mint,
              whiteSpace: "nowrap",
            }}
          >
            Combinación imposible por accidente
          </span>
        </div>
      </div>

      {/* Escena cenital SVG: Teclado mecánico vintage + manos + cable con pulso + CPU + mini CRT */}
      <svg
        width={992}
        height={1100}
        viewBox="0 0 992 1100"
        fill="none"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* ============================================================= */}
        {/* TECLADO MECÁNICO VINTAGE CENITAL (IBM MODEL F)                */}
        {/* ============================================================= */}
        <g
          transform={`translate(66, ${interpolate(kbEnter, [0, 1], [190, 150])})`}
          opacity={kbEnter}
        >
          {/* Carcasa beige vintage */}
          <rect
            x={0}
            y={0}
            width={860}
            height={360}
            rx={28}
            fill={CTRL_ALT_PALETTE.beigeCase}
            stroke="#0F172A"
            strokeWidth={7}
          />
          {/* Marco interior oscuro de las teclas */}
          <rect
            x={26}
            y={28}
            width={808}
            height={304}
            rx={18}
            fill="#1E293B"
            stroke="#0F172A"
            strokeWidth={4}
          />

          {/* Teclas estándar (filas 0..2) */}
          {[0, 1, 2].map((row) =>
            Array.from({ length: 12 }).map((_, col) => (
              <rect
                key={`k-${row}-${col}`}
                x={44 + col * 64}
                y={46 + row * 68}
                width={54}
                height={54}
                rx={10}
                fill="#D6CEB8"
                stroke="#0F172A"
                strokeWidth={3.5}
              />
            ))
          )}

          {/* Fila inferior: CTRL (izquierda), ALT (izquierda), barra espaciadora, SUPR (extremo derecho) */}
          {/* Tecla CTRL */}
          <g
            style={{
              filter: ctrlPressed
                ? `drop-shadow(0 0 20px ${CTRL_ALT_PALETTE.mint})`
                : "none",
            }}
          >
            <rect
              x={44}
              y={252}
              width={106}
              height={60}
              rx={12}
              fill={ctrlPressed ? CTRL_ALT_PALETTE.mint : "#94A3B8"}
              stroke="#0F172A"
              strokeWidth={4}
            />
            <text
              x={97}
              y={290}
              textAnchor="middle"
              fill={ctrlPressed ? "#052E16" : "#0F172A"}
              fontFamily={BLUEPRINT_FONTS.mono}
              fontSize={24}
              fontWeight={900}
            >
              Ctrl
            </text>
          </g>

          {/* Tecla ALT */}
          <g
            style={{
              filter: altPressed
                ? `drop-shadow(0 0 20px ${CTRL_ALT_PALETTE.mint})`
                : "none",
            }}
          >
            <rect
              x={166}
              y={252}
              width={96}
              height={60}
              rx={12}
              fill={altPressed ? CTRL_ALT_PALETTE.mint : "#94A3B8"}
              stroke="#0F172A"
              strokeWidth={4}
            />
            <text
              x={214}
              y={290}
              textAnchor="middle"
              fill={altPressed ? "#052E16" : "#0F172A"}
              fontFamily={BLUEPRINT_FONTS.mono}
              fontSize={24}
              fontWeight={900}
            >
              Alt
            </text>
          </g>

          {/* Barra espaciadora */}
          <rect
            x={280}
            y={252}
            width={384}
            height={60}
            rx={12}
            fill="#CBD5E1"
            stroke="#0F172A"
            strokeWidth={4}
          />

          {/* Tecla SUPR en el extremo opuesto */}
          <g
            style={{
              filter: suprPressed
                ? `drop-shadow(0 0 22px ${CTRL_ALT_PALETTE.cyan})`
                : "none",
            }}
          >
            <rect
              x={682}
              y={252}
              width={132}
              height={60}
              rx={12}
              fill={suprPressed ? CTRL_ALT_PALETTE.cyan : "#94A3B8"}
              stroke="#0F172A"
              strokeWidth={4}
            />
            <text
              x={748}
              y={290}
              textAnchor="middle"
              fill={suprPressed ? "#082F49" : "#0F172A"}
              fontFamily={BLUEPRINT_FONTS.mono}
              fontSize={24}
              fontWeight={900}
            >
              Supr
            </text>
          </g>

          {/* Arco de distancia entre mano izquierda y derecha */}
          <path
            d="M 155 344 Q 450 388 748 344"
            stroke={CTRL_ALT_PALETTE.amber}
            strokeWidth={4}
            strokeDasharray="10 10"
            opacity={badgePop * 0.85}
          />
          <text
            x={450}
            y={390}
            textAnchor="middle"
            fill={CTRL_ALT_PALETTE.amberLight}
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={20}
            fontWeight={800}
            opacity={badgePop}
          >
            2 MANOS OBLIGATORIAS ↔
          </text>
        </g>

        {/* Mano izquierda presionando Ctrl + Alt */}
        <g
          transform={`translate(${interpolate(leftHandIn, [0, 1], [-120, 74])}, ${interpolate(leftHandIn, [0, 1], [540, 405])})`}
          opacity={leftHandIn}
        >
          {/* Antebrazo camisa celeste */}
          <rect x={28} y={115} width={114} height={150} rx={44} fill="#BAE6FD" stroke="#0F172A" strokeWidth={6} />
          {/* Palma */}
          <rect x={16} y={56} width={154} height={96} rx={42} fill="#FBD5B5" stroke="#0F172A" strokeWidth={6} />
          {/* Dedo hacia Ctrl */}
          <rect x={30} y={8} width={34} height={74} rx={17} fill="#FBD5B5" stroke="#0F172A" strokeWidth={5} />
          {/* Dedo hacia Alt */}
          <rect x={122} y={12} width={34} height={72} rx={17} fill="#FBD5B5" stroke="#0F172A" strokeWidth={5} />
        </g>

        {/* Mano derecha presionando Supr en el extremo opuesto */}
        <g
          transform={`translate(${interpolate(rightHandIn, [0, 1], [940, 724])}, ${interpolate(rightHandIn, [0, 1], [540, 405])})`}
          opacity={rightHandIn}
        >
          {/* Antebrazo camisa celeste */}
          <rect x={38} y={115} width={114} height={150} rx={44} fill="#BAE6FD" stroke="#0F172A" strokeWidth={6} />
          {/* Palma */}
          <rect x={18} y={56} width={144} height={96} rx={42} fill="#FBD5B5" stroke="#0F172A" strokeWidth={6} />
          {/* Dedo hacia Supr */}
          <rect x={68} y={6} width={36} height={78} rx={18} fill="#FBD5B5" stroke="#0F172A" strokeWidth={5} />
        </g>

        {/* ============================================================= */}
        {/* CORTE TRANSVERSAL INFERIOR: CABLE -> CPU -> PANTALLA REINICIO */}
        {/* ============================================================= */}
        {/* Cable desde teclado hacia la CPU */}
        <path
          d="M 496 510 L 496 635 L 320 635 L 320 740"
          stroke="#475569"
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Pulso verde menta viajando por el cable */}
        {signalProgress > 0 ? (
          <path
            d="M 496 510 L 496 635 L 320 635 L 320 740"
            stroke={CTRL_ALT_PALETTE.mint}
            strokeWidth={10}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="410"
            strokeDashoffset={410 * (1 - signalProgress)}
            style={{
              filter: `drop-shadow(0 0 16px ${CTRL_ALT_PALETTE.mint})`,
            }}
          />
        ) : null}

        {/* Cable desde CPU hacia Monitor CRT */}
        <path
          d="M 426 832 L 548 832"
          stroke="#475569"
          strokeWidth={12}
          strokeLinecap="round"
        />
        {isRebooted ? (
          <path
            d="M 426 832 L 548 832"
            stroke={CTRL_ALT_PALETTE.cyan}
            strokeWidth={8}
            strokeLinecap="round"
            style={{
              filter: `drop-shadow(0 0 14px ${CTRL_ALT_PALETTE.cyan})`,
            }}
          />
        ) : null}

        {/* Bloque CPU 8088 en corte transversal */}
        <g
          transform="translate(214, 740)"
          style={{
            filter: isRebooted
              ? `drop-shadow(0 0 26px ${CTRL_ALT_PALETTE.mint}88)`
              : "none",
          }}
        >
          <rect
            x={0}
            y={0}
            width={212}
            height={186}
            rx={24}
            fill="#0F172A"
            stroke={isRebooted ? CTRL_ALT_PALETTE.mint : "#64748B"}
            strokeWidth={5}
          />
          {/* Pines metálicos del microprocesador */}
          {[36, 70, 104, 138, 172].map((x) => (
            <React.Fragment key={x}>
              <rect x={x} y={-14} width={10} height={14} rx={3} fill="#94A3B8" />
              <rect x={x} y={186} width={10} height={14} rx={3} fill="#94A3B8" />
            </React.Fragment>
          ))}
          <text
            x={106}
            y={82}
            textAnchor="middle"
            fill={isRebooted ? CTRL_ALT_PALETTE.mint : "#E2E8F0"}
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={34}
            fontWeight={900}
          >
            CPU
          </text>
          <text
            x={106}
            y={122}
            textAnchor="middle"
            fill={isRebooted ? "#A7F3D0" : "#94A3B8"}
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={20}
            fontWeight={800}
          >
            {isRebooted ? "SOFT RESET ⚡" : "INT 09h"}
          </text>
        </g>

        {/* Mini pantalla CRT que se reinicia en 1 segundo */}
        <g
          transform="translate(548, 728)"
          style={{
            filter: isRebooted
              ? `drop-shadow(0 0 28px ${CTRL_ALT_PALETTE.mint}77)`
              : `drop-shadow(0 0 18px ${CTRL_ALT_PALETTE.coral}44)`,
          }}
        >
          <rect
            x={0}
            y={0}
            width={286}
            height={210}
            rx={24}
            fill={CTRL_ALT_PALETTE.beigeCase}
            stroke="#0F172A"
            strokeWidth={6}
          />
          <rect
            x={22}
            y={22}
            width={242}
            height={166}
            rx={14}
            fill={isRebooted ? "#062118" : "#291014"}
            stroke={isRebooted ? CTRL_ALT_PALETTE.mint : CTRL_ALT_PALETTE.coral}
            strokeWidth={4}
          />
          <text
            x={143}
            y={94}
            textAnchor="middle"
            fill={isRebooted ? CTRL_ALT_PALETTE.mint : CTRL_ALT_PALETTE.coral}
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={26}
            fontWeight={900}
          >
            {isRebooted ? "REINICIO 1s ⚡" : "TILDADA ⚠️"}
          </text>
          <text
            x={143}
            y={136}
            textAnchor="middle"
            fill={isRebooted ? "#ECFDF5" : "#FCA5A5"}
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={20}
            fontWeight={700}
          >
            {isRebooted ? "LISTA PARA USAR ✓" : "ESPERANDO..."}
          </text>
        </g>
      </svg>

      {/* Flash sutil de reinicio instantáneo */}
      {isRebooted ? (
        <div
          style={{
            position: "absolute",
            bottom: 42,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${interpolate(rebootPop, [0, 1], [0.55, 1])})`,
            opacity: rebootPop,
          }}
        >
          <div
            style={{
              backgroundColor: CTRL_ALT_PALETTE.mint,
              borderRadius: 999,
              padding: "10px 30px",
              boxShadow: "0 0 28px rgba(52, 211, 153, 0.65)",
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.mono,
                fontSize: 26,
                fontWeight: 900,
                color: "#052E16",
              }}
            >
              ⚡ CREADO EN 5 MINUTOS • REINICIO EN 1 SEGUNDO
            </span>
          </div>
        </div>
      ) : null}
    </CrossSectionStage>
  );
};
