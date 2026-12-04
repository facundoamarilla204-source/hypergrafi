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
import {
  ConfettiBurstSvg,
  FriendlyBadgePill,
} from "../../01-face-id/svg/FriendlyIllustrations";
import { GPS_SCENES } from "../script";
import { FriendlySatelliteSvg, LocationPinSvg } from "../svg/GpsIllustrations";

export const Scene5Triangulation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = GPS_SCENES.scene5Triangulation;

  const mapEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Dibujo progresivo de los 3 círculos que se cruzan exactamente en (456, 380)
  // Sat 1: (256, 230), r = 250 -> dist = sqrt(200^2 + 150^2) = 250
  // Sat 2: (656, 230), r = 250 -> dist = sqrt(200^2 + 150^2) = 250
  // Sat 3: (456, 600), r = 220 -> dist = 220
  const circle1Progress = interpolate(frame, [20, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const circle2Progress = interpolate(frame, [52, 94], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const circle3Progress = interpolate(frame, [84, 126], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Salto del pin verde menta exacto en el cruce (frame 128)
  const pinPop = spring({
    frame: Math.max(0, frame - 128),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const tagPop = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const confettiProgress = spring({
    frame: Math.max(0, frame - 128),
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.9 },
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 156),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const circles = [
    {
      cx: 256,
      cy: 230,
      r: 250,
      color: FRIENDLY_COLORS.coral,
      fill: "rgba(255, 107, 74, 0.12)",
      progress: circle1Progress,
    },
    {
      cx: 656,
      cy: 230,
      r: 250,
      color: FRIENDLY_COLORS.skyBlue,
      fill: "rgba(59, 130, 246, 0.12)",
      progress: circle2Progress,
    },
    {
      cx: 456,
      cy: 600,
      r: 220,
      color: FRIENDLY_COLORS.yellow,
      fill: "rgba(251, 191, 36, 0.14)",
      progress: circle3Progress,
    },
  ];

  // Punto exacto de intersección dentro del mapa (left: 84, top: 470, width: 912, height: 760)
  const pinCenterX = 456;
  const pinCenterY = 380;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Vista de mapa limpio y redondeado */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 84,
            width: 912,
            height: 760,
            borderRadius: 46,
            backgroundColor: "#FFFFFF",
            border: "7px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(mapEnter, [0, 1], [0.86, 1])})`,
            opacity: mapEnter,
          }}
        >
          <svg
            width={912}
            height={760}
            viewBox="0 0 912 760"
            fill="none"
          >
            {/* Base del mapa limpio */}
            <rect width={912} height={760} fill="#FFFDF9" />

            {/* Bloques urbanos / parques muy suaves */}
            <rect x={44} y={48} width={190} height={130} rx={24} fill="#ECFDF5" />
            <rect x={676} y={48} width={190} height={150} rx={24} fill="#EFF6FF" />
            <rect x={54} y={560} width={210} height={145} rx={24} fill="#FEF3C7" opacity={0.55} />
            <rect x={650} y={550} width={215} height={155} rx={24} fill="#ECFDF5" />

            {/* Calles limpias y suaves */}
            <path d="M 0 230 H 912" stroke="#E2E8F0" strokeWidth={18} />
            <path d="M 0 500 H 912" stroke="#E2E8F0" strokeWidth={18} />
            <path d="M 256 0 V 760" stroke="#E2E8F0" strokeWidth={18} />
            <path d="M 656 0 V 760" stroke="#E2E8F0" strokeWidth={18} />
            <path d="M 456 0 V 760" stroke="#F1F5F9" strokeWidth={12} />
            <path d="M 0 380 H 912" stroke="#F1F5F9" strokeWidth={12} />

            {/* 3 círculos de distancia dibujándose progresivamente */}
            {circles.map((c, idx) => {
              const circumference = 2 * Math.PI * c.r;
              const dashOffset = circumference * (1 - c.progress);
              return (
                <g key={idx}>
                  <circle
                    cx={c.cx}
                    cy={c.cy}
                    r={c.r}
                    fill={c.fill}
                    opacity={c.progress}
                  />
                  <circle
                    cx={c.cx}
                    cy={c.cy}
                    r={c.r}
                    fill="none"
                    stroke={c.color}
                    strokeWidth={8}
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                  />
                  {/* Punto origen del satélite */}
                  <circle
                    cx={c.cx}
                    cy={c.cy}
                    r={10}
                    fill={c.color}
                    stroke="#1E293B"
                    strokeWidth={4}
                    opacity={c.progress > 0.02 ? 1 : 0}
                  />
                </g>
              );
            })}

            {/* Destello exacto en el punto de intersección */}
            {pinPop > 0.05 ? (
              <circle
                cx={pinCenterX}
                cy={pinCenterY}
                r={interpolate(pinPop, [0, 1], [8, 28])}
                fill="rgba(16, 185, 129, 0.28)"
              />
            ) : null}
          </svg>

          {/* 3 mini satélites ubicados en los centros de cada círculo */}
          {[
            { x: 256, y: 230, color: FRIENDLY_COLORS.coral, p: circle1Progress },
            { x: 656, y: 230, color: FRIENDLY_COLORS.skyBlue, p: circle2Progress },
            { x: 456, y: 600, color: FRIENDLY_COLORS.yellow, p: circle3Progress },
          ].map((s, idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: s.x - 52,
                top: s.y - 44,
                transform: `scale(${interpolate(s.p, [0, 0.25], [0.4, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })})`,
                opacity: s.p > 0.01 ? 1 : 0,
                pointerEvents: "none",
              }}
            >
              <FriendlySatelliteSvg size={104} accentColor={s.color} />
            </div>
          ))}

          {/* Pin verde menta saltando en el punto exacto donde se cruzan los 3 bordes */}
          <div
            style={{
              position: "absolute",
              left: pinCenterX - 52,
              top: pinCenterY - 108,
              transform: `scale(${interpolate(pinPop, [0, 1], [0.1, 1])}) translateY(${interpolate(
                pinPop,
                [0, 1],
                [-40, 0]
              )}px)`,
              transformOrigin: "center bottom",
              opacity: pinPop,
              zIndex: 10,
            }}
          >
            <LocationPinSvg color={FRIENDLY_COLORS.mint} size={104} />
          </div>

          {/* Etiqueta "¡Estás acá! 📍" */}
          <div
            style={{
              position: "absolute",
              left: pinCenterX,
              top: pinCenterY - 186,
              transform: `translate(-50%, 0) scale(${interpolate(tagPop, [0, 1], [0.25, 1])})`,
              opacity: tagPop,
              padding: "12px 28px",
              borderRadius: 999,
              backgroundColor: FRIENDLY_COLORS.mint,
              border: "5px solid #1E293B",
              color: "#FFFFFF",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 34,
              fontWeight: 900,
              boxShadow: "0 14px 28px rgba(16, 185, 129, 0.35)",
              whiteSpace: "nowrap",
              zIndex: 12,
            }}
          >
            ¡Estás acá! 📍
          </div>
        </div>

        {/* Confeti geométrico celebrando la ubicación exacta */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 14 }}
        >
          <ConfettiBurstSvg progress={confettiProgress} cx={540} cy={850} />
        </svg>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1355,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 15,
          }}
        >
          <FriendlyBadgePill
            text="Con 4 satélites calcula hasta tu altura"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Cruza"
        highlight="3 distancias"
        suffix="y te encuentra"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
