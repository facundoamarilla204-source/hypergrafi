import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WebcamCrossSectionStage } from "../components/WebcamCrossSectionStage";
import { PRIMERA_WEBCAM_SCENES, WEBCAM_STAGE_PALETTE } from "../script";
import {
  CoffeeMakerSvg,
  MinimalScientistSvg,
  VintageWebcamTripodSvg,
  WebcamGlowDefs,
} from "../svg/CambridgeCoffeeArt";

export const Scene4FirstWebcamSetup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEBCAM_SCENES.scene4FirstWebcamSetup;

  const camDrop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const cableDraw = interpolate(frame, [52, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fovReveal = interpolate(frame, [90, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <WebcamCrossSectionStage
      subtitle="Así que dos de ellos conectaron una cámara vieja a una computadora y la apuntaron directo a la cafetera."
      keywords={["cámara", "vieja", "computadora", "directo", "cafetera."]}
      subtitleAccent={WEBCAM_STAGE_PALETTE.cyan}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.032}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebcamGlowDefs prefix="wc4" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Zoom cálido a la salita de la cafetera (Trojan Room) */}
        <rect
          x={44}
          y={84}
          width={992}
          height={928}
          rx={28}
          fill="#2A2438"
          stroke="#475569"
          strokeWidth={8}
        />

        {/* Lámpara cálida superior */}
        <ellipse cx={540} cy={380} rx={360} ry={340} fill="url(#wc4-lamp-cone)" />

        {/* Dos investigadores minimalistas detrás de la mesa */}
        <MinimalScientistSvg x={246} y={536} scale={1.36} shirtColor="#3B82F6" frame={frame} />
        <MinimalScientistSvg x={824} y={536} scale={1.36} shirtColor="#10B981" flipX frame={frame + 16} />

        {/* Mesa de madera en primer plano */}
        <rect
          x={96}
          y={672}
          width={888}
          height={42}
          rx={12}
          fill="url(#wc4-wood-table)"
          stroke="#3A2318"
          strokeWidth={5}
        />
        <rect x={144} y={714} width={28} height={290} fill="#4A2E20" />
        <rect x={908} y={714} width={28} height={290} fill="#4A2E20" />

        {/* Cono de visión cian de la webcam apuntando fijo a la jarra */}
        <polygon
          points="518,566 688,476 688,672"
          fill={WEBCAM_STAGE_PALETTE.cyan}
          opacity={fovReveal * 0.22}
          filter="url(#wc4-cyan-glow)"
        />
        <line
          x1={518}
          y1={566}
          x2={688}
          y2={476}
          stroke={WEBCAM_STAGE_PALETTE.cyan}
          strokeWidth={3}
          strokeDasharray="10 8"
          opacity={fovReveal * 0.8}
        />
        <line
          x1={518}
          y1={566}
          x2={688}
          y2={672}
          stroke={WEBCAM_STAGE_PALETTE.cyan}
          strokeWidth={3}
          strokeDasharray="10 8"
          opacity={fovReveal * 0.8}
        />

        {/* Computadora vintage Acorn Archimedes a la izquierda */}
        <g transform="translate(148, 492)">
          <rect x={0} y={120} width={166} height={60} rx={10} fill="#CBD5E1" stroke="#475569" strokeWidth={4} />
          <rect x={18} y={142} width={64} height={12} rx={4} fill="#334155" />
          <circle cx={142} cy={148} r={6} fill={WEBCAM_STAGE_PALETTE.mint} filter="url(#wc4-mint-glow)" />
          {/* Monitor CRT */}
          <rect x={16} y={0} width={134} height={112} rx={14} fill="#E2E8F0" stroke="#475569" strokeWidth={4} />
          <rect x={30} y={14} width={106} height={74} rx={8} fill="#0F172A" />
          {/* Mini preview verde/cian */}
          <rect
            x={42}
            y={24}
            width={82}
            height={54}
            rx={4}
            fill="#1E293B"
            stroke={WEBCAM_STAGE_PALETTE.cyan}
            strokeWidth={2}
            opacity={cableDraw}
          />
          <rect
            x={66}
            y={38}
            width={34}
            height={30}
            rx={4}
            fill={WEBCAM_STAGE_PALETTE.mint}
            opacity={cableDraw * 0.85}
          />
        </g>

        {/* Cable luminoso cian conectando la webcam a la computadora */}
        <path
          d="M 402 586 C 350 610 342 644 314 638"
          stroke={WEBCAM_STAGE_PALETTE.cyan}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray="240"
          strokeDashoffset={interpolate(cableDraw, [0, 1], [240, 0])}
          filter="url(#wc4-cyan-glow)"
          fill="none"
        />

        {/* Cámara cuadrada vintage sobre trípode apuntando a la cafetera */}
        <g
          transform={`translate(446, ${interpolate(camDrop, [0, 1], [470, 560])})`}
          opacity={camDrop}
        >
          <VintageWebcamTripodSvg
            x={0}
            y={0}
            scale={0.96}
            frame={frame}
            prefix="wc4"
          />
        </g>

        {/* Cafetera a la derecha */}
        <CoffeeMakerSvg
          x={684}
          y={456}
          scale={1.08}
          fillLevel={0.72}
          frame={frame}
          prefix="wc4"
        />

        {/* Badge superior: "Primera Webcam • Trojan Room 📹" */}
        <g
          transform={`translate(540, 210) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-284}
            y={-38}
            width={568}
            height={76}
            rx={38}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={WEBCAM_STAGE_PALETTE.cyan}
            strokeWidth={4.5}
            filter="url(#wc4-cyan-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill={WEBCAM_STAGE_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={32}
            fontWeight={900}
          >
            Trojan Room Coffee Cam 📹
          </text>
        </g>
      </svg>
    </WebcamCrossSectionStage>
  );
};
