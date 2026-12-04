import React from "react";
import { interpolate } from "remotion";
import { BLUEPRINT_COLORS } from "../../../theme/tokens";

type MechanicalLockSvgProps = {
  unlockProgress: number; // 0 = cerrado, 1 = arco levantado
  size?: number;
  lockedColor?: string;
  unlockedColor?: string;
};

export const MechanicalLockSvg: React.FC<MechanicalLockSvgProps> = ({
  unlockProgress,
  size = 136,
  lockedColor = BLUEPRINT_COLORS.orange,
  unlockedColor = BLUEPRINT_COLORS.emerald,
}) => {
  const isUnlocked = unlockProgress > 0.45;
  const activeColor = isUnlocked ? unlockedColor : lockedColor;
  const shackleLiftY = interpolate(unlockProgress, [0, 1], [0, -18]);
  const shackleRotate = interpolate(unlockProgress, [0.35, 1], [0, -16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 -18 140 158"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Arco mecánico del candado que se levanta */}
      <g
        transform={`translate(0, ${shackleLiftY}) rotate(${shackleRotate}, 44, 62)`}
      >
        <path
          d="M 44 64 L 44 44 C 44 26 56 16 70 16 C 84 16 96 26 96 44 L 96 64"
          stroke={activeColor}
          strokeWidth={9}
          strokeLinecap="round"
        />
      </g>

      {/* Cuerpo sólido del candado */}
      <rect
        x={28}
        y={60}
        width={84}
        height={64}
        rx={14}
        fill={isUnlocked ? BLUEPRINT_COLORS.emeraldTint : BLUEPRINT_COLORS.surfaceLight}
        stroke={activeColor}
        strokeWidth={3.2}
      />

      {/* Símbolo central: cerradura o tilde de verificación */}
      {isUnlocked ? (
        <path
          d="M 54 92 L 65 103 L 88 80"
          stroke={unlockedColor}
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <g>
          <circle cx={70} cy={86} r={7} fill={activeColor} />
          <rect x={67} y={90} width={6} height={15} rx={3} fill={activeColor} />
        </g>
      )}
    </svg>
  );
};
