import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import {
  BLUEPRINT_FONTS,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { BORRAR_SCENES } from "../script";
import {
  FriendlyTrashBinSvg,
  PhotoFileCardSvg,
} from "../svg/BorrarIllustrations";

export const Scene1TrashMyth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = BORRAR_SCENES.scene1Trash;

  const binEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // 1. Tapa se abre (frames 16-36), luego se cierra de golpe en frame 86
  const lidOpen = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: FRIENDLY_SPRING.pop,
  });
  const lidClose = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.7 },
  });
  const lidAngle =
    interpolate(lidOpen, [0, 1], [0, -60]) +
    interpolate(lidClose, [0, 1], [0, 60]);

  // Golpe seco del tacho cuando la tapa se cierra (frame 88)
  const binBounceY =
    frame >= 86 && frame <= 112
      ? Math.sin((frame - 86) * 0.5) * interpolate(frame, [86, 112], [12, 0])
      : 0;

  // 2. La tarjeta de foto cae dentro del tacho (frames 32-80)
  const dropProgress = interpolate(frame, [32, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.32, 0, 0.67, 0),
  });
  const fallingPhotoY = interpolate(dropProgress, [0, 1], [430, 810]);
  const fallingPhotoScale = interpolate(dropProgress, [0, 0.75, 1], [1, 0.72, 0.4]);
  const fallingPhotoOpacity = interpolate(dropProgress, [0, 0.8, 1], [1, 1, 0]);

  // 3. Enseguida la foto se asoma guiñando por abajo con etiqueta amarilla "¡Sigo acá!" (frame 122)
  const peekPop = spring({
    frame: Math.max(0, frame - 122),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const tagPop = spring({
    frame: Math.max(0, frame - 138),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 160),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        {/* Foto cayendo dentro de la papelera (primera mitad) */}
        {frame < 90 ? (
          <div
            style={{
              position: "absolute",
              left: 540 - 125,
              top: fallingPhotoY,
              transform: `scale(${fallingPhotoScale}) rotate(${interpolate(
                dropProgress,
                [0, 1],
                [-6, 12]
              )}deg)`,
              opacity: fallingPhotoOpacity,
              zIndex: 4,
            }}
          >
            <PhotoFileCardSvg label="foto_vacaciones.jpg" width={250} height={240} />
          </div>
        ) : null}

        {/* Papelera redondeada y amigable al centro */}
        <div
          style={{
            position: "absolute",
            left: 540 - 155,
            top: 660 + binBounceY,
            transform: `scale(${interpolate(binEnter, [0, 1], [0.72, 1])})`,
            opacity: binEnter,
            zIndex: 6,
          }}
        >
          <FriendlyTrashBinSvg lidAngle={lidAngle} width={310} height={350} />
        </div>

        {/* Foto asomándose por abajo guiñando con etiqueta amarilla "¡Sigo acá!" */}
        <div
          style={{
            position: "absolute",
            left: 540 - 140,
            top: interpolate(peekPop, [0, 1], [860, 995]),
            transform: `scale(${interpolate(peekPop, [0, 1], [0.55, 1])}) rotate(${interpolate(
              peekPop,
              [0, 1],
              [0, -7]
            )}deg)`,
            opacity: peekPop,
            zIndex: 8,
          }}
        >
          <PhotoFileCardSvg
            label="foto_vacaciones.jpg"
            winking
            width={280}
            height={268}
          />

          {/* Etiqueta amarilla "¡Sigo acá!" */}
          <div
            style={{
              position: "absolute",
              top: -22,
              right: -135,
              padding: "14px 28px",
              borderRadius: 999,
              backgroundColor: FRIENDLY_COLORS.yellow,
              border: "5px solid #1E293B",
              color: FRIENDLY_COLORS.textNavy,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 34,
              fontWeight: 900,
              boxShadow: "0 14px 28px rgba(15, 23, 42, 0.28)",
              transform: `scale(${interpolate(tagPop, [0, 1], [0.2, 1])}) rotate(8deg)`,
              opacity: tagPop,
              whiteSpace: "nowrap",
            }}
          >
            ¡Sigo acá!
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1385,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
          }}
        >
          <FriendlyBadgePill
            text="Spoiler: vaciar la papelera no borra el archivo"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Se borra"
        highlight="para siempre"
        suffix="?"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
