import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import {
  CTRL_ALT_PALETTE,
  CrossSectionStage,
} from "../components/CrossSectionStage";
import { CTRL_ALT_SCENES, CTRL_ALT_SUBTITLES } from "../script";
import {
  DavidBradleySvg,
  IbmPcCrtSvg,
  LabCrossSectionBackdrop,
} from "../svg/LabIllustrations";

/**
 * Escena 4 (Párrafo 4) — El fastidio de esperar un minuto en cada fallo.
 * El código en la pantalla CRT se traba; un reloj analógico rápido gira mostrando
 * "~1 min de pruebas ⏳" en tono amarillo/coral mientras David Bradley se agarra la cabeza.
 */
export const Scene4OneMinuteWait: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CTRL_ALT_SCENES.scene4OneMinuteWait;

  const isCrashed = frame >= 60;

  const clockPop = spring({
    frame: Math.max(0, frame - 155),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const postBarProgress = interpolate(frame, [175, 410], [0.06, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Aguja del reloj girando muy rápido para transmitir espera exasperante
  const minuteAngle = frame >= 155 ? (frame - 155) * 8.5 : 0;
  const hourAngle = minuteAngle / 12;

  // Temblor leve de frustración
  const frustrationShake = isCrashed ? Math.sin(frame * 0.45) * 3 : 0;

  return (
    <CrossSectionStage
      subtitles={CTRL_ALT_SUBTITLES.scene4OneMinuteWait}
      durationInFrames={durationInFrames}
      stageBorderColor={
        isCrashed
          ? "rgba(255, 107, 74, 0.45)"
          : "rgba(251, 191, 36, 0.3)"
      }
    >
      <LabCrossSectionBackdrop
        variant="ibm1981"
        lampIntensity={0.95}
        ambientTint={isCrashed ? CTRL_ALT_PALETTE.coral : undefined}
      />

      {/* Reloj analógico rápido arriba al centro con etiqueta "~1 min de pruebas ⏳" */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          transform: `scale(${interpolate(clockPop, [0, 1], [0.45, 1])})`,
          opacity: clockPop,
          zIndex: 15,
        }}
      >
        <svg
          width={186}
          height={186}
          viewBox="0 0 186 186"
          fill="none"
          style={{
            filter: "drop-shadow(0 0 26px rgba(251, 191, 36, 0.5))",
          }}
        >
          <circle
            cx={93}
            cy={93}
            r={82}
            fill="#0F172A"
            stroke={CTRL_ALT_PALETTE.amber}
            strokeWidth={9}
          />
          {/* Arco coral de espera */}
          <circle
            cx={93}
            cy={93}
            r={68}
            stroke={CTRL_ALT_PALETTE.coral}
            strokeWidth={8}
            strokeDasharray="340 120"
            strokeOpacity={0.55}
            transform={`rotate(${minuteAngle * 0.4} 93 93)`}
          />
          {/* Marcas de horas */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1={93}
              y1={24}
              x2={93}
              y2={34}
              stroke="#FDE68A"
              strokeWidth={4}
              strokeLinecap="round"
              transform={`rotate(${deg} 93 93)`}
            />
          ))}
          {/* Aguja de hora */}
          <line
            x1={93}
            y1={93}
            x2={93}
            y2={56}
            stroke="#FFF9F0"
            strokeWidth={7}
            strokeLinecap="round"
            transform={`rotate(${hourAngle} 93 93)`}
          />
          {/* Aguja rápida de minutos */}
          <line
            x1={93}
            y1={93}
            x2={93}
            y2={36}
            stroke={CTRL_ALT_PALETTE.coral}
            strokeWidth={6}
            strokeLinecap="round"
            transform={`rotate(${minuteAngle} 93 93)`}
          />
          <circle cx={93} cy={93} r={8} fill={CTRL_ALT_PALETTE.amber} />
        </svg>

        <div
          style={{
            backgroundColor: "rgba(32, 16, 20, 0.94)",
            border: `4px solid ${CTRL_ALT_PALETTE.amber}`,
            borderRadius: 999,
            padding: "12px 34px",
            boxShadow:
              "0 0 30px rgba(255, 107, 74, 0.42), 0 12px 28px rgba(0,0,0,0.45)",
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 36,
              fontWeight: 900,
              color: CTRL_ALT_PALETTE.amberLight,
              whiteSpace: "nowrap",
            }}
          >
            ~1 min de pruebas ⏳
          </span>
        </div>
      </div>

      {/* David Bradley agarrándose la cabeza frustrado */}
      <div
        style={{
          position: "absolute",
          left: 108,
          top: 394,
          transform: `translateX(${frustrationShake}px)`,
          zIndex: 10,
        }}
      >
        <DavidBradleySvg
          mood={isCrashed ? "frustrated" : "coding"}
          scale={1.06}
        />
      </div>

      {/* IBM PC con pantalla trabada en error coral */}
      <div
        style={{
          position: "absolute",
          right: 112,
          top: 304,
          filter: isCrashed
            ? `drop-shadow(0 0 28px ${CTRL_ALT_PALETTE.coral}66)`
            : "none",
          zIndex: 11,
        }}
      >
        <IbmPcCrtSvg
          screenState={isCrashed ? "frozen" : "coding"}
          frame={frame}
          width={384}
        />
      </div>

      {/* Barra lenta de pruebas automáticas POST en el corte inferior */}
      <div
        style={{
          position: "absolute",
          bottom: 66,
          left: 96,
          right: 96,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `3px solid ${CTRL_ALT_PALETTE.coral}`,
          borderRadius: 24,
          padding: "18px 28px",
          opacity: clockPop,
          boxShadow: "0 14px 32px rgba(0,0,0,0.45)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 10,
            fontFamily: BLUEPRINT_FONTS.mono,
            fontSize: 22,
            fontWeight: 800,
          }}
        >
          <span style={{ color: CTRL_ALT_PALETTE.amberLight }}>
            POST RAM CHECK... {Math.round(postBarProgress * 64)} KB
          </span>
          <span style={{ color: CTRL_ALT_PALETTE.coral }}>
            {Math.round(postBarProgress * 58)}s
          </span>
        </div>
        <div
          style={{
            height: 16,
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${postBarProgress * 100}%`,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${CTRL_ALT_PALETTE.amber}, ${CTRL_ALT_PALETTE.coral})`,
              boxShadow: `0 0 18px ${CTRL_ALT_PALETTE.coral}`,
            }}
          />
        </div>
      </div>
    </CrossSectionStage>
  );
};
