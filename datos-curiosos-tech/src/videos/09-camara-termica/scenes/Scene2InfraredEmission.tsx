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
  HotCoffeeSvg,
  IceCubeSvg,
  WarmPersonSvg,
} from "../svg/ThermalIllustrations";

type EmissionCardProps = {
  tempLabel: string;
  title: string;
  waveColor: string;
  waveSpeed: number;
  waveCount: number;
  badgeBg: string;
  badgeColor: string;
  enterProgress: number;
  frame: number;
  icon: React.ReactNode;
};

const EmissionCard: React.FC<EmissionCardProps> = ({
  tempLabel,
  title,
  waveColor,
  waveSpeed,
  waveCount,
  badgeBg,
  badgeColor,
  enterProgress,
  frame,
  icon,
}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: FRIENDLY_COLORS.surfaceWhite,
        border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
        borderRadius: 34,
        padding: "22px 34px",
        boxShadow: CARD_SHADOW_LIGHT,
        transform: `scale(${interpolate(enterProgress, [0, 1], [0.84, 1])}) translateY(${interpolate(enterProgress, [0, 1], [28, 0])}px)`,
        opacity: enterProgress,
      }}
    >
      {/* Objeto + etiqueta */}
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <div
          style={{
            width: 136,
            height: 136,
            borderRadius: 28,
            backgroundColor: "#FFF9F0",
            border: `3px solid ${FRIENDLY_COLORS.borderSoft}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
            }}
          >
            {title}
          </span>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              backgroundColor: badgeBg,
              color: badgeColor,
              padding: "8px 20px",
              borderRadius: 999,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 900,
            }}
          >
            {tempLabel}
          </div>
        </div>
      </div>

      {/* Ondas infrarrojas animadas hacia la derecha */}
      <svg width={180} height={110} viewBox="0 0 180 110" fill="none">
        {Array.from({ length: waveCount }).map((_, idx) => {
          const cycle = ((frame * waveSpeed + idx * (1 / waveCount)) % 1 + 1) % 1;
          const xShift = interpolate(cycle, [0, 1], [12, 132]);
          const opacity = interpolate(cycle, [0, 0.25, 0.85, 1], [0, 0.95, 0.7, 0]);
          const amplitude = 24 + idx * 4;

          return (
            <path
              key={idx}
              d={`M ${xShift} ${55 - amplitude} Q ${xShift + 24} 55 ${xShift} ${55 + amplitude}`}
              stroke={waveColor}
              strokeWidth={8}
              strokeLinecap="round"
              opacity={opacity}
            />
          );
        })}
      </svg>
    </div>
  );
};

export const Scene2InfraredEmission: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CAMARA_TERMICA_SCENES.scene2InfraredEmission;

  const card1Enter = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const card2Enter = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const card3Enter = spring({
    frame: Math.max(0, frame - 195),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 300),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* 3 tarjetas de emisión infrarroja */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 80,
            right: 80,
            display: "flex",
            flexDirection: "column",
            gap: 28,
            zIndex: 8,
          }}
        >
          <EmissionCard
            title="Cubito de hielo"
            tempLabel="-5 °C ❄️"
            waveColor={FRIENDLY_COLORS.skyBlue}
            waveSpeed={0.008}
            waveCount={2}
            badgeBg="#DBEAFE"
            badgeColor="#1E3A8A"
            enterProgress={card1Enter}
            frame={frame}
            icon={<IceCubeSvg size={114} />}
          />

          <EmissionCard
            title="Una persona"
            tempLabel="36.5 °C 🧍"
            waveColor={FRIENDLY_COLORS.coral}
            waveSpeed={0.016}
            waveCount={3}
            badgeBg="#FFEDD5"
            badgeColor="#9A3412"
            enterProgress={card2Enter}
            frame={frame}
            icon={<WarmPersonSvg size={114} />}
          />

          <EmissionCard
            title="Café humeante"
            tempLabel="75 °C ☕"
            waveColor={FRIENDLY_COLORS.yellow}
            waveSpeed={0.025}
            waveCount={4}
            badgeBg={FRIENDLY_COLORS.coral}
            badgeColor="#FFFFFF"
            enterProgress={card3Enter}
            frame={frame}
            icon={<HotCoffeeSvg size={114} steamPhase={frame * 0.14} />}
          />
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
            text="Cuanto más caliente está algo, más energía emite"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
            borderColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Todo emite"
        highlight="luz infrarroja"
        suffix="invisible"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
