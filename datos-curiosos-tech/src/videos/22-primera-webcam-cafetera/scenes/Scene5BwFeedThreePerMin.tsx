import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WebcamCrossSectionStage } from "../components/WebcamCrossSectionStage";
import { PRIMERA_WEBCAM_SCENES, WEBCAM_STAGE_PALETTE } from "../script";
import {
  CambridgeThreeFloorBuildingSvg,
  WebcamGlowDefs,
} from "../svg/CambridgeCoffeeArt";

export const Scene5BwFeedThreePerMin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEBCAM_SCENES.scene5BwFeedThreePerMin;

  // Tres disparos de obturador sincronizados con el SFX cameraShutter (frames 75, 195, 315)
  const shutterTimes = [75, 195, 315];
  let flashIntensity = 0;
  let photoCount = 1;
  for (let i = 0; i < shutterTimes.length; i++) {
    const dt = frame - shutterTimes[i];
    if (dt >= 0) {
      photoCount = i + 1;
      if (dt < 18) {
        flashIntensity = Math.max(flashIntensity, 1 - dt / 18);
      }
    }
  }

  // Nivel del café bajando levemente con cada foto tomada
  const coffeeLevel =
    photoCount === 1 ? 0.78 : photoCount === 2 ? 0.56 : 0.34;

  const pipPop = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const dashOffset = -frame * 4.2;

  return (
    <WebcamCrossSectionStage
      subtitle="Escribieron un programita que mandaba una foto chiquita en blanco y negro a las pantallas de todos, actualizándose tres veces por minuto."
      keywords={["foto", "chiquita", "blanco", "negro", "tres", "veces", "minuto."]}
      subtitleAccent={WEBCAM_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.032}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebcamGlowDefs prefix="wc5" />

        <CambridgeThreeFloorBuildingSvg
          prefix="wc5"
          frame={frame}
          coffeeFill={coffeeLevel}
          showCoffeeFeeds
          feedFlash={flashIntensity}
          showCameraOnTable
        />

        {/* Cables con pulsos luminosos verde menta subiendo por las paredes hacia los pisos superiores */}
        <g filter="url(#wc5-mint-glow)">
          {/* Tramo vertical principal desde la webcam hasta el Piso 3 */}
          <path
            d="M 556 832 L 502 832 L 502 288 L 776 288"
            stroke={WEBCAM_STAGE_PALETTE.mint}
            strokeWidth={7}
            strokeDasharray="18 14"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            fill="none"
          />
          {/* Derivación Piso 3 izquierda */}
          <path
            d="M 502 288 L 336 288"
            stroke={WEBCAM_STAGE_PALETTE.mint}
            strokeWidth={6}
            strokeDasharray="16 12"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            fill="none"
          />
          {/* Derivación Piso 2 */}
          <path
            d="M 502 570 L 354 570 M 502 570 L 664 570"
            stroke={WEBCAM_STAGE_PALETTE.cyan}
            strokeWidth={6}
            strokeDasharray="16 12"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Mini ventanita ampliada en blanco y negro (128x128 px) flotando en primer plano */}
        <g
          transform={`translate(788, 520) scale(${interpolate(pipPop, [0, 1], [0.65, 1])})`}
          opacity={pipPop}
        >
          {/* Marco de ventana X11 retro */}
          <rect
            x={-166}
            y={-186}
            width={332}
            height={346}
            rx={18}
            fill="#0F172A"
            stroke={WEBCAM_STAGE_PALETTE.mint}
            strokeWidth={5}
            filter="url(#wc5-mint-glow)"
          />
          {/* Barra de título XCoffee */}
          <rect x={-160} y={-180} width={320} height={42} rx={12} fill="#334155" />
          <text
            x={-140}
            y={-152}
            fill="#F8FAFC"
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={20}
            fontWeight={800}
          >
            XCoffee • 128×128 B&amp;W
          </text>
          <circle cx={136} cy={-159} r={7} fill={WEBCAM_STAGE_PALETTE.mint} />

          {/* Imagen en escala de grises pixelada simulada */}
          <rect x={-144} y={-124} width={288} height={224} rx={8} fill="#CBD5E1" />
          {/* Silueta de la cafetera en blanco y negro */}
          <rect x={-72} y={-96} width={144} height={28} rx={4} fill="#475569" />
          <rect x={-72} y={-72} width={34} height={144} fill="#94A3B8" />
          <rect x={-72} y={66} width={144} height={18} rx={4} fill="#1E293B" />
          {/* Jarra B&N */}
          <rect
            x={-28}
            y={-30}
            width={92}
            height={94}
            rx={10}
            fill="#E2E8F0"
            stroke="#334155"
            strokeWidth={4}
          />
          {/* Café oscuro B&N */}
          <rect
            x={-24}
            y={60 - Math.round(coffeeLevel * 76)}
            width={84}
            height={Math.round(coffeeLevel * 76)}
            rx={4}
            fill="#1E293B"
          />

          {/* Líneas sutiles de escaneo CRT */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line
              key={i}
              x1={-144}
              y1={-110 + i * 28}
              x2={144}
              y2={-110 + i * 28}
              stroke="rgba(15, 23, 42, 0.14)"
              strokeWidth={2}
            />
          ))}

          {/* Destello de obturador al actualizar foto */}
          {flashIntensity > 0 ? (
            <rect
              x={-144}
              y={-124}
              width={288}
              height={224}
              rx={8}
              fill="#FFFFFF"
              opacity={flashIntensity * 0.82}
            />
          ) : null}

          <text
            x={0}
            y={136}
            textAnchor="middle"
            fill={WEBCAM_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={22}
            fontWeight={800}
          >
            FRAME #{photoCount} • LIVE
          </text>
        </g>

        {/* Badge inferior: "128×128 px • 3 fotos/min 📸" */}
        <g
          transform={`translate(540, 1028) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-298}
            y={-36}
            width={596}
            height={72}
            rx={36}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={WEBCAM_STAGE_PALETTE.mint}
            strokeWidth={4.5}
            filter="url(#wc5-mint-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill={WEBCAM_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={32}
            fontWeight={900}
          >
            128×128 px • 3 fotos/min 📸
          </text>
        </g>
      </svg>
    </WebcamCrossSectionStage>
  );
};
