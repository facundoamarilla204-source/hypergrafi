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
  CARD_SHADOW_DARK,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { ALARMA_ROPA_SCENES } from "../script";
import {
  FriendlyShopperSvg,
  RigidSecurityTagSvg,
  SecurityTowerSvg,
} from "../svg/AlarmaIllustrations";

export const Scene1DoorAlarmHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ALARMA_ROPA_SCENES.scene1DoorAlarmHook;

  // Tiempo 1 (0–180 frames = primeros 3s): personaje sale feliz con bolsa y ticket "Pagado"
  // Tiempo 2 (180–450 frames): cruza entre las antenas, suena la alarma y zoom al broche en la manga
  const alarmTriggerFrame = 180;
  const isAlarmOn = frame >= alarmTriggerFrame;

  const towersEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const shopperEnter = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const ticketPop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Desplazamiento horizontal del personaje caminando hacia el centro del pasillo
  const walkProgress = interpolate(frame, [20, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shopperX = interpolate(walkProgress, [0, 1], [-140, 0]);
  const walkPhase = frame < alarmTriggerFrame ? frame * 0.22 : 0;

  // Parpadeo coral y ondas de sonido en el segundo tiempo
  const alarmPop = spring({
    frame: Math.max(0, frame - alarmTriggerFrame),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const flashPulse = isAlarmOn
    ? 0.5 + 0.5 * Math.sin((frame - alarmTriggerFrame) * 0.42)
    : 0;

  // Zoom rápido al broche gris colgado en la manga (frame 235)
  const loupePop = spring({
    frame: Math.max(0, frame - 235),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 275),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Sacudida breve al dispararse la alarma
  const shakeX =
    frame >= alarmTriggerFrame && frame < alarmTriggerFrame + 24
      ? Math.sin((frame - alarmTriggerFrame) * 1.6) * 8
      : 0;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        {/* Escenario central: puerta de tienda con las 2 antenas */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 56,
            right: 56,
            height: 830,
            borderRadius: 48,
            backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
            border: `6px solid ${isAlarmOn ? FRIENDLY_COLORS.coral : FRIENDLY_COLORS.borderNight}`,
            boxShadow: CARD_SHADOW_DARK,
            overflow: "hidden",
            transform: `translateX(${shakeX}px)`,
          }}
        >
          {/* Halo coral de fondo cuando suena la alarma */}
          {isAlarmOn ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle at 50% 42%, rgba(255, 107, 74, 0.24), transparent 70%)",
                opacity: 0.55 + flashPulse * 0.45,
                pointerEvents: "none",
              }}
            />
          ) : null}

          {/* Piso limpio del local */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 155,
              backgroundColor: "#1E293B",
              borderTop: "5px solid #3E4F69",
            }}
          />

          {/* Cartel "SALIDA" arriba */}
          <div
            style={{
              position: "absolute",
              top: 32,
              left: "50%",
              transform: "translateX(-50%)",
              backgroundColor: isAlarmOn ? FRIENDLY_COLORS.coral : FRIENDLY_COLORS.mint,
              color: "#FFFFFF",
              padding: "10px 30px",
              borderRadius: 999,
              border: "4px solid #FFF9F0",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: "0.08em",
            }}
          >
            {isAlarmOn ? "ALERTA DE SALIDA 🚨" : "SALIDA DEL LOCAL"}
          </div>

          {/* Ondas sonoras "¡PI! ¡PI! ¡PI! 🔊" al activarse */}
          {isAlarmOn ? (
            <div
              style={{
                position: "absolute",
                top: 112,
                left: "50%",
                transform: `translateX(-50%) scale(${interpolate(alarmPop, [0, 1], [0.4, 1]) * (1 + flashPulse * 0.06)})`,
                opacity: alarmPop,
                backgroundColor: FRIENDLY_COLORS.coral,
                color: "#FFFFFF",
                padding: "14px 34px",
                borderRadius: 999,
                border: "5px solid #FFF9F0",
                boxShadow: CARD_SHADOW_DARK,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 36,
                fontWeight: 900,
                whiteSpace: "nowrap",
                zIndex: 18,
              }}
            >
              ¡PI! ¡PI! ¡PI! 🔊
            </div>
          ) : null}

          {/* Antena izquierda */}
          <div
            style={{
              position: "absolute",
              left: 72,
              bottom: 105,
              transform: `scale(${interpolate(towersEnter, [0, 1], [0.75, 1])})`,
              opacity: towersEnter,
              zIndex: 8,
            }}
          >
            <SecurityTowerSvg
              width={118}
              alarmActive={isAlarmOn}
              flashPulse={flashPulse}
              accentColor={FRIENDLY_COLORS.skyBlue}
            />
          </div>

          {/* Antena derecha */}
          <div
            style={{
              position: "absolute",
              right: 72,
              bottom: 105,
              transform: `scale(${interpolate(towersEnter, [0, 1], [0.75, 1])})`,
              opacity: towersEnter,
              zIndex: 8,
            }}
          >
            <SecurityTowerSvg
              width={118}
              alarmActive={isAlarmOn}
              flashPulse={flashPulse}
              accentColor={FRIENDLY_COLORS.skyBlue}
            />
          </div>

          {/* Personaje amigable caminando por el centro */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: 92,
              transform: `translateX(calc(-50% + ${shopperX}px)) scale(${interpolate(shopperEnter, [0, 1], [0.78, 1])})`,
              opacity: shopperEnter,
              zIndex: 12,
            }}
          >
            <FriendlyShopperSvg
              width={235}
              mood={isAlarmOn ? "surprised" : "happy"}
              walkPhase={walkPhase}
              showSleeveTag={true}
            />
          </div>

          {/* Badge flotante "Pagado ✅" en tiempo 1 */}
          <div
            style={{
              position: "absolute",
              left: 84,
              top: 196,
              backgroundColor: FRIENDLY_COLORS.mint,
              color: "#FFFFFF",
              padding: "12px 26px",
              borderRadius: 999,
              border: "4px solid #FFF9F0",
              boxShadow: CARD_SHADOW_DARK,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 900,
              transform: `scale(${interpolate(ticketPop, [0, 1], [0.45, 1])}) rotate(-4deg)`,
              opacity: ticketPop,
              zIndex: 14,
            }}
          >
            Pagado ✅
          </div>

          {/* Zoom lupa al broche gris colgado en la manga (Tiempo 2) */}
          {frame >= 232 ? (
            <div
              style={{
                position: "absolute",
                right: 46,
                top: 215,
                width: 300,
                backgroundColor: FRIENDLY_COLORS.bgCream,
                borderRadius: 34,
                border: `6px solid ${FRIENDLY_COLORS.coral}`,
                boxShadow: CARD_SHADOW_DARK,
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                transform: `scale(${interpolate(loupePop, [0, 1], [0.35, 1])}) rotate(3deg)`,
                opacity: loupePop,
                zIndex: 22,
              }}
            >
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 22,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.coral,
                }}
              >
                🔍 ¡Quedó el broche!
              </span>
              <RigidSecurityTagSvg width={215} xrayAmount={0} />
            </div>
          ) : null}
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
            text="¿Cómo sabe la antena que quedó una etiqueta puesta?"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Pagaste todo y"
        highlight="suena la alarma"
        suffix="en la puerta 🚨"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
