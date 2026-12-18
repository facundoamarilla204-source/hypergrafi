import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { CrossSectionStage } from "../components/CrossSectionStage";
import { CROSS_SECTION_PALETTE, DISYUNTOR_CORTE_LUZ_SCENES } from "../script";
import {
  GlowFilterDefs,
  MinimalCharacterSvg,
  NightWindowSvg,
  Point2D,
  polylineToPathD,
  PulseDotsOnPath,
  samplePolyline,
  SparkBurstSvg,
  WallPanelMiniSvg,
} from "../svg/HouseCrossSectionArt";

const FAULT_WIRE_TO_PANEL: Point2D[] = [
  { x: 778, y: 810 },
  { x: 778, y: 632 },
  { x: 162, y: 632 },
  { x: 162, y: 710 },
];

const UPSTAIRS_WIRE: Point2D[] = [
  { x: 162, y: 700 },
  { x: 162, y: 242 },
  { x: 540, y: 242 },
  { x: 540, y: 282 },
];

export const Scene1BlackoutHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = DISYUNTOR_CORTE_LUZ_SCENES.scene1BlackoutHook;

  // Momentos clave de la escena
  const TOUCH_FRAME = 108;
  const SPARK_FRAME = 122;
  const PULSE_START = 132;
  const PULSE_END = 180;
  const BLACKOUT_FRAME = 184;

  const isTripped = frame >= BLACKOUT_FRAME;
  const isTouching = frame >= TOUCH_FRAME;
  const isShocked = frame >= SPARK_FRAME && frame < BLACKOUT_FRAME + 24;

  // Chispa coral en la mano / heladera
  const sparkProgress = interpolate(
    frame,
    [SPARK_FRAME, SPARK_FRAME + 36],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Pulso coral viajando por el cable de la pared hasta el tablero
  const faultT = interpolate(frame, [PULSE_START, PULSE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const showFaultPulse = frame >= PULSE_START && frame <= BLACKOUT_FRAME + 6;
  const faultHead = samplePolyline(FAULT_WIRE_TO_PANEL, faultT);

  // Pop del "¡CLACK!" en el tablero
  const clackPop = spring({
    frame: Math.max(0, frame - BLACKOUT_FRAME),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Sacudida sutil en el instante exacto del corte
  const shakeOffset =
    frame >= BLACKOUT_FRAME && frame < BLACKOUT_FRAME + 12
      ? Math.sin((frame - BLACKOUT_FRAME) * 2.1) *
        interpolate(frame, [BLACKOUT_FRAME, BLACKOUT_FRAME + 12], [7, 0])
      : 0;

  // Nivel de luz cálida en la casa (se apaga de golpe en 2 frames = 0.03s)
  const lightIntensity = interpolate(
    frame,
    [BLACKOUT_FRAME - 1, BLACKOUT_FRAME + 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const bottomBadgePop = spring({
    frame: Math.max(0, frame - (BLACKOUT_FRAME + 24)),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <CrossSectionStage
      subtitle="¿Por qué un toque apaga toda tu casa en 0.03 segundos?"
      keywords={["apaga", "toda", "0.03", "segundos?"]}
      subtitleAccent={
        isTripped ? CROSS_SECTION_PALETTE.coral : CROSS_SECTION_PALETTE.mint
      }
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <div
        style={{
          width: 1080,
          height: 1100,
          transform: `translateX(${shakeOffset}px)`,
        }}
      >
        <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
          <GlowFilterDefs prefix="s1" />

          {/* Cielo nocturno detrás de la casa */}
          <rect width={1080} height={1100} fill="#0F172A" />
          {/* Estrellas exteriores */}
          <circle cx={110} cy={120} r={3} fill="#FEF9C3" opacity={0.7} />
          <circle cx={210} cy={78} r={2.2} fill="#E0F2FE" opacity={0.6} />
          <circle cx={910} cy={92} r={3} fill="#FEF9C3" opacity={0.75} />
          <circle cx={980} cy={145} r={2.2} fill="#E0F2FE" opacity={0.55} />

          {/* Techo a dos aguas en corte transversal */}
          <path
            d="M 48 212 L 540 58 L 1032 212 Z"
            fill="#1E293B"
            stroke="#334155"
            strokeWidth={10}
            strokeLinejoin="round"
          />
          <path
            d="M 102 204 L 540 82 L 978 204 Z"
            fill="#162033"
          />
          {/* Chimenea */}
          <rect
            x={805}
            y={82}
            width={58}
            height={78}
            rx={6}
            fill="#334155"
          />

          {/* Estructura exterior de la casa (2 niveles) */}
          <rect
            x={72}
            y={206}
            width={936}
            height={790}
            rx={14}
            fill="#1E293B"
            stroke="#475569"
            strokeWidth={12}
          />

          {/* =============================================================== */}
          {/* PLANTA ALTA: DORMITORIO (y: 218 .. 570)                         */}
          {/* =============================================================== */}
          <rect
            x={86}
            y={218}
            width={908}
            height={352}
            fill={isTripped ? "#131C2E" : "#282844"}
          />
          {/* Piso madera dormitorio */}
          <rect x={86} y={548} width={908} height={24} fill="#3E2B22" />

          {/* Ventana nocturna con luna y estrellas */}
          <NightWindowSvg
            x={710}
            y={278}
            width={196}
            height={166}
            prefix="s1"
            frame={frame}
          />

          {/* Cuadro minimalista en la pared */}
          <rect
            x={335}
            y={308}
            width={116}
            height={82}
            rx={8}
            fill="#1E293B"
            stroke="#475569"
            strokeWidth={4}
          />
          <circle cx={378} cy={342} r={14} fill="#F59E0B" opacity={0.45} />
          <path d="M 345 380 L 385 344 L 442 380 Z" fill="#334155" />

          {/* Cama acogedora */}
          <g transform="translate(155, 424)">
            {/* Respaldo */}
            <rect x={0} y={0} width={22} height={124} rx={8} fill="#644536" />
            {/* Colchón y acolchado */}
            <rect x={18} y={54} width={262} height={54} rx={14} fill="#475569" />
            <rect x={82} y={48} width={198} height={58} rx={16} fill="#3B82F6" opacity={isTripped ? 0.38 : 0.85} />
            {/* Almohada */}
            <rect x={26} y={36} width={66} height={28} rx={12} fill="#E2E8F0" opacity={isTripped ? 0.45 : 0.95} />
            {/* Base */}
            <rect x={14} y={96} width={270} height={22} rx={6} fill="#644536" />
            <rect x={268} y={102} width={14} height={22} rx={4} fill="#4A3226" />
          </g>

          {/* Mesa de luz + lámpara cálida */}
          <g transform="translate(468, 466)">
            <rect x={0} y={24} width={66} height={58} rx={8} fill="#5C3D2E" />
            <line x1={12} y1={46} x2={54} y2={46} stroke="#3B261C" strokeWidth={3} />
            {/* Lámpara */}
            <rect x={28} y={4} width={10} height={20} fill="#94A3B8" />
            <path d="M 10 8 L 22 -18 L 44 -18 L 56 8 Z" fill={isTripped ? "#475569" : "#FDE68A"} />
          </g>

          {/* Lámpara colgante dormitorio */}
          <line x1={540} y1={218} x2={540} y2={278} stroke="#64748B" strokeWidth={4} />
          <path d="M 508 294 Q 540 264 572 294 Z" fill={isTripped ? "#475569" : "#FBBF24"} />
          <circle
            cx={540}
            cy={298}
            r={10}
            fill={isTripped ? "#334155" : "#FEF3C7"}
          />

          {/* Cono de luz cálida dormitorio */}
          {lightIntensity > 0.01 ? (
            <ellipse
              cx={540}
              cy={425}
              rx={380}
              ry={180}
              fill="url(#s1-lamp-cone)"
              opacity={lightIntensity}
            />
          ) : null}

          {/* =============================================================== */}
          {/* LOSA DIVISORIA ENTRE PLANTAS (y: 572 .. 604)                    */}
          {/* =============================================================== */}
          <rect x={78} y={572} width={924} height={32} fill="#334155" />

          {/* =============================================================== */}
          {/* PLANTA BAJA: COCINA + TABLERO ELÉCTRICO (y: 604 .. 984)         */}
          {/* =============================================================== */}
          <rect
            x={86}
            y={604}
            width={908}
            height={380}
            fill={isTripped ? "#111A2B" : "#223147"}
          />
          {/* Piso cocina */}
          <rect x={86} y={954} width={908} height={30} fill="#2A374B" />

          {/* Conductos transparentes visibles dentro de las paredes */}
          <path
            d={polylineToPathD(UPSTAIRS_WIRE)}
            stroke={isTripped ? "#334155" : "rgba(52, 211, 153, 0.35)"}
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={polylineToPathD(FAULT_WIRE_TO_PANEL)}
            stroke={
              showFaultPulse
                ? "rgba(255, 107, 74, 0.65)"
                : isTripped
                  ? "#334155"
                  : "rgba(52, 211, 153, 0.38)"
            }
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Pulsos normales en los cables antes del apagón */}
          {!isTripped ? (
            <>
              <PulseDotsOnPath
                points={UPSTAIRS_WIRE}
                frame={frame}
                count={4}
                speed={0.007}
                color={CROSS_SECTION_PALETTE.mint}
                filterId="s1-mint-glow"
                radius={6}
                opacity={0.75}
              />
              <PulseDotsOnPath
                points={[...FAULT_WIRE_TO_PANEL].reverse()}
                frame={frame}
                count={5}
                speed={0.007}
                color={CROSS_SECTION_PALETTE.mint}
                filterId="s1-mint-glow"
                radius={6}
                opacity={showFaultPulse ? 0.2 : 0.75}
              />
            </>
          ) : null}

          {/* Mesada y alacenas de cocina */}
          <g transform="translate(278, 822)">
            <rect x={0} y={0} width={274} height={132} rx={8} fill="#334155" />
            <rect x={-8} y={-10} width={290} height={16} rx={6} fill="#64748B" />
            <line x1={92} y1={14} x2={92} y2={124} stroke="#1E293B" strokeWidth={4} />
            <line x1={184} y1={14} x2={184} y2={124} stroke="#1E293B" strokeWidth={4} />
            {/* Taza/cafetera */}
            <rect x={44} y={-44} width={44} height={34} rx={6} fill="#475569" />
            <rect x={52} y={-36} width={22} height={18} rx={3} fill="#0F172A" />
          </g>

          {/* Alacena superior cocina */}
          <rect x={286} y={664} width={250} height={78} rx={10} fill="#3B4A62" />
          <line x1={411} y1={668} x2={411} y2={738} stroke="#1E293B" strokeWidth={4} />

          {/* Lámpara colgante cocina */}
          <line x1={590} y1={604} x2={590} y2={668} stroke="#64748B" strokeWidth={4} />
          <path d="M 556 686 Q 590 654 624 686 Z" fill={isTripped ? "#475569" : "#FBBF24"} />
          <circle cx={590} cy={690} r={10} fill={isTripped ? "#334155" : "#FEF3C7"} />

          {/* Luz cálida cocina */}
          {lightIntensity > 0.01 ? (
            <ellipse
              cx={590}
              cy={815}
              rx={380}
              ry={175}
              fill="url(#s1-lamp-cone)"
              opacity={lightIntensity}
            />
          ) : null}

          {/* Heladera con cable con falla en el costado */}
          <g transform="translate(768, 694)">
            {/* Cable con falla detrás/al costado */}
            <path
              d="M 122 192 C 166 192 162 115 110 115"
              stroke={isTripped ? "#475569" : CROSS_SECTION_PALETTE.coral}
              strokeWidth={6}
              strokeDasharray="10 6"
              fill="none"
            />
            {/* Cuerpo de la heladera */}
            <rect
              x={0}
              y={0}
              width={136}
              height={260}
              rx={18}
              fill={isTripped ? "#334155" : "url(#s1-fridge-grad)"}
              stroke="#1E293B"
              strokeWidth={4}
            />
            {/* Línea freezer */}
            <line x1={4} y1={92} x2={132} y2={92} stroke="#64748B" strokeWidth={4} />
            {/* Manijas */}
            <rect x={14} y={32} width={10} height={42} rx={5} fill="#64748B" />
            <rect x={14} y={114} width={10} height={68} rx={5} fill="#64748B" />
            {/* Halo coral sutil en la heladera cuando tiene fuga */}
            {frame >= SPARK_FRAME && !isTripped ? (
              <rect
                x={-6}
                y={-6}
                width={148}
                height={272}
                rx={22}
                stroke={CROSS_SECTION_PALETTE.coral}
                strokeWidth={5}
                fill="none"
                filter="url(#s1-coral-glow)"
                opacity={0.85}
              />
            ) : null}
          </g>

          {/* Tablero eléctrico en la pared izquierda */}
          <WallPanelMiniSvg
            x={120}
            y={710}
            isTripped={isTripped}
            prefix="s1"
            scale={1.05}
          />

          {/* Personaje minimalista en la cocina tocando la heladera */}
          <MinimalCharacterSvg
            x={692}
            y={832}
            scale={0.98}
            pose={
              isShocked
                ? "shocked"
                : isTouching
                  ? "reachingRight"
                  : "standing"
            }
            shirtColor="#60A5FA"
            darkened={isTripped}
          />

          {/* Chispa coral en el punto de contacto mano-heladera */}
          <SparkBurstSvg
            x={768}
            y={835}
            progress={sparkProgress}
            color={CROSS_SECTION_PALETTE.coral}
            scale={1.35}
            prefix="s1"
          />

          {/* Pulso luminoso coral corriendo por la pared hacia el tablero */}
          {showFaultPulse ? (
            <g filter="url(#s1-coral-glow)">
              <circle
                cx={faultHead.x}
                cy={faultHead.y}
                r={20}
                fill={CROSS_SECTION_PALETTE.coral}
                opacity={0.45}
              />
              <circle
                cx={faultHead.x}
                cy={faultHead.y}
                r={12}
                fill={CROSS_SECTION_PALETTE.coral}
              />
              <circle cx={faultHead.x} cy={faultHead.y} r={5} fill="#FFFFFF" />
            </g>
          ) : null}

          {/* Capa de oscuridad atmosférica tras el apagón (mantiene visibles tablero y ventanas) */}
          {isTripped ? (
            <rect
              x={86}
              y={218}
              width={908}
              height={766}
              fill="rgba(7, 12, 24, 0.42)"
              pointerEvents="none"
            />
          ) : null}

          {/* Callout "¡CLACK!" sobre el tablero cuando baja la palanca */}
          {isTripped ? (
            <g
              transform={`translate(222, 668) scale(${interpolate(clackPop, [0, 1], [0.4, 1])})`}
              opacity={clackPop}
            >
              <rect
                x={-110}
                y={-36}
                width={236}
                height={68}
                rx={34}
                fill={CROSS_SECTION_PALETTE.coral}
                stroke="#FFF9F0"
                strokeWidth={4}
                filter="url(#s1-coral-glow)"
              />
              <text
                x={8}
                y={10}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={34}
                fontWeight={900}
              >
                ¡CLACK! ⚡
              </text>
            </g>
          ) : null}
        </svg>

        {/* Píldora limpia de confirmación tras el apagón */}
        {isTripped ? (
          <div
            style={{
              position: "absolute",
              bottom: 36,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              opacity: bottomBadgePop,
              transform: `translateY(${interpolate(bottomBadgePop, [0, 1], [22, 0])}px)`,
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(15, 23, 42, 0.92)",
                border: `3px solid ${CROSS_SECTION_PALETTE.mint}`,
                borderRadius: 999,
                padding: "16px 38px",
                boxShadow: "0 0 32px rgba(52, 211, 153, 0.35)",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                color: CROSS_SECTION_PALETTE.textWhite,
              }}
            >
              Corte total en{" "}
              <span style={{ color: CROSS_SECTION_PALETTE.mint }}>0.03s</span>{" "}
              para protegerte
            </div>
          </div>
        ) : null}
      </div>
    </CrossSectionStage>
  );
};
