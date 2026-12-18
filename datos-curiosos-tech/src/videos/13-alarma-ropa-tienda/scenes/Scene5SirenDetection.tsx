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
import { ALARMA_ROPA_SCENES } from "../script";
import { AlarmSirenSvg, SecurityTowerSvg } from "../svg/AlarmaIllustrations";

export const Scene5SirenDetection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ALARMA_ROPA_SCENES.scene5SirenDetection;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const isDetected = frame >= 95;
  const detectPop = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const sirenPop = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 235),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const radarAngle = (frame * 5) % 360;
  const sirenPulse = isDetected ? 0.5 + 0.5 * Math.sin(frame * 0.42) : 0;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={20}
      >
        {/* Tarjeta principal dividida: Antena receptora + Radar & Sirena */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 60,
            right: 60,
            height: 825,
            borderRadius: 46,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${isDetected ? FRIENDLY_COLORS.coral : FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "36px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 36,
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Columna receptora a la izquierda */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: 240,
              flexShrink: 0,
            }}
          >
            <SecurityTowerSvg
              width={165}
              alarmActive={isDetected}
              flashPulse={sirenPulse}
              roleLabel="RECEPTORA"
            />
          </div>

          {/* Panel derecho: Radar de detección + Sirena */}
          <div
            style={{
              flex: 1,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 0",
            }}
          >
            {/* Radar limpio capturando el eco coral */}
            <div
              style={{
                width: "100%",
                height: 360,
                borderRadius: 34,
                backgroundColor: FRIENDLY_COLORS.bgNight,
                border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <svg width={250} height={250} viewBox="0 0 250 250" fill="none">
                <circle cx={125} cy={125} r={104} stroke="#334155" strokeWidth={3} />
                <circle cx={125} cy={125} r={68} stroke="#334155" strokeWidth={3} />
                <circle cx={125} cy={125} r={32} stroke="#334155" strokeWidth={3} />
                <line x1={125} y1={18} x2={125} y2={232} stroke="#334155" strokeWidth={2.5} />
                <line x1={18} y1={125} x2={232} y2={125} stroke="#334155" strokeWidth={2.5} />

                {/* Barrido del radar */}
                <g transform={`rotate(${radarAngle}, 125, 125)`}>
                  <path
                    d="M 125 125 L 125 22 A 103 103 0 0 1 206 62 Z"
                    fill={isDetected ? "rgba(255, 107, 74, 0.35)" : "rgba(59, 130, 246, 0.32)"}
                  />
                  <line
                    x1={125}
                    y1={125}
                    x2={125}
                    y2={22}
                    stroke={isDetected ? FRIENDLY_COLORS.coral : FRIENDLY_COLORS.skyBlue}
                    strokeWidth={5}
                    strokeLinecap="round"
                  />
                </g>

                {/* Punto de eco detectado */}
                {isDetected ? (
                  <>
                    <circle
                      cx={164}
                      cy={88}
                      r={14 + sirenPulse * 14}
                      fill={FRIENDLY_COLORS.coral}
                      opacity={0.35}
                    />
                    <circle
                      cx={164}
                      cy={88}
                      r={10}
                      fill={FRIENDLY_COLORS.coral}
                      stroke="#FFFFFF"
                      strokeWidth={3}
                    />
                  </>
                ) : null}
              </svg>

              {/* Badge "Eco detectado en 0.01s ⚡" */}
              <div
                style={{
                  position: "absolute",
                  bottom: 18,
                  backgroundColor: FRIENDLY_COLORS.coral,
                  color: "#FFFFFF",
                  padding: "10px 24px",
                  borderRadius: 999,
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 24,
                  fontWeight: 900,
                  transform: `scale(${interpolate(detectPop, [0, 1], [0.45, 1])})`,
                  opacity: detectPop,
                }}
              >
                Eco detectado en 0.01s ⚡
              </div>
            </div>

            {/* Sirena activada */}
            <div
              style={{
                width: "100%",
                height: 310,
                borderRadius: 34,
                backgroundColor: "#FEF2F2",
                border: `5px solid ${FRIENDLY_COLORS.coral}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                transform: `scale(${interpolate(sirenPop, [0, 1], [0.55, 1])})`,
                opacity: sirenPop,
              }}
            >
              <AlarmSirenSvg size={175} pulse={sirenPulse} />
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 30,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.coral,
                }}
              >
                ¡ALARMA ACTIVADA! 🚨
              </span>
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
            text="En la caja usan un imán gigante para destrabar el alfiler"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Detecta el eco y"
        highlight="dispara la alarma"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
