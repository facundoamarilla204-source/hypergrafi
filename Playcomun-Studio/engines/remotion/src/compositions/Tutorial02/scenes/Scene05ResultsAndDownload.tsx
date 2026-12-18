import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  CursorAnimation,
  InfoCard,
  MetricCard,
  MOTION_EASE,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  StepIndicator,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { DEMO_FILE } from "../data";

/**
 * Escena 05 — El resultado en números y descarga (0:38 – 0:48 | frames 1140–1440)
 */
export const Scene05ResultsAndDownload: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animación numérica progresiva sincronizada con "pasó de 3.2 megas (f59) a solo 140 kilobytes (f109)"
  const beforeProgress = interpolate(frame, [12, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });
  const afterProgress = interpolate(frame, [55, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const animatedBeforeMb = (DEMO_FILE.originalSizeMb * beforeProgress).toFixed(1);
  const animatedAfterKb = Math.round(DEMO_FILE.optimizedSizeKb * afterProgress);

  // "Un 96% menos de peso" (global 38.88s -> local 171)
  const badgeSpring = spring({
    frame: Math.max(0, frame - 155),
    fps,
    config: MOTION_SPRING.snappy,
  });

  // Descarga sincronizada con "Después hacé clic en el botón de descargar y listo" (local 324..416)
  const downloadPressed = frame >= 350 && frame <= 362;
  const isDownloaded = frame >= 358;

  const checkSpring = spring({
    frame: Math.max(0, frame - 358),
    fps,
    config: MOTION_SPRING.snappy,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TUTORIAL_COLORS.white,
        paddingTop: REELS_SAFE_ZONES.top,
        paddingBottom: REELS_SAFE_ZONES.bottom,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 26,
      }}
    >
      <StepIndicator step="04" label="El resultado en números" />

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={4}
        title={
          <>
            De 3.2 MB a solo{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>140 KB</span>
          </>
        }
      />

      {/* Two Comparative MetricCards + Central -96% Badge */}
      <div
        style={{
          position: "relative",
          width: "100%",
          display: "flex",
          gap: 22,
          marginTop: 8,
        }}
      >
        <MetricCard
          title="Antes"
          subtitle="JPG original"
          score={96}
          delayFrames={6}
          gaugeSize={174}
          customValue={animatedBeforeMb}
          customUnit="MB"
          customColor={TUTORIAL_COLORS.scorePoor}
          customBg={TUTORIAL_COLORS.scorePoorBg}
          metrics={[
            { label: "Formato", value: DEMO_FILE.originalFormat },
            { label: "Peso", value: DEMO_FILE.originalSizeLabel },
            { label: "Carga 4G", value: DEMO_FILE.originalLoadTime },
          ]}
        />

        <MetricCard
          title="Después"
          subtitle="WebP · Calidad 75%"
          score={96}
          highlighted
          delayFrames={18}
          gaugeSize={174}
          customValue={`${animatedAfterKb}`}
          customUnit="KB"
          customColor={TUTORIAL_COLORS.scoreGood}
          customBg={TUTORIAL_COLORS.scoreGoodBg}
          metrics={[
            { label: "Formato", value: DEMO_FILE.optimizedFormat },
            { label: "Peso", value: DEMO_FILE.optimizedSizeLabel },
            { label: "Carga 4G", value: DEMO_FILE.optimizedLoadTime },
          ]}
        />
      </div>

      {/* Central Prominent Violet Reduction Badge */}
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          opacity: badgeSpring,
          transform: `scale(${interpolate(badgeSpring, [0, 1], [0.88, 1])})`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "16px 34px",
            borderRadius: 999,
            backgroundColor: TUTORIAL_COLORS.primary,
            color: TUTORIAL_COLORS.white,
            boxShadow: "0 18px 40px rgba(124, 58, 237, 0.28)",
          }}
        >
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            -96% DE PESO
          </span>
          <span
            style={{
              width: 2,
              height: 26,
              backgroundColor: "rgba(255, 255, 255, 0.3)",
            }}
          />
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 21,
              fontWeight: 600,
              color: "#EDE9FE",
            }}
          >
            Calidad intacta
          </span>
        </div>
      </div>

      {/* Interactive Download Card with CursorAnimation */}
      <div style={{ position: "relative", width: "100%" }}>
        <InfoCard
          variant="lavender"
          padding="22px 26px"
          delayFrames={230}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
            border: isDownloaded
              ? `2px solid ${TUTORIAL_COLORS.scoreGood}`
              : `1.5px solid ${TUTORIAL_COLORS.primaryLight}`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: isDownloaded ? "#067A40" : TUTORIAL_COLORS.primary,
              }}
            >
              {isDownloaded ? "Descarga completada" : "Último paso"}
            </span>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.mono,
                fontSize: 24,
                fontWeight: 700,
                color: TUTORIAL_COLORS.text,
              }}
            >
              {DEMO_FILE.optimizedName}
            </span>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 18,
                fontWeight: 500,
                color: TUTORIAL_COLORS.textMuted,
              }}
            >
              {DEMO_FILE.optimizedSizeLabel} · Listo para subir a tu web
            </span>
          </div>

          {/* Download Button with Check Confirmation */}
          <div
            style={{
              padding: "16px 26px",
              borderRadius: 18,
              backgroundColor: isDownloaded ? TUTORIAL_COLORS.scoreGood : TUTORIAL_COLORS.primary,
              color: TUTORIAL_COLORS.white,
              display: "flex",
              alignItems: "center",
              gap: 12,
              boxShadow: isDownloaded
                ? "0 14px 30px rgba(12, 206, 107, 0.28)"
                : "0 14px 30px rgba(124, 58, 237, 0.3)",
              transform: downloadPressed
                ? "scale(0.93)"
                : isDownloaded
                ? `scale(${interpolate(checkSpring, [0, 1], [0.92, 1])})`
                : "scale(1)",
            }}
          >
            {isDownloaded ? (
              <>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 22,
                    fontWeight: 800,
                  }}
                >
                  Descargado
                </span>
              </>
            ) : (
              <>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14"
                    stroke="#FFFFFF"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 22,
                    fontWeight: 800,
                  }}
                >
                  Descargar
                </span>
              </>
            )}
          </div>
        </InfoCard>

        <CursorAnimation
          size={42}
          waypoints={[
            { frame: 300, x: 520, y: 150 },
            { frame: 352, x: 760, y: 66, click: true },
            { frame: 410, x: 760, y: 66 },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};
