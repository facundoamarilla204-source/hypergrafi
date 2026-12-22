import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import {
  AZUFRE_PALETTE,
  CrossSectionStage,
} from "../components/CrossSectionStage";
import { AZUFRE_SCENES, AZUFRE_SUBTITLES } from "../script";

/**
 * Escena 5 (Párrafo 5) — Choque térmico: 20 °C vs 36 °C.
 * Corte transversal microscópico de la barrita de azufre apoyándose sobre la piel:
 * - Arriba (barra): "Fría • 20 °C ❄️" (cian/amarillo)
 * - Abajo (piel): "Piel tibia • 36 °C 🔥" (coral)
 * - Al dilatarse rápido solo la cara inferior, aparecen grietas que la quiebran por dentro ("Dilatación térmica ⚡").
 */
export const Scene5ThermalShock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = AZUFRE_SCENES.scene5ThermalShock;

  // Etiqueta superior "Fría • 20 °C ❄️" (~frame 95)
  const coldBadgePop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Descenso de la barrita hasta apoyar sobre la piel ("al tocar tu piel tibia" ~frame 265-305)
  const touchProgress = interpolate(frame, [245, 295], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Etiqueta inferior "Piel tibia • 36 °C 🔥" (~frame 288)
  const warmBadgePop = spring({
    frame: Math.max(0, frame - 285),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Dilatación desigual en la base de la barrita ("se dilata de forma despareja" ~frame 450-555)
  const expandProgress = interpolate(frame, [445, 550], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badge "Dilatación térmica ⚡" (~frame 455)
  const dilationBadgePop = spring({
    frame: Math.max(0, frame - 455),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Quiebre limpio en "y se quiebra sola" (frame 558, sincronizado con sulfur-crack.mp3)
  const breakFrame = 558;
  const breakSpring = spring({
    frame: Math.max(0, frame - breakFrame),
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.7 },
  });

  const barDropY = interpolate(touchProgress, [0, 1], [-110, 0]);
  const bottomStretch = expandProgress * 36; // La base se dilata más que la parte superior fría
  const splitGap = frame >= breakFrame ? breakSpring * 26 : 0;
  const leftRot = frame >= breakFrame ? -breakSpring * 6 : 0;
  const rightRot = frame >= breakFrame ? breakSpring * 6 : 0;

  return (
    <CrossSectionStage
      subtitles={AZUFRE_SUBTITLES.scene5ThermalShock}
      durationInFrames={durationInFrames}
      stageBackground="linear-gradient(180deg, #132136 0%, #192236 52%, #2B1D24 100%)"
      stageBorderColor="rgba(251, 191, 36, 0.32)"
    >
      {/* Etiqueta superior: Fría • 20 °C ❄️ */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(coldBadgePop, [0, 1], [0.55, 1])})`,
          opacity: coldBadgePop,
          zIndex: 10,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: `4px solid ${AZUFRE_PALETTE.cyanCold}`,
            borderRadius: 999,
            padding: "16px 38px",
            boxShadow: "0 0 28px rgba(56, 189, 248, 0.42)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 38,
              fontWeight: 900,
              color: AZUFRE_PALETTE.cyanCold,
            }}
          >
            Fría • 20 °C ❄️
          </span>
        </div>
      </div>

      {/* Corte transversal microscópico: barra de azufre sobre capas de piel */}
      <svg
        width={992}
        height={1100}
        viewBox="0 0 992 1100"
        fill="none"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="sulfurThermalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="35%" stopColor="#FBBF24" />
            <stop
              offset="100%"
              stopColor={touchProgress > 0.5 ? "#FF6B4A" : "#D97706"}
            />
          </linearGradient>
          <linearGradient id="skinHeatGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F4B28B" />
            <stop offset="32%" stopColor="#E68A6E" />
            <stop offset="100%" stopColor="#9A342B" />
          </linearGradient>
          <radialGradient id="skinGlow" cx="50%" cy="0%" r="70%">
            <stop
              offset="0%"
              stopColor={AZUFRE_PALETTE.coralHeat}
              stopOpacity={0.55 * touchProgress}
            />
            <stop offset="100%" stopColor={AZUFRE_PALETTE.coralHeat} stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* CAPA INFERIOR: CORTE TRANSVERSAL DE LA PIEL (36 °C) */}
        <g transform="translate(0, 622)">
          {/* Superficie de la piel */}
          <path
            d="M 40 24 Q 496 0 952 24 L 952 430 L 40 430 Z"
            fill="url(#skinHeatGrad)"
            stroke="#FFF1F2"
            strokeWidth={4}
            strokeOpacity={0.35}
          />
          {/* Halo de calor subiendo desde la piel */}
          <rect x={40} y={-90} width={912} height={150} fill="url(#skinGlow)" />
          {/* Capas celulares sutiles en la epidermis/dermis */}
          <line x1={60} y1={95} x2={932} y2={95} stroke="#7F1D1D" strokeWidth={3} strokeDasharray="14 14" opacity={0.35} />
          <line x1={60} y1={175} x2={932} y2={175} stroke="#7F1D1D" strokeWidth={3} strokeDasharray="10 18" opacity={0.28} />
        </g>

        {/* ONDAS DE CALOR SUBIENDO DESDE LA PIEL HACIA LA BARRITA */}
        {touchProgress > 0.4 ? (
          <g
            opacity={interpolate(touchProgress, [0.4, 1], [0, 0.92])}
            style={{
              filter: `drop-shadow(0 0 12px ${AZUFRE_PALETTE.coralHeat})`,
            }}
          >
            {[240, 360, 496, 632, 752].map((x, idx) => {
              const rise = ((frame * 2.2 + idx * 18) % 58);
              return (
                <path
                  key={x}
                  d={`M ${x} ${640 - rise * 0.4} Q ${x - 14} ${612 - rise * 0.6} ${x} ${585 - rise * 0.8} T ${x} ${545 - rise * 0.8}`}
                  stroke={AZUFRE_PALETTE.coralHeat}
                  strokeWidth={6}
                  strokeLinecap="round"
                  fill="none"
                  opacity={1 - rise / 66}
                />
              );
            })}
          </g>
        ) : null}

        {/* BARRITA DE AZUFRE EN CORTE TRANSVERSAL (SE DILATA ABAJO Y SE QUIEBRA) */}
        <g
          transform={`translate(0, ${barDropY})`}
          style={{
            filter: "drop-shadow(0 0 22px rgba(251, 191, 36, 0.55))",
          }}
        >
          {/* Mitad izquierda */}
          <g transform={`translate(${-splitGap}, 0) rotate(${leftRot} 496 470)`}>
            <path
              d={`M 184 350 L 496 350 L 484 440 L 504 510 L 488 628 L ${184 - bottomStretch} 628 C ${152 - bottomStretch} 628 148 350 184 350 Z`}
              fill="url(#sulfurThermalGrad)"
              stroke="#FEF08A"
              strokeWidth={5}
              strokeLinejoin="round"
            />
            {/* Brillo superior frío */}
            <line x1={210} y1={374} x2={468} y2={374} stroke="#E0F2FE" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
          </g>

          {/* Mitad derecha */}
          <g transform={`translate(${splitGap}, 0) rotate(${rightRot} 496 470)`}>
            <path
              d={`M 496 350 L 808 350 C 844 350 ${840 + bottomStretch} 628 ${808 + bottomStretch} 628 L 488 628 L 504 510 L 484 440 Z`}
              fill="url(#sulfurThermalGrad)"
              stroke="#FEF08A"
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <line x1={524} y1={374} x2={786} y2={374} stroke="#E0F2FE" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
          </g>

          {/* Flechas laterales mostrando la dilatación desigual en la cara inferior */}
          {expandProgress > 0.05 ? (
            <g
              opacity={expandProgress}
              style={{ filter: `drop-shadow(0 0 10px ${AZUFRE_PALETTE.coralHeat})` }}
            >
              {/* Flecha izquierda hacia afuera */}
              <path
                d={`M ${175 - bottomStretch} 588 L ${96 - bottomStretch * 0.5} 588 M ${118 - bottomStretch * 0.5} 570 L ${96 - bottomStretch * 0.5} 588 L ${118 - bottomStretch * 0.5} 606`}
                stroke={AZUFRE_PALETTE.coralHeat}
                strokeWidth={8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Flecha derecha hacia afuera */}
              <path
                d={`M ${817 + bottomStretch} 588 L ${896 + bottomStretch * 0.5} 588 M ${874 + bottomStretch * 0.5} 570 L ${896 + bottomStretch * 0.5} 588 L ${874 + bottomStretch * 0.5} 606`}
                stroke={AZUFRE_PALETTE.coralHeat}
                strokeWidth={8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ) : null}

          {/* Grieta propagándose de abajo hacia arriba antes del quiebre */}
          {expandProgress > 0.15 ? (
            <path
              d="M 488 628 L 504 510 L 484 440 L 496 350"
              stroke="#451A03"
              strokeWidth={8}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="300"
              strokeDashoffset={interpolate(expandProgress, [0.15, 0.95], [300, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />
          ) : null}
        </g>
      </svg>

      {/* Badge central de dilatación térmica */}
      {frame >= 455 ? (
        <div
          style={{
            position: "absolute",
            top: 215,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${interpolate(dilationBadgePop, [0, 1], [0.45, 1])})`,
            opacity: dilationBadgePop,
            zIndex: 12,
          }}
        >
          <div
            style={{
              backgroundColor: AZUFRE_PALETTE.sulfurYellow,
              border: "5px solid #FFFBEB",
              borderRadius: 30,
              padding: "16px 38px",
              boxShadow: "0 0 36px rgba(251, 191, 36, 0.65)",
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                color: "#0F172A",
              }}
            >
              Dilatación térmica ⚡
            </span>
          </div>
        </div>
      ) : null}

      {/* Etiqueta inferior: Piel tibia • 36 °C 🔥 */}
      <div
        style={{
          position: "absolute",
          bottom: 72,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(warmBadgePop, [0, 1], [0.55, 1])})`,
          opacity: warmBadgePop,
          zIndex: 10,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: `4px solid ${AZUFRE_PALETTE.coralHeat}`,
            borderRadius: 999,
            padding: "16px 38px",
            boxShadow: "0 0 28px rgba(255, 107, 74, 0.48)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 38,
              fontWeight: 900,
              color: AZUFRE_PALETTE.coralHeat,
            }}
          >
            Piel tibia • 36 °C 🔥
          </span>
        </div>
      </div>
    </CrossSectionStage>
  );
};
