import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WebCrossSectionStage } from "../components/WebCrossSectionStage";
import { PRIMERA_WEB_SCENES, WEB_STAGE_PALETTE } from "../script";
import { WebGlowDefs } from "../svg/CernWebCrossSectionArt";

export const Scene3PlainTextBlueLinks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEB_SCENES.scene3PlainTextBlueLinks;

  // Zoom cinematográfico hacia la pantalla del monitor
  const zoomIn = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90, mass: 1 },
  });

  // Aparición progresiva de líneas de texto plano
  const line1 = interpolate(frame, [20, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2 = interpolate(frame, [44, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const linkReveal = interpolate(frame, [74, 102], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badges de "Sin imágenes / Sin videos"
  const noMediaPop = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Movimiento del cursor vintage hacia el enlace azul subrayado y clic en frame 195
  const clickFrame = 195;
  const cursorMove = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: { damping: 16, stiffness: 95, mass: 0.9 },
  });
  const cursorX = interpolate(cursorMove, [0, 1], [820, 326]);
  const cursorY = interpolate(cursorMove, [0, 1], [820, 598]);

  const clickPress = interpolate(
    frame,
    [clickFrame - 4, clickFrame, clickFrame + 6],
    [1, 0.84, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Destello al hacer clic y salto a la segunda página
  const rippleProgress = interpolate(frame, [clickFrame, clickFrame + 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pageSwitched = frame >= clickFrame + 14;
  const secondPageFade = interpolate(
    frame,
    [clickFrame + 14, clickFrame + 32],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const monitorScale = interpolate(zoomIn, [0, 1], [0.88, 1.02]);

  return (
    <WebCrossSectionStage
      subtitle="En esa época no había imágenes, ni videos, ni colores: era puro texto blanco y negro con enlaces azules subrayados que te llevaban a otra página."
      keywords={["imágenes,", "videos,", "texto", "enlaces", "azules", "subrayados"]}
      subtitleAccent={WEB_STAGE_PALETTE.electricBlue}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebGlowDefs prefix="w3" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Gran marco CRT ocupando la zona central */}
        <g
          transform={`translate(540, 560) scale(${monitorScale}) translate(-470, -408)`}
        >
          {/* Carcasa del monitor */}
          <rect
            x={0}
            y={0}
            width={940}
            height={816}
            rx={44}
            fill="url(#w3-crt-bezel)"
            stroke="#475569"
            strokeWidth={8}
          />
          {/* Bisel oscuro interno */}
          <rect
            x={38}
            y={38}
            width={864}
            height={690}
            rx={24}
            fill="#1E293B"
          />

          {/* Pantalla gris/blanca clásica de 1991 */}
          <rect
            x={54}
            y={54}
            width={832}
            height={658}
            rx={16}
            fill="#F1F5F9"
          />

          {/* Barra superior de navegador primitivo */}
          <rect x={54} y={54} width={832} height={64} rx={16} fill="#CBD5E1" />
          <rect x={54} y={102} width={832} height={16} fill="#CBD5E1" />
          <rect
            x={108}
            y={70}
            width={694}
            height={34}
            rx={8}
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth={2}
          />
          <text
            x={128}
            y={93}
            fill="#0F172A"
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={20}
            fontWeight={700}
          >
            {pageSwitched
              ? "http://info.cern.ch/hypertext/WWW/WhatIs.html"
              : "http://info.cern.ch/hypertext/WWW/TheProject.html"}
          </text>

          {/* Página 1: World Wide Web original */}
          {!pageSwitched ? (
            <g>
              <text
                x={98}
                y={196}
                fill="#0F172A"
                fontFamily="Georgia, serif"
                fontSize={58}
                fontWeight={900}
                opacity={line1}
              >
                World Wide Web
              </text>

              <g opacity={line2}>
                <text
                  x={98}
                  y={258}
                  fill="#1E293B"
                  fontFamily="Georgia, serif"
                  fontSize={28}
                >
                  The WorldWideWeb (W3) is a wide-area
                </text>
                <text
                  x={98}
                  y={298}
                  fill="#1E293B"
                  fontFamily="Georgia, serif"
                  fontSize={28}
                >
                  information retrieval initiative aiming to
                </text>
                <text
                  x={98}
                  y={338}
                  fill="#1E293B"
                  fontFamily="Georgia, serif"
                  fontSize={28}
                >
                  give universal access to documents.
                </text>
              </g>

              {/* Enlaces azules subrayados con glow eléctrico */}
              <g opacity={linkReveal}>
                <text
                  x={98}
                  y={420}
                  fill={WEB_STAGE_PALETTE.electricBlue}
                  fontFamily="Georgia, serif"
                  fontSize={32}
                  fontWeight={700}
                  textDecoration="underline"
                >
                  What&apos;s out there?
                </text>
                <text
                  x={126}
                  y={458}
                  fill="#334155"
                  fontFamily="Georgia, serif"
                  fontSize={24}
                >
                  Pointers to the world&apos;s online information.
                </text>

                {/* Enlace destacado que recibe el clic */}
                <rect
                  x={84}
                  y={496}
                  width={362}
                  height={56}
                  rx={10}
                  fill="rgba(59, 130, 246, 0.14)"
                  stroke={WEB_STAGE_PALETTE.electricBlue}
                  strokeWidth={frame >= clickFrame - 20 ? 3.5 : 0}
                  filter="url(#w3-blue-glow)"
                />
                <text
                  x={98}
                  y={534}
                  fill={WEB_STAGE_PALETTE.electricBlue}
                  fontFamily="Georgia, serif"
                  fontSize={34}
                  fontWeight={800}
                  textDecoration="underline"
                  filter="url(#w3-blue-glow)"
                >
                  HyperMedia &amp; Links →
                </text>

                <text
                  x={98}
                  y={606}
                  fill={WEB_STAGE_PALETTE.electricBlue}
                  fontFamily="Georgia, serif"
                  fontSize={32}
                  fontWeight={700}
                  textDecoration="underline"
                >
                  How can I help?
                </text>
                <text
                  x={98}
                  y={662}
                  fill={WEB_STAGE_PALETTE.electricBlue}
                  fontFamily="Georgia, serif"
                  fontSize={32}
                  fontWeight={700}
                  textDecoration="underline"
                >
                  Technical details
                </text>
              </g>
            </g>
          ) : (
            /* Página 2: Salto al documento enlazado */
            <g opacity={secondPageFade}>
              <rect
                x={92}
                y={156}
                width={260}
                height={42}
                rx={21}
                fill={WEB_STAGE_PALETTE.electricBlue}
                filter="url(#w3-blue-glow)"
              />
              <text
                x={222}
                y={184}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={21}
                fontWeight={900}
              >
                NUEVA PÁGINA ↗
              </text>

              <text
                x={98}
                y={266}
                fill="#0F172A"
                fontFamily="Georgia, serif"
                fontSize={52}
                fontWeight={900}
              >
                What is HyperText?
              </text>
              <text
                x={98}
                y={332}
                fill="#1E293B"
                fontFamily="Georgia, serif"
                fontSize={29}
              >
                Hypertext is text which is not constrained
              </text>
              <text
                x={98}
                y={374}
                fill="#1E293B"
                fontFamily="Georgia, serif"
                fontSize={29}
              >
                to be linear. It contains links to other
              </text>
              <text
                x={98}
                y={416}
                fill="#1E293B"
                fontFamily="Georgia, serif"
                fontSize={29}
              >
                documents anywhere on the network.
              </text>

              <text
                x={98}
                y={506}
                fill={WEB_STAGE_PALETTE.electricBlue}
                fontFamily="Georgia, serif"
                fontSize={32}
                fontWeight={800}
                textDecoration="underline"
                filter="url(#w3-blue-glow)"
              >
                ← Back to World Wide Web
              </text>
              <text
                x={98}
                y={570}
                fill={WEB_STAGE_PALETTE.electricBlue}
                fontFamily="Georgia, serif"
                fontSize={32}
                fontWeight={800}
                textDecoration="underline"
              >
                Next: Create your own page →
              </text>
            </g>
          )}

          {/* LED verde de encendido en la carcasa inferior */}
          <circle
            cx={856}
            cy={772}
            r={10}
            fill={WEB_STAGE_PALETTE.mint}
            filter="url(#w3-mint-glow)"
          />
          <text
            x={80}
            y={780}
            fill="#334155"
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={22}
            fontWeight={800}
          >
            NeXT MegaPixel Display
          </text>
        </g>

        {/* Destello circular de clic sobre el enlace azul */}
        {rippleProgress > 0 && rippleProgress < 1 ? (
          <g transform={`translate(${cursorX}, ${cursorY})`}>
            <circle
              cx={0}
              cy={0}
              r={interpolate(rippleProgress, [0, 1], [12, 130])}
              stroke={WEB_STAGE_PALETTE.cyan}
              strokeWidth={interpolate(rippleProgress, [0, 1], [10, 2])}
              opacity={1 - rippleProgress}
              filter="url(#w3-cyan-glow)"
            />
            <circle
              cx={0}
              cy={0}
              r={interpolate(rippleProgress, [0, 1], [6, 70])}
              fill={WEB_STAGE_PALETTE.electricBlue}
              opacity={(1 - rippleProgress) * 0.45}
            />
          </g>
        ) : null}

        {/* Cursor vintage haciendo clic */}
        <g
          transform={`translate(${cursorX}, ${cursorY}) scale(${clickPress * 1.45})`}
        >
          <path
            d="M 0 0 L 0 42 L 12 31 L 21 48 L 28 44 L 19 27 L 34 27 Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        </g>

        {/* Píldoras superiores: Sin fotos • Sin videos • Solo texto */}
        <g transform="translate(540, 108)" opacity={noMediaPop}>
          <rect
            x={-370}
            y={-30}
            width={740}
            height={60}
            rx={30}
            fill="rgba(15, 23, 42, 0.94)"
            stroke={WEB_STAGE_PALETTE.electricBlue}
            strokeWidth={3.5}
            filter="url(#w3-blue-glow)"
          />
          <text
            x={0}
            y={10}
            textAnchor="middle"
            fill="#F8FAFC"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={25}
            fontWeight={900}
          >
            🚫 Sin fotos   •   🚫 Sin videos   •   🔗 Enlaces azules
          </text>
        </g>
      </svg>
    </WebCrossSectionStage>
  );
};
