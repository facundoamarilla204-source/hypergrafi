import React from "react";
import {
  AbsoluteFill,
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
import { CAMARA_TERMICA_SCENES } from "../script";
import {
  StandardCameraSvg,
  ThermalScannerSvg,
} from "../svg/ThermalIllustrations";

export const Scene3BeyondVisibleLight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CAMARA_TERMICA_SCENES.scene3BeyondVisibleLight;

  const panelEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const camEnter = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const scannerEnter = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 235),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Escáner térmico barriendo la zona infrarroja (x entre 320 y 760)
  const scanProgress = interpolate(frame, [120, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scannerX = interpolate(scanProgress, [0, 1], [340, 740]);
  const irGlowOpacity = interpolate(scanProgress, [0, 0.25, 1], [0.18, 0.75, 1]);

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Contenedor principal del espectro */}
        <div
          style={{
            position: "absolute",
            top: 485,
            left: 72,
            right: 72,
            height: 700,
            borderRadius: 42,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "40px 38px",
            transform: `scale(${interpolate(panelEnter, [0, 1], [0.88, 1])})`,
            opacity: panelEnter,
            zIndex: 8,
          }}
        >
          {/* Cámara común apuntando a Luz Visible (izquierda) */}
          <div
            style={{
              position: "absolute",
              left: 72,
              top: 72,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              transform: `scale(${interpolate(camEnter, [0, 1], [0.5, 1])})`,
              opacity: camEnter,
            }}
          >
            <div
              style={{
                backgroundColor: "#EFF6FF",
                border: `3px solid ${FRIENDLY_COLORS.skyBlue}`,
                borderRadius: 999,
                padding: "8px 18px",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 22,
                fontWeight: 900,
                color: "#1E3A8A",
              }}
            >
              Cámara común
            </div>
            <StandardCameraSvg size={114} />
            <div
              style={{
                width: 6,
                height: 46,
                borderRadius: 999,
                backgroundColor: FRIENDLY_COLORS.skyBlue,
              }}
            />
          </div>

          {/* Escáner térmico barriendo la zona Infrarroja (derecha) */}
          <div
            style={{
              position: "absolute",
              left: scannerX - 95,
              top: 66,
              width: 190,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              transform: `scale(${interpolate(scannerEnter, [0, 1], [0.5, 1])})`,
              opacity: scannerEnter,
              zIndex: 14,
            }}
          >
            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.coral,
                borderRadius: 999,
                padding: "8px 18px",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 22,
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              Escáner térmico
            </div>
            <ThermalScannerSvg size={116} />
            {/* Haz de lectura hacia la barra */}
            <div
              style={{
                width: 110,
                height: 54,
                background:
                  "linear-gradient(180deg, rgba(255, 107, 74, 0.45), rgba(251, 191, 36, 0.05))",
                clipPath: "polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)",
              }}
            />
          </div>

          {/* Barra del espectro de luz */}
          <div
            style={{
              position: "absolute",
              left: 44,
              right: 44,
              top: 325,
              height: 150,
              borderRadius: 30,
              border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
              overflow: "hidden",
              display: "flex",
              boxShadow: "0 12px 28px rgba(30, 41, 59, 0.12)",
            }}
          >
            {/* Franja pequeña: Luz visible (arcoíris suave) */}
            <div
              style={{
                width: "26%",
                height: "100%",
                background:
                  "linear-gradient(90deg, #60A5FA 0%, #34D399 35%, #FBBF24 68%, #F87171 100%)",
                borderRight: `5px solid ${FRIENDLY_COLORS.textNavy}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            />

            {/* Zona amplia: Infrarrojo (Calor) que se ilumina con el escáner */}
            <div
              style={{
                width: "74%",
                height: "100%",
                backgroundColor: "#1E293B",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(90deg, #F97316 0%, #FF6B4A 50%, #FBBF24 100%)",
                  opacity: irGlowOpacity,
                }}
              />
              <span
                style={{
                  position: "relative",
                  zIndex: 2,
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 32,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  textShadow: "0 2px 10px rgba(15, 23, 42, 0.45)",
                }}
              >
                Infrarrojo (Calor) 🌡️
              </span>
            </div>
          </div>

          {/* Etiquetas inferiores debajo de cada zona */}
          <div
            style={{
              position: "absolute",
              left: 44,
              right: 44,
              top: 505,
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "26%",
                textAlign: "center",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Luz visible 👁️
            </div>
            <div
              style={{
                width: "74%",
                textAlign: "center",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 800,
                color: FRIENDLY_COLORS.textMuted,
              }}
            >
              Invisible para el ojo humano y el vidrio común
            </div>
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1365,
            left: 54,
            right: 54,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="El vidrio común frena el infrarrojo: por eso usan lentes especiales"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Está"
        highlight="fuera"
        suffix="de lo que ven tus ojos"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
