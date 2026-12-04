import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

type AnimatedCounterProps = {
  from?: number;
  to: number;
  startFrame?: number;
  durationFrames?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  thousandsSeparator?: string;
};

function formatNumber(value: number, decimals: number, separator: string): string {
  const fixed = value.toFixed(decimals);
  const [intPart, decPart] = fixed.split(".");
  const withSep = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  return decPart !== undefined ? `${withSep}.${decPart}` : withSep;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  from = 0,
  to,
  startFrame = 10,
  durationFrames = 75,
  decimals = 0,
  suffix = "",
  prefix = "",
  thousandsSeparator = ".",
}) => {
  const frame = useCurrentFrame();

  const current = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [from, to],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }
  );

  return (
    <span style={{ fontVariantNumeric: "tabular-nums" }}>
      {prefix}
      {formatNumber(current, decimals, thousandsSeparator)}
      {suffix}
    </span>
  );
};
