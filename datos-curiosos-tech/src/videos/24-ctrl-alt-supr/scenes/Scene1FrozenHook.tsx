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
  GlowingKeycapSvg,
  LabCrossSectionBackdrop,
} from "../svg/LabIllustrations";

/**
 * Escena 1 (Párrafo 1) — Gancho en escena: la compu tildada y las 3 teclas.
 * Escritorio moderno de noche en corte transversal: monitor congelado con cartel
 * coral ("No responde ⚠️") y debajo se iluminan en secuencia Ctrl + Alt + Supr en menta.
 */
export const Scene1FrozenHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CTRL_ALT_SCENES.scene1FrozenHook;

  const monitorEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Cartel coral "No responde ⚠️" aparece cuando dice "se tilda por completo"
  const freezePop = spring({
    frame: Math.max(0, frame - 62),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Secuencia de las 3 teclas: Ctrl (frame 276), Alt (frame 306), Supr (frame 334)
  const keysRackEnter = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const ctrlActive = frame >= 276;
  const altActive = frame >= 306;
  const suprActive = frame >= 334;

  const ctrlPress = spring({
    frame: Math.max(0, frame - 276),
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.5 },
  });
  const altPress = spring({
    frame: Math.max(0, frame - 306),
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.5 },
  });
  const suprPress = spring({
    frame: Math.max(0, frame - 334),
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.5 },
  });

  // Leve temblor cuando la pantalla está congelada (se calma al activar las 3 teclas)
  const isGlitching = frame >= 62 && frame < 334;
  const jitterX = isGlitching ? Math.sin(frame * 0.9) * 2.5 : 0;

  return (
    <CrossSectionStage
      subtitles={CTRL_ALT_SUBTITLES.scene1FrozenHook}
      durationInFrames={durationInFrames}
      stageBorderColor={
        suprActive
          ? "rgba(52, 211, 153, 0.45)"
          : "rgba(255, 107, 74, 0.35)"
      }
    >
      <LabCrossSectionBackdrop
        variant="modern"
        lampIntensity={0.85}
        ambientTint={suprActive ? CTRL_ALT_PALETTE.mint : CTRL_ALT_PALETTE.coral}
      />

      {/* Monitor moderno sobre el escritorio en corte transversal */}
      <div
        style={{
          position: "absolute",
          left: 166,
          top: 158,
          transform: `translate(${jitterX}px, ${interpolate(monitorEnter, [0, 1], [32, 0])}px)`,
          opacity: monitorEnter,
        }}
      >
        <svg width={660} height={515} viewBox="0 0 660 515" fill="none">
          {/* Soporte del monitor */}
          <rect x={286} y={405} width={88} height={82} rx={10} fill="#334155" stroke="#0F172A" strokeWidth={6} />
          <rect x={208} y={474} width={244} height={28} rx={12} fill="#475569" stroke="#0F172A" strokeWidth={6} />

          {/* Carcasa del monitor panorámico */}
          <rect
            x={26}
            y={20}
            width={608}
            height={396}
            rx={28}
            fill="#1E293B"
            stroke="#0F172A"
            strokeWidth={7}
          />
          {/* Pantalla interna */}
          <rect
            x={48}
            y={42}
            width={564}
            height={342}
            rx={16}
            fill="#0B1220"
            stroke={frame >= 62 ? CTRL_ALT_PALETTE.coral : "#334155"}
            strokeWidth={4}
            style={{
              filter:
                frame >= 62
                  ? `drop-shadow(0 0 24px ${CTRL_ALT_PALETTE.coral}66)`
                  : "none",
            }}
          />

          {/* Ventana de app congelada en el fondo */}
          <rect x={76} y={68} width={508} height={34} rx={8} fill="#1E293B" />
          <circle cx={98} cy={85} r={7} fill="#EF4444" />
          <circle cx={120} cy={85} r={7} fill="#FBBF24" />
          <circle cx={142} cy={85} r={7} fill="#34D399" />

          {/* Líneas de interfaz congeladas / atenuadas */}
          <rect x={76} y={120} width={220} height={18} rx={6} fill="#334155" opacity={0.65} />
          <rect x={76} y={152} width={340} height={14} rx={6} fill="#334155" opacity={0.45} />
          <rect x={76} y={180} width={290} height={14} rx={6} fill="#334155" opacity={0.45} />

          {/* Spinner congelado (no gira) */}
          <circle
            cx={515}
            cy={152}
            r={24}
            stroke="#475569"
            strokeWidth={7}
          />
          <path
            d="M 515 128 A 24 24 0 0 1 539 152"
            stroke={CTRL_ALT_PALETTE.coral}
            strokeWidth={7}
            strokeLinecap="round"
          />

          {/* Cursor trabado */}
          <polygon
            points="446,240 446,282 458,272 470,290 478,285 466,267 480,265"
            fill="#F8FAFC"
            stroke="#0F172A"
            strokeWidth={3}
          />
        </svg>

        {/* Cartel coral brillante: "No responde ⚠️" */}
        <div
          style={{
            position: "absolute",
            left: 112,
            top: 175,
            width: 436,
            transform: `scale(${interpolate(freezePop, [0, 1], [0.45, 1])})`,
            opacity: freezePop,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(38, 14, 18, 0.94)",
              border: `5px solid ${CTRL_ALT_PALETTE.coral}`,
              borderRadius: 26,
              padding: "24px 32px",
              textAlign: "center",
              boxShadow:
                "0 0 38px rgba(255, 107, 74, 0.55), 0 18px 34px rgba(0,0,0,0.5)",
            }}
          >
            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 44,
                fontWeight: 900,
                color: "#FFF1F2",
                letterSpacing: "-0.01em",
              }}
            >
              No responde ⚠️
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: BLUEPRINT_FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                color: CTRL_ALT_PALETTE.coral,
              }}
            >
              SISTEMA CONGELADO
            </div>
          </div>
        </div>
      </div>

      {/* Zona inferior del corte transversal: 3 teclas mágicas Ctrl + Alt + Supr */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 92,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          transform: `translateY(${interpolate(keysRackEnter, [0, 1], [54, 0])}px)`,
          opacity: keysRackEnter,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            backgroundColor: "rgba(15, 23, 42, 0.88)",
            border: `3px solid ${suprActive ? CTRL_ALT_PALETTE.mint : "rgba(148, 163, 184, 0.28)"}`,
            borderRadius: 34,
            padding: "24px 34px",
            boxShadow: suprActive
              ? "0 0 42px rgba(52, 211, 153, 0.35), 0 18px 40px rgba(0,0,0,0.5)"
              : "0 18px 40px rgba(0,0,0,0.45)",
          }}
        >
          <GlowingKeycapSvg
            label="Ctrl"
            width={168}
            active={ctrlActive}
            pressDepth={ctrlActive ? ctrlPress : 0}
          />
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 42,
              fontWeight: 900,
              color: altActive ? CTRL_ALT_PALETTE.mint : "#64748B",
            }}
          >
            +
          </span>
          <GlowingKeycapSvg
            label="Alt"
            width={154}
            active={altActive}
            pressDepth={altActive ? altPress : 0}
          />
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 42,
              fontWeight: 900,
              color: suprActive ? CTRL_ALT_PALETTE.cyan : "#64748B",
            }}
          >
            +
          </span>
          <GlowingKeycapSvg
            label="Supr"
            width={186}
            active={suprActive}
            pressDepth={suprActive ? suprPress : 0}
            accentColor={CTRL_ALT_PALETTE.cyan}
          />
        </div>
      </div>
    </CrossSectionStage>
  );
};
