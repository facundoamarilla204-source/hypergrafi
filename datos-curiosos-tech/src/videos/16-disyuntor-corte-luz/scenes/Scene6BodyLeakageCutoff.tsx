import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { CrossSectionStage } from "../components/CrossSectionStage";
import { CROSS_SECTION_PALETTE, DISYUNTOR_CORTE_LUZ_SCENES } from "../script";
import {
  GlowFilterDefs,
  MinimalCharacterSvg,
  Point2D,
  polylineToPathD,
  PulseDotsOnPath,
  SparkBurstSvg,
} from "../svg/HouseCrossSectionArt";

const KITCHEN_WIRE_IN: Point2D[] = [
  { x: 256, y: 392 },
  { x: 842, y: 392 },
  { x: 842, y: 540 },
];

const KITCHEN_WIRE_RETURN: Point2D[] = [
  { x: 842, y: 760 },
  { x: 842, y: 848 },
  { x: 256, y: 848 },
];

const BODY_LEAK_PATH: Point2D[] = [
  { x: 760, y: 696 },
  { x: 678, y: 702 },
  { x: 664, y: 758 },
  { x: 664, y: 868 },
];

export const Scene6BodyLeakageCutoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    DISYUNTOR_CORTE_LUZ_SCENES.scene6BodyLeakageCutoff;

  const LEAK_START = 46;
  const DETECT_FRAME = 138;
  const CUTOFF_FRAME = 192;

  const isLeaking = frame >= LEAK_START && frame < CUTOFF_FRAME;
  const isDetected = frame >= DETECT_FRAME;
  const isTripped = frame >= CUTOFF_FRAME;

  const sparkProgress = interpolate(
    frame,
    [LEAK_START, LEAK_START + 38],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const imbalancePop = spring({
    frame: Math.max(0, frame - DETECT_FRAME),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const clackPop = spring({
    frame: Math.max(0, frame - CUTOFF_FRAME),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const safePop = spring({
    frame: Math.max(0, frame - (CUTOFF_FRAME + 22)),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const shakeX =
    frame >= CUTOFF_FRAME && frame < CUTOFF_FRAME + 12
      ? Math.sin((frame - CUTOFF_FRAME) * 2.3) *
        interpolate(frame, [CUTOFF_FRAME, CUTOFF_FRAME + 12], [8, 0])
      : 0;

  const flashRingProgress = interpolate(
    frame,
    [DETECT_FRAME, DETECT_FRAME + 48],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <CrossSectionStage
      subtitle="Si la corriente se fuga por tu cuerpo, el disyuntor corta en 30 ms"
      keywords={["fuga", "cuerpo", "corta", "30", "ms"]}
      subtitleAccent={
        isTripped
          ? CROSS_SECTION_PALETTE.mint
          : isLeaking
            ? CROSS_SECTION_PALETTE.coral
            : CROSS_SECTION_PALETTE.mint
      }
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <div
        style={{
          width: 1080,
          height: 1100,
          transform: `translateX(${shakeX}px)`,
        }}
      >
        <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
          <GlowFilterDefs prefix="s6" />

          {/* Fondo oscuro */}
          <rect width={1080} height={1100} fill="#0F172A" />

          {/* Corte transversal cocina + tablero izquierdo */}
          <rect
            x={50}
            y={146}
            width={980}
            height={790}
            rx={24}
            fill="#1E293B"
            stroke="#475569"
            strokeWidth={10}
          />
          {/* Pared técnica tablero */}
          <rect x={64} y={160} width={250} height={762} fill="#162135" />
          {/* Cocina */}
          <rect
            x={314}
            y={160}
            width={702}
            height={762}
            fill={isTripped ? "#121B2D" : "#223147"}
          />
          {/* Piso cocina (tierra/ground) */}
          <rect x={314} y={866} width={702} height={56} fill="#2A374B" />
          <line x1={314} y1={160} x2={314} y2={922} stroke="#334155" strokeWidth={10} />

          {/* Lámpara colgante cocina */}
          <line x1={610} y1={160} x2={610} y2={236} stroke="#64748B" strokeWidth={5} />
          <path
            d="M 572 256 Q 610 220 648 256 Z"
            fill={isTripped ? "#475569" : "#FBBF24"}
          />
          {!isTripped ? (
            <ellipse cx={610} cy={455} rx={340} ry={250} fill="url(#s6-lamp-cone)" />
          ) : null}

          {/* Heladera con falla (derecha) */}
          <g transform="translate(766, 514)">
            <rect
              x={0}
              y={0}
              width={176}
              height={352}
              rx={22}
              fill={isTripped ? "#334155" : "url(#s6-fridge-grad)"}
              stroke={isLeaking ? CROSS_SECTION_PALETTE.coral : "#1E293B"}
              strokeWidth={isLeaking ? 6 : 4}
              filter={isLeaking ? "url(#s6-coral-glow)" : undefined}
            />
            <line x1={6} y1={124} x2={170} y2={124} stroke="#64748B" strokeWidth={5} />
            <rect x={18} y={44} width={12} height={52} rx={6} fill="#64748B" />
            <rect x={18} y={154} width={12} height={84} rx={6} fill="#64748B" />
          </g>

          {/* =============================================================== */}
          {/* CABLES DE ENTRADA (100%) Y RETORNO (85% cuando hay fuga)        */}
          {/* =============================================================== */}
          <path
            d={polylineToPathD(KITCHEN_WIRE_IN)}
            stroke={isTripped ? "#334155" : CROSS_SECTION_PALETTE.mint}
            strokeWidth={12}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={isTripped ? undefined : "url(#s6-mint-glow)"}
          />
          {!isTripped ? (
            <PulseDotsOnPath
              points={KITCHEN_WIRE_IN}
              frame={frame}
              count={7}
              speed={0.009}
              color={CROSS_SECTION_PALETTE.mint}
              filterId="s6-mint-glow"
              radius={9}
            />
          ) : null}

          <path
            d={polylineToPathD(KITCHEN_WIRE_RETURN)}
            stroke={
              isTripped
                ? "#334155"
                : isLeaking
                  ? "rgba(56, 189, 248, 0.55)"
                  : CROSS_SECTION_PALETTE.cyan
            }
            strokeWidth={12}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={isTripped ? undefined : "url(#s6-cyan-glow)"}
          />
          {!isTripped ? (
            <PulseDotsOnPath
              points={KITCHEN_WIRE_RETURN}
              frame={frame}
              count={isLeaking ? 4 : 7}
              speed={0.0085}
              color={CROSS_SECTION_PALETTE.cyan}
              filterId="s6-cyan-glow"
              radius={isLeaking ? 7 : 9}
              opacity={isLeaking ? 0.72 : 1}
            />
          ) : null}

          {/* Personaje minimalista tocando la heladera */}
          <MinimalCharacterSvg
            x={664}
            y={712}
            scale={1.24}
            pose={isLeaking ? "shocked" : "reachingRight"}
            shirtColor="#60A5FA"
            darkened={isTripped}
          />

          {/* Haz luminoso coral de FUGA por el cuerpo hacia el piso */}
          {isLeaking ? (
            <>
              <path
                d={polylineToPathD(BODY_LEAK_PATH)}
                stroke={CROSS_SECTION_PALETTE.coral}
                strokeWidth={13}
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#s6-coral-glow)"
              />
              <PulseDotsOnPath
                points={BODY_LEAK_PATH}
                frame={frame}
                count={4}
                speed={0.018}
                color={CROSS_SECTION_PALETTE.coral}
                filterId="s6-coral-glow"
                radius={9}
              />
              {/* Halo coral tocando el piso (descarga a tierra) */}
              <ellipse
                cx={664}
                cy={872}
                rx={56}
                ry={14}
                fill={CROSS_SECTION_PALETTE.coral}
                opacity={0.55}
                filter="url(#s6-coral-glow)"
              />
            </>
          ) : null}

          {/* Chispa coral en la mano al tocar */}
          <SparkBurstSvg
            x={762}
            y={716}
            progress={sparkProgress}
            color={CROSS_SECTION_PALETTE.coral}
            scale={1.45}
            prefix="s6"
          />

          {/* =============================================================== */}
          {/* DISYUNTOR CON TOROIDE DETECTANDO EL DESBALANCE (100% != 85%)    */}
          {/* =============================================================== */}
          <g transform="translate(88, 326)">
            <rect
              x={0}
              y={0}
              width={202}
              height={556}
              rx={28}
              fill="#0F172A"
              stroke={
                isTripped
                  ? CROSS_SECTION_PALETTE.mint
                  : isDetected
                    ? CROSS_SECTION_PALETTE.coral
                    : CROSS_SECTION_PALETTE.mint
              }
              strokeWidth={6}
              filter={
                isDetected && !isTripped
                  ? "url(#s6-coral-glow)"
                  : "url(#s6-mint-glow)"
              }
            />

            {/* Destello expansivo del anillo cuando detecta el desbalance */}
            {isDetected && flashRingProgress < 1 ? (
              <circle
                cx={101}
                cy={260}
                r={interpolate(flashRingProgress, [0, 1], [54, 150])}
                stroke={CROSS_SECTION_PALETTE.coral}
                strokeWidth={7}
                fill="none"
                opacity={1 - flashRingProgress}
                filter="url(#s6-coral-glow)"
              />
            ) : null}

            {/* Anillo magnético toroide */}
            <circle
              cx={101}
              cy={260}
              r={64}
              stroke={
                isDetected
                  ? CROSS_SECTION_PALETTE.coral
                  : CROSS_SECTION_PALETTE.mint
              }
              strokeWidth={18}
              fill="rgba(255, 107, 74, 0.08)"
              filter={
                isDetected ? "url(#s6-coral-glow)" : "url(#s6-mint-glow)"
              }
            />

            {/* Palanca del disyuntor que baja de golpe con ¡CLACK! */}
            <rect x={44} y={376} width={114} height={116} rx={16} fill="#1E293B" />
            <rect
              x={58}
              y={isTripped ? 442 : 390}
              width={86}
              height={40}
              rx={10}
              fill={
                isTripped
                  ? CROSS_SECTION_PALETTE.coral
                  : CROSS_SECTION_PALETTE.mint
              }
              filter={
                isTripped ? "url(#s6-coral-glow)" : "url(#s6-mint-glow)"
              }
            />
            <text
              x={101}
              y={530}
              textAnchor="middle"
              fill={
                isTripped
                  ? CROSS_SECTION_PALETTE.coral
                  : CROSS_SECTION_PALETTE.mint
              }
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={24}
              fontWeight={900}
            >
              {isTripped ? "OFF • 30ms" : "ON"}
            </text>

            {/* Lectura superior IN */}
            <text
              x={101}
              y={66}
              textAnchor="middle"
              fill={CROSS_SECTION_PALETTE.mint}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={26}
              fontWeight={900}
            >
              IN: 100%
            </text>
            {/* Lectura retorno OUT */}
            <text
              x={101}
              y={114}
              textAnchor="middle"
              fill={
                isLeaking || isDetected
                  ? CROSS_SECTION_PALETTE.coral
                  : CROSS_SECTION_PALETTE.cyan
              }
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={26}
              fontWeight={900}
            >
              OUT: {isLeaking || isDetected ? "85%" : "100%"}
            </text>
          </g>

          {/* Píldoras de flujo 100% -> y <- 85% */}
          {!isTripped ? (
            <>
              <g transform="translate(560, 340)">
                <rect
                  x={-88}
                  y={-28}
                  width={176}
                  height={56}
                  rx={28}
                  fill={CROSS_SECTION_PALETTE.mint}
                />
                <text
                  x={0}
                  y={9}
                  textAnchor="middle"
                  fill="#0F172A"
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={28}
                  fontWeight={900}
                >
                  100% ➔
                </text>
              </g>
              {isLeaking ? (
                <g transform="translate(520, 898)">
                  <rect
                    x={-88}
                    y={-28}
                    width={176}
                    height={56}
                    rx={28}
                    fill={CROSS_SECTION_PALETTE.coral}
                    filter="url(#s6-coral-glow)"
                  />
                  <text
                    x={0}
                    y={9}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily={BLUEPRINT_FONTS.sans}
                    fontSize={28}
                    fontWeight={900}
                  >
                    ⬅ 85%
                  </text>
                </g>
              ) : null}
            </>
          ) : null}

          {/* Callout de desbalance "100% ≠ 85%" */}
          {isDetected && !isTripped ? (
            <g
              transform={`translate(490, 520) scale(${interpolate(imbalancePop, [0, 1], [0.45, 1])})`}
              opacity={imbalancePop}
            >
              <rect
                x={-158}
                y={-44}
                width={316}
                height={88}
                rx={44}
                fill={CROSS_SECTION_PALETTE.coral}
                stroke="#FFF9F0"
                strokeWidth={5}
                filter="url(#s6-coral-glow)"
              />
              <text
                x={0}
                y={13}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={42}
                fontWeight={900}
              >
                100% ≠ 85%
              </text>
            </g>
          ) : null}

          {/* Callout "¡CLACK! • 30 ms" cuando corta */}
          {isTripped ? (
            <g
              transform={`translate(490, 504) scale(${interpolate(clackPop, [0, 1], [0.45, 1])})`}
              opacity={clackPop}
            >
              <rect
                x={-176}
                y={-46}
                width={352}
                height={92}
                rx={46}
                fill={CROSS_SECTION_PALETTE.coral}
                stroke="#FFF9F0"
                strokeWidth={5}
                filter="url(#s6-coral-glow)"
              />
              <text
                x={0}
                y={14}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={42}
                fontWeight={900}
              >
                ¡CLACK! • 30 ms
              </text>
            </g>
          ) : null}

          {/* Píldora inferior de cierre seguro tras el corte */}
          {isTripped ? (
            <g
              transform={`translate(540, 1008) scale(${interpolate(safePop, [0, 1], [0.7, 1])})`}
              opacity={safePop}
            >
              <rect
                x={-252}
                y={-36}
                width={504}
                height={72}
                rx={36}
                fill={CROSS_SECTION_PALETTE.mint}
                stroke="#FFF9F0"
                strokeWidth={4}
                filter="url(#s6-mint-glow)"
              />
              <text
                x={0}
                y={11}
                textAnchor="middle"
                fill="#0F172A"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={31}
                fontWeight={900}
              >
                Corriente cortada • ¡A salvo! 🛡️
              </text>
            </g>
          ) : null}
        </svg>
      </div>
    </CrossSectionStage>
  );
};
