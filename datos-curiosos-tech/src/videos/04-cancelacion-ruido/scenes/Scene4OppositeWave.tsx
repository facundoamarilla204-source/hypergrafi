import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import {
  BLUEPRINT_FONTS,
  CARD_SHADOW_LIGHT,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { ANC_SCENES } from "../script";
import {
  buildSineWavePath,
  FriendlyChipSvg,
} from "../svg/NoiseCancelIllustrations";

export const Scene4OppositeWave: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ANC_SCENES.scene4OppositeWave;

  const topLanePop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const bottomLanePop = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Dibujo progresivo de la onda azul invertida desde el chip
  const antiWaveDraw = interpolate(frame, [74, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const alignPop = spring({
    frame: Math.max(0, frame - 132),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Dos ciclos exactos en x = 220..820 (ancho 600 -> 1 ciclo = 300px)
  // Crestas de +1 en x = 295 (t=0.125) y x = 595 (t=0.625)
  // Valles de +1 en x = 445 (t=0.375) y x = 745 (t=0.875)
  const waveStartX = 220;
  const waveEndX = 820;
  const cycles = 2;

  const realWavePath = buildSineWavePath({
    startX: waveStartX,
    endX: waveEndX,
    centerY: 165,
    amplitude: 68,
    cycles,
    invert: false,
  });

  const antiWaveEndX = interpolate(antiWaveDraw, [0, 1], [waveStartX + 4, waveEndX]);
  const antiWaveCycles = cycles * antiWaveDraw;
  const antiWavePath = buildSineWavePath({
    startX: waveStartX,
    endX: antiWaveEndX,
    centerY: 165,
    amplitude: 68,
    cycles: antiWaveCycles,
    invert: true,
  });

  const markers = [
    { x: 295, topText: "+1", bottomText: "-1", topY: 74, bottomY: 256 },
    { x: 445, topText: "-1", bottomText: "+1", topY: 256, bottomY: 74 },
    { x: 595, topText: "+1", bottomText: "-1", topY: 74, bottomY: 256 },
    { x: 745, topText: "-1", bottomText: "+1", topY: 256, bottomY: 74 },
  ];

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={26}
      >
        {/* Contenedor de 2 carriles didácticos */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 72,
            right: 72,
            display: "flex",
            flexDirection: "column",
            gap: 34,
          }}
        >
          {/* CARRIL 1 (ARRIBA): Onda sinusoidal coral "Ruido real: +1" */}
          <div
            style={{
              position: "relative",
              height: 360,
              borderRadius: 38,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              border: `5.5px solid ${FRIENDLY_COLORS.coral}`,
              boxShadow: CARD_SHADOW_LIGHT,
              transform: `scale(${interpolate(topLanePop, [0, 1], [0.84, 1])})`,
              opacity: topLanePop,
            }}
          >
            {/* Etiqueta superior */}
            <div
              style={{
                position: "absolute",
                top: 22,
                left: 28,
                padding: "10px 26px",
                borderRadius: 999,
                backgroundColor: "#FFF1F2",
                border: `3.5px solid ${FRIENDLY_COLORS.coral}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                color: FRIENDLY_COLORS.coral,
              }}
            >
              Ruido real: +1
            </div>

            <svg
              width={936}
              height={360}
              viewBox="0 0 936 360"
              fill="none"
              style={{ position: "absolute", inset: 0 }}
            >
              {/* Eje cero punteado */}
              <line
                x1={60}
                y1={205}
                x2={876}
                y2={205}
                stroke="#CBD5E1"
                strokeWidth={4}
                strokeDasharray="10 10"
              />
              {/* Onda coral */}
              <g transform="translate(0, 40)">
                <path
                  d={realWavePath}
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth={11}
                  strokeLinecap="round"
                />
                {markers.map((m, idx) => (
                  <g key={idx} opacity={alignPop}>
                    <circle
                      cx={m.x}
                      cy={m.topY + 23}
                      r={10}
                      fill={FRIENDLY_COLORS.coral}
                      stroke="#FFFFFF"
                      strokeWidth={3.5}
                    />
                    <text
                      x={m.x}
                      y={m.topY < 150 ? m.topY + 2 : m.topY + 56}
                      textAnchor="middle"
                      fill={FRIENDLY_COLORS.coral}
                      fontFamily={BLUEPRINT_FONTS.sans}
                      fontSize={25}
                      fontWeight={900}
                    >
                      {m.topText}
                    </text>
                  </g>
                ))}
              </g>
            </svg>
          </div>

          {/* CARRIL 2 (ABAJO): Chip enviando onda sinusoidal azul invertida "Anti-ruido: -1" */}
          <div
            style={{
              position: "relative",
              height: 360,
              borderRadius: 38,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              border: `5.5px solid ${FRIENDLY_COLORS.skyBlue}`,
              boxShadow: CARD_SHADOW_LIGHT,
              transform: `scale(${interpolate(bottomLanePop, [0, 1], [0.84, 1])})`,
              opacity: bottomLanePop,
            }}
          >
            {/* Etiqueta superior */}
            <div
              style={{
                position: "absolute",
                top: 22,
                left: 28,
                padding: "10px 26px",
                borderRadius: 999,
                backgroundColor: "#EFF6FF",
                border: `3.5px solid ${FRIENDLY_COLORS.skyBlue}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                color: FRIENDLY_COLORS.skyBlue,
              }}
            >
              Anti-ruido: -1
            </div>

            {/* Chip a la izquierda emitiendo la onda invertida */}
            <div
              style={{
                position: "absolute",
                left: 42,
                top: 136,
                zIndex: 6,
              }}
            >
              <FriendlyChipSvg
                size={134}
                label="ANC"
                glow={0.5 + Math.sin(frame * 0.22) * 0.4}
              />
            </div>

            <svg
              width={936}
              height={360}
              viewBox="0 0 936 360"
              fill="none"
              style={{ position: "absolute", inset: 0 }}
            >
              {/* Eje cero punteado */}
              <line
                x1={180}
                y1={205}
                x2={876}
                y2={205}
                stroke="#CBD5E1"
                strokeWidth={4}
                strokeDasharray="10 10"
              />
              {/* Onda azul invertida */}
              <g transform="translate(0, 40)">
                {antiWaveDraw > 0.02 ? (
                  <path
                    d={antiWavePath}
                    stroke={FRIENDLY_COLORS.skyBlue}
                    strokeWidth={11}
                    strokeLinecap="round"
                  />
                ) : null}
                {markers.map((m, idx) => (
                  <g key={idx} opacity={alignPop}>
                    <circle
                      cx={m.x}
                      cy={m.bottomY - 23}
                      r={10}
                      fill={FRIENDLY_COLORS.skyBlue}
                      stroke="#FFFFFF"
                      strokeWidth={3.5}
                    />
                    <text
                      x={m.x}
                      y={m.bottomY < 150 ? m.bottomY - 40 : m.bottomY + 12}
                      textAnchor="middle"
                      fill={FRIENDLY_COLORS.skyBlue}
                      fontFamily={BLUEPRINT_FONTS.sans}
                      fontSize={25}
                      fontWeight={900}
                    >
                      {m.bottomText}
                    </text>
                  </g>
                ))}
              </g>
            </svg>
          </div>
        </div>

        {/* Líneas verticales punteadas suaves mostrando el alineamiento cresta ↔ valle */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          fill="none"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 12 }}
        >
          {markers.map((m, idx) => (
            <line
              key={idx}
              x1={72 + m.x}
              y1={790}
              x2={72 + m.x}
              y2={915}
              stroke={FRIENDLY_COLORS.mint}
              strokeWidth={4.5}
              strokeDasharray="8 8"
              opacity={alignPop * 0.8}
            />
          ))}
        </svg>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1350,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
          }}
        >
          <FriendlyBadgePill
            text="Es una copia invertida en milisegundos"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Crea una onda"
        highlight="opuesta"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
