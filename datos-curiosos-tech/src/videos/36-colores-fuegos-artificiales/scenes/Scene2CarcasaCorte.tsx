import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, FUEGOS_PALETTE } from "../components/FullBleedStage";
import { FUEGOS_SCENES, FUEGOS_SUBTITLES } from "../script";
import {
  FireworkShellCutawaySvg,
  NightCitySkyBackdrop,
} from "../svg/FireworksIllustrations";

export const Scene2CarcasaCorte: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = FUEGOS_SCENES.scene2CarcasaCorte.durationInFrames;

  // Zoom-through progresivo hacia la esfera negra en el aire
  const zoomIn = interpolate(frame, [0, 175, 420], [0.84, 1.04, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Apertura por la mitad al decir "Adentro de cada fuego artificial..." (158f)
  const openProgress = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.9 },
  });

  // Brillo intenso de las bolitas al mencionar "bolitas" y "sal metálica"
  const pelletsGlow = interpolate(frame, [285, 365], [0.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badge 1: "Sin pintura ni LEDs ❌" (visible en la primera frase 20f -> 158f)
  const mythEnter = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 14, stiffness: 230, mass: 0.6 },
  });
  const mythExit = interpolate(frame, [148, 170], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badge 2: "Sales metálicas" al revelar el interior (385f)
  const saltsPop = spring({
    frame: Math.max(0, frame - 390),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={FUEGOS_SUBTITLES.scene2CarcasaCorte}
      durationInFrames={duration}
      transitionIn="zoom"
    >
      <NightCitySkyBackdrop
        animFrame={frame}
        skyTintColor={FUEGOS_PALETTE.sodiumGold}
        skyTintOpacity={0.14 * openProgress}
        blurAmount={5}
        showRooftops={false}
      />

      {/* Resplandor radial de laboratorio macro */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 53%, rgba(56, 189, 248, 0.14) 0%, rgba(7, 11, 20, 0) 64%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoomIn})`,
          transformOrigin: "50% 53%",
        }}
      >
        <FireworkShellCutawaySvg
          animFrame={frame}
          openProgress={openProgress}
          pelletsGlow={pelletsGlow}
        />
      </div>

      {/* Badge 1: "Sin pintura ni LEDs ❌" */}
      {mythExit > 0.01 ? (
        <div
          style={{
            position: "absolute",
            bottom: 240,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(mythEnter, [0, 1], [0.76, 1])})`,
            opacity: mythEnter * mythExit,
            padding: "20px 42px",
            borderRadius: 28,
            backgroundColor: "rgba(7, 11, 20, 0.92)",
            border: `3.5px solid ${FUEGOS_PALETTE.strontiumRed}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 38px rgba(255, 77, 77, 0.45)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Sin pintura ni LEDs ❌
        </div>
      ) : null}

      {/* Badge 2: "Sales metálicas" */}
      <div
        style={{
          position: "absolute",
          bottom: 240,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(saltsPop, [0, 1], [0.76, 1])})`,
          opacity: saltsPop,
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "20px 44px",
          borderRadius: 28,
          backgroundColor: "rgba(7, 11, 20, 0.92)",
          border: `3.5px solid ${FUEGOS_PALETTE.bariumGreen}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 42,
          fontWeight: 900,
          boxShadow: "0 0 42px rgba(52, 211, 153, 0.48)",
          whiteSpace: "nowrap",
          zIndex: 22,
        }}
      >
        <span style={{ display: "inline-flex", gap: 8 }}>
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              backgroundColor: FUEGOS_PALETTE.strontiumRed,
              boxShadow: `0 0 12px ${FUEGOS_PALETTE.strontiumRed}`,
            }}
          />
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              backgroundColor: FUEGOS_PALETTE.sodiumGold,
              boxShadow: `0 0 12px ${FUEGOS_PALETTE.sodiumGold}`,
            }}
          />
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              backgroundColor: FUEGOS_PALETTE.bariumGreen,
              boxShadow: `0 0 12px ${FUEGOS_PALETTE.bariumGreen}`,
            }}
          />
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              backgroundColor: FUEGOS_PALETTE.copperBlue,
              boxShadow: `0 0 12px ${FUEGOS_PALETTE.copperBlue}`,
            }}
          />
        </span>
        Sales metálicas
      </div>
    </FullBleedStage>
  );
};
