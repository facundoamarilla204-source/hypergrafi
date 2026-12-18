import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WebcamCrossSectionStage } from "../components/WebcamCrossSectionStage";
import { PRIMERA_WEBCAM_SCENES, WEBCAM_STAGE_PALETTE } from "../script";
import { CoffeeMakerSvg, WebcamGlowDefs } from "../svg/CambridgeCoffeeArt";

const WORLD_VIEWER_DOTS = [
  { x: 642, y: 370, delay: 32 },
  { x: 744, y: 330, delay: 44 },
  { x: 842, y: 394, delay: 56 },
  { x: 694, y: 458, delay: 68 },
  { x: 810, y: 492, delay: 80 },
  { x: 626, y: 524, delay: 92 },
  { x: 752, y: 572, delay: 104 },
  { x: 868, y: 540, delay: 116 },
  { x: 702, y: 618, delay: 128 },
];

export const Scene6GlobalCoffeeCam1993: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEBCAM_SCENES.scene6GlobalCoffeeCam1993;

  // La cafetera se llena y vacía en vivo continuamente
  const liveCoffeeFill = 0.45 + Math.sin(frame * 0.055) * 0.4;

  const globePop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const yearPop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 84),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const waveDash = -frame * 4;
  const tw1 = 0.55 + Math.sin(frame * 0.08) * 0.45;
  const tw2 = 0.55 + Math.cos(frame * 0.07 + 1.2) * 0.45;

  return (
    <WebcamCrossSectionStage
      subtitle="Cuando se conectó a internet en 1993, millones de personas de todo el mundo empezaron a mirar en vivo si quedaba café en Cambridge."
      keywords={["internet", "1993,", "millones", "mundo", "en", "vivo", "café"]}
      subtitleAccent={WEBCAM_STAGE_PALETTE.cyan}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.032}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebcamGlowDefs prefix="wc6" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Escena dividida en corte transversal: ventana de Cambridge a la izquierda + globo mundial a la derecha */}
        <rect
          x={42}
          y={84}
          width={996}
          height={928}
          rx={28}
          fill="#162035"
          stroke="#475569"
          strokeWidth={10}
        />

        {/* Cielo nocturno global derecho */}
        <rect x={410} y={94} width={618} height={908} rx={18} fill="url(#wc6-night-sky)" />
        <circle cx={492} cy={176} r={2.5} fill="#FEF9C3" opacity={tw1} />
        <circle cx={630} cy={146} r={2.2} fill="#BAE6FD" opacity={tw2} />
        <circle cx={910} cy={196} r={2.8} fill="#FEF9C3" opacity={tw1} />
        <circle cx={952} cy={768} r={2.5} fill="#BAE6FD" opacity={tw2} />

        {/* Corte transversal de la sala de café de Cambridge a la izquierda */}
        <rect x={52} y={94} width={358} height={908} fill="#2A2438" />
        {/* Pared con ventana abierta por donde salen las ondas a internet */}
        <rect x={392} y={94} width={22} height={224} fill="#475569" />
        <rect x={392} y={660} width={22} height={342} fill="#475569" />
        <rect x={397} y={318} width={12} height={342} fill={WEBCAM_STAGE_PALETTE.cyan} opacity={0.3} />

        {/* Mesa + cafetera llenándose y vaciándose en vivo */}
        <rect x={68} y={694} width={316} height={28} rx={8} fill="url(#wc6-wood-table)" />
        <CoffeeMakerSvg
          x={142}
          y={496}
          scale={0.98}
          fillLevel={liveCoffeeFill}
          frame={frame}
          prefix="wc6"
        />

        {/* Etiqueta "1993 • INTERNET" sobre la oficina */}
        <g transform={`translate(226, 206) scale(${yearPop})`} opacity={yearPop}>
          <rect
            x={-136}
            y={-30}
            width={272}
            height={60}
            rx={30}
            fill="rgba(15, 23, 42, 0.94)"
            stroke={WEBCAM_STAGE_PALETTE.amber}
            strokeWidth={3.5}
          />
          <text
            x={0}
            y={10}
            textAnchor="middle"
            fill={WEBCAM_STAGE_PALETTE.warmLamp}
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={24}
            fontWeight={800}
          >
            CAMBRIDGE • 1993
          </text>
        </g>

        {/* Ondas luminosas cian saliendo por la ventana hacia el globo */}
        <g filter="url(#wc6-cyan-glow)">
          <path
            d="M 332 546 C 430 518 468 446 580 456"
            stroke={WEBCAM_STAGE_PALETTE.cyan}
            strokeWidth={7}
            strokeDasharray="18 14"
            strokeDashoffset={waveDash}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 332 574 C 446 592 486 520 598 512"
            stroke={WEBCAM_STAGE_PALETTE.mint}
            strokeWidth={7}
            strokeDasharray="16 14"
            strokeDashoffset={waveDash * 0.85}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 332 522 C 420 462 470 392 612 384"
            stroke={WEBCAM_STAGE_PALETTE.cyan}
            strokeWidth={5}
            strokeDasharray="14 14"
            strokeDashoffset={waveDash * 1.15}
            strokeLinecap="round"
            fill="none"
            opacity={0.85}
          />
        </g>

        {/* Globo terráqueo minimalista rodeado de millones de espectadores */}
        <g
          transform={`translate(744, 480) scale(${interpolate(globePop, [0, 1], [0.78, 1])})`}
          opacity={globePop}
        >
          <circle
            cx={0}
            cy={0}
            r={230}
            fill={WEBCAM_STAGE_PALETTE.cyan}
            opacity={0.12}
            filter="url(#wc6-cyan-glow)"
          />
          <circle
            cx={0}
            cy={0}
            r={204}
            fill="url(#wc6-globe-grad)"
            stroke={WEBCAM_STAGE_PALETTE.cyan}
            strokeWidth={4}
          />
          <ellipse cx={0} cy={0} rx={104} ry={204} stroke="#38BDF8" strokeOpacity={0.28} strokeWidth={2.5} />
          <ellipse cx={0} cy={0} rx={166} ry={204} stroke="#38BDF8" strokeOpacity={0.18} strokeWidth={2} />
          <line x1={-204} y1={0} x2={204} y2={0} stroke="#38BDF8" strokeOpacity={0.28} strokeWidth={2.5} />
          <ellipse cx={0} cy={-86} rx={182} ry={34} stroke="#38BDF8" strokeOpacity={0.22} strokeWidth={2} />
          <ellipse cx={0} cy={86} rx={182} ry={34} stroke="#38BDF8" strokeOpacity={0.22} strokeWidth={2} />
        </g>

        {/* Puntos luminosos conectados mirando en vivo */}
        <g>
          {WORLD_VIEWER_DOTS.map((dot, idx) => {
            const p = spring({
              frame: Math.max(0, frame - dot.delay),
              fps,
              config: FRIENDLY_SPRING.pop,
            });
            return (
              <g key={idx} transform={`translate(${dot.x}, ${dot.y}) scale(${p})`}>
                <circle
                  cx={0}
                  cy={0}
                  r={11}
                  fill={idx % 2 === 0 ? WEBCAM_STAGE_PALETTE.mint : WEBCAM_STAGE_PALETTE.cyan}
                  filter="url(#wc6-cyan-glow)"
                />
                <circle cx={0} cy={0} r={4.5} fill="#FFFFFF" />
              </g>
            );
          })}
        </g>

        {/* Badge inferior: "+2 millones de visitas 🌍" */}
        <g
          transform={`translate(540, 898) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-292}
            y={-38}
            width={584}
            height={76}
            rx={38}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={WEBCAM_STAGE_PALETTE.cyan}
            strokeWidth={4.5}
            filter="url(#wc6-cyan-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill={WEBCAM_STAGE_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={34}
            fontWeight={900}
          >
            +2 millones de visitas 🌍
          </text>
        </g>
      </svg>
    </WebcamCrossSectionStage>
  );
};
