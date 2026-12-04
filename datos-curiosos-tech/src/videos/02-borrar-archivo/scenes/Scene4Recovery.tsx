import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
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
import { BORRAR_SCENES } from "../script";
import {
  MagnifyingGlassSvg,
  PhotoFileCardSvg,
} from "../svg/BorrarIllustrations";

export const Scene4Recovery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = BORRAR_SCENES.scene4Recovery;

  const gridEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Recorrido suave de la lupa hasta posarse sobre el bloque "LIBRE" superior derecho (índice 2)
  const magnifierMove = interpolate(frame, [45, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const magX = interpolate(magnifierMove, [0, 1], [150, 625]);
  const magY = interpolate(magnifierMove, [0, 0.5, 1], [1040, 820, 665]);

  // Al llegar la lupa sobre el bloque LIBRE, se revela claramente Foto.jpg adentro
  const revealPop = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Cuadrícula de 6 bloques redondeados de memoria (4 ocupados en azul, 2 "LIBRE")
  const blocks = [
    { id: 0, type: "used", label: "Apps", color: FRIENDLY_COLORS.skyBlue },
    { id: 1, type: "used", label: "Videos", color: FRIENDLY_COLORS.skyBlue },
    { id: 2, type: "free-hidden", label: "LIBRE", color: FRIENDLY_COLORS.yellow },
    { id: 3, type: "used", label: "Música", color: FRIENDLY_COLORS.skyBlue },
    { id: 4, type: "free", label: "LIBRE", color: "#CBD5E1" },
    { id: 5, type: "used", label: "Chats", color: FRIENDLY_COLORS.skyBlue },
  ] as const;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={26}
      >
        {/* Cuadrícula simple de 6 bloques redondeados de memoria (3x2) */}
        <div
          style={{
            position: "absolute",
            top: 560,
            left: 84,
            right: 84,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 26,
            opacity: gridEnter,
            transform: `scale(${interpolate(gridEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          {blocks.map((block) => {
            if (block.type === "used") {
              return (
                <div
                  key={block.id}
                  style={{
                    height: 270,
                    borderRadius: 30,
                    backgroundColor: FRIENDLY_COLORS.skyBlue,
                    border: "5px solid #1E293B",
                    boxShadow: CARD_SHADOW_LIGHT,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 20,
                      backgroundColor: "rgba(255, 255, 255, 0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 8,
                        backgroundColor: "#FFFFFF",
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontFamily: BLUEPRINT_FONTS.sans,
                      fontSize: 30,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    {block.label}
                  </span>
                </div>
              );
            }

            if (block.type === "free") {
              return (
                <div
                  key={block.id}
                  style={{
                    height: 270,
                    borderRadius: 30,
                    backgroundColor: "rgba(255, 255, 255, 0.55)",
                    border: "4px dashed #94A3B8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: BLUEPRINT_FONTS.sans,
                      fontSize: 30,
                      fontWeight: 900,
                      color: "#94A3B8",
                    }}
                  >
                    LIBRE
                  </span>
                </div>
              );
            }

            // Bloque "LIBRE" donde la lupa revela Foto.jpg intacta adentro
            return (
              <div
                key={block.id}
                style={{
                  position: "relative",
                  height: 270,
                  borderRadius: 30,
                  backgroundColor:
                    revealPop > 0.2 ? "#FFFBEB" : "rgba(255, 255, 255, 0.55)",
                  border:
                    revealPop > 0.2
                      ? `5px solid ${FRIENDLY_COLORS.yellow}`
                      : "4px dashed #94A3B8",
                  boxShadow: revealPop > 0.2 ? CARD_SHADOW_LIGHT : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "visible",
                }}
              >
                {/* Etiqueta LIBRE antes de revelar */}
                <span
                  style={{
                    position: "absolute",
                    top: 14,
                    padding: "4px 16px",
                    borderRadius: 999,
                    backgroundColor: "#FEF3C7",
                    color: "#B45309",
                    fontFamily: BLUEPRINT_FONTS.sans,
                    fontSize: 20,
                    fontWeight: 900,
                  }}
                >
                  LIBRE
                </span>

                {/* Foto.jpg intacta revelada por la lupa */}
                <div
                  style={{
                    marginTop: 28,
                    opacity: interpolate(revealPop, [0, 1], [0.16, 1]),
                    transform: `scale(${interpolate(revealPop, [0, 1], [0.78, 1])})`,
                  }}
                >
                  <PhotoFileCardSvg label="Foto.jpg" width={196} height={188} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Lupa animada recorriendo hasta el bloque LIBRE */}
        <div
          style={{
            position: "absolute",
            left: magX,
            top: magY,
            zIndex: 12,
            pointerEvents: "none",
            transform: `scale(${interpolate(gridEnter, [0, 1], [0.6, 1])})`,
            opacity: gridEnter,
          }}
        >
          <MagnifyingGlassSvg size={220} />
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1320,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
          }}
        >
          <FriendlyBadgePill
            text="Por eso existen apps para recuperar archivos"
            bg={FRIENDLY_COLORS.textNavy}
            textColor="#FFF9F0"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Sigue ahí como"
        highlight="espacio libre"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
