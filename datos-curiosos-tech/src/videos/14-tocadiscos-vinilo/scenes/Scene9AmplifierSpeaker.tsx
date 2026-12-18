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
import { TOCADISCOS_VINILO_SCENES } from "../script";
import { FriendlySpeakerSvg } from "../svg/TocadiscosIllustrations";

export const Scene9AmplifierSpeaker: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TOCADISCOS_VINILO_SCENES.scene9AmplifierSpeaker;

  const step1Pop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const step2Pop = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const step3Pop = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const wavePhase = frame * 0.2;
  const speakerPulse =
    frame >= 115 ? 0.5 + 0.5 * Math.sin((frame - 115) * 0.38) : 0;

  // Onda chiquita entrando al amplificador
  const tinyWavePath = Array.from({ length: 24 }, (_, i) => {
    const t = i / 23;
    const x = 20 + t * 240;
    const y = 42 + Math.sin(t * Math.PI * 6 - wavePhase) * 10;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  // Onda gigante verde menta saliendo del amplificador
  const bigWavePath = Array.from({ length: 28 }, (_, i) => {
    const t = i / 27;
    const x = 16 + t * 288;
    const y = 64 + Math.sin(t * Math.PI * 5 - wavePhase) * 44;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Flujo limpio de 3 pasos verticales */}
        <div
          style={{
            position: "absolute",
            top: 458,
            left: 58,
            right: 58,
            height: 845,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* PASO 1: Señal eléctrica chiquita desde la cápsula */}
          <div
            style={{
              width: "100%",
              height: 175,
              borderRadius: 36,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              border: `6px solid ${FRIENDLY_COLORS.skyBlue}`,
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "18px 34px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${interpolate(step1Pop, [0, 1], [0.85, 1])})`,
              opacity: step1Pop,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 22,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.skyBlue,
                }}
              >
                PASO 1 • DESDE LA CÁPSULA
              </span>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 32,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.textNavy,
                }}
              >
                Señal eléctrica mínima
              </span>
            </div>

            <svg width={280} height={84} viewBox="0 0 280 84" fill="none">
              <line
                x1="12"
                y1="42"
                x2="268"
                y2="42"
                stroke="#DBEAFE"
                strokeWidth="4"
                strokeDasharray="8 8"
              />
              <path
                d={tinyWavePath}
                stroke={FRIENDLY_COLORS.skyBlue}
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Flecha 1 -> 2 */}
          <div
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 38,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
              lineHeight: 0.7,
              opacity: step2Pop,
            }}
          >
            ↓
          </div>

          {/* PASO 2: Caja redondeada "Amplificador 🔊" */}
          <div
            style={{
              width: "100%",
              height: 225,
              borderRadius: 38,
              backgroundColor: "#ECFDF5",
              border: `6px solid ${FRIENDLY_COLORS.mint}`,
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "20px 34px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
              transform: `scale(${interpolate(step2Pop, [0, 1], [0.78, 1])})`,
              opacity: step2Pop,
            }}
          >
            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.textNavy,
                color: "#FFFFFF",
                borderRadius: 28,
                padding: "22px 30px",
                border: `5px solid ${FRIENDLY_COLORS.mint}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
                minWidth: 330,
              }}
            >
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 32,
                  fontWeight: 900,
                }}
              >
                Amplificador 🔊
              </span>
              <div style={{ display: "flex", gap: 14 }}>
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    backgroundColor: FRIENDLY_COLORS.mint,
                  }}
                />
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    backgroundColor: FRIENDLY_COLORS.yellow,
                  }}
                />
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    backgroundColor: FRIENDLY_COLORS.coral,
                  }}
                />
              </div>
            </div>

            {/* Onda gigante verde menta saliendo */}
            <svg width={320} height={128} viewBox="0 0 320 128" fill="none">
              <path
                d={bigWavePath}
                stroke={FRIENDLY_COLORS.mint}
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Flecha 2 -> 3 */}
          <div
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 38,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
              lineHeight: 0.7,
              opacity: step3Pop,
            }}
          >
            ↓
          </div>

          {/* PASO 3: Cono de parlante lanzando ondas sonoras al aire */}
          <div
            style={{
              width: "100%",
              height: 315,
              borderRadius: 42,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "24px 36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 28,
              transform: `scale(${interpolate(step3Pop, [0, 1], [0.78, 1])})`,
              opacity: step3Pop,
            }}
          >
            <FriendlySpeakerSvg width={295} pulse={speakerPulse} />

            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  backgroundColor: FRIENDLY_COLORS.mint,
                  color: "#FFFFFF",
                  padding: "8px 22px",
                  borderRadius: 999,
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 24,
                  fontWeight: 900,
                }}
              >
                PASO 3 • PARLANTE 🎶
              </span>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 34,
                  fontWeight: 900,
                  lineHeight: 1.2,
                  color: FRIENDLY_COLORS.textNavy,
                }}
              >
                El cono empuja el aire y la música llena la sala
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
            text="Es un viaje 100% analógico: de relieve físico a música"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="El"
        highlight="amplificador"
        suffix="agranda la señal y suena"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
