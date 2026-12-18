import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrowserFrame,
  DashedConnector,
  HighlightBox,
  KineticWord,
  MOTION_EASE,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
} from "../../../shared";
import { WA_EXAMPLE } from "../data";

/**
 * Escena 03 — Armamos el link base (0:12.50 – 0:26.30 | frames 375–789 | duration 414)
 * Micro-cortes sincronizados al audio:
 * - f0   (12.5s): BrowserFrame minimalista entra centrado
 * - f88  (15.4s): Escritura progresiva de `wa.me/` dentro de HighlightBox violeta
 * - f165 (18.0s): Se conecta `549` + `1123456789` ("código de país y tu número de celular")
 * - f248 (20.8s): Micro-tachado violeta de `11-2345-6789` -> `1123456789` ("sin espacios ni guiones")
 * - f302 (22.6s): HighlightBox en `549` + tag flotante "Argentina" conectado con curva punteada
 */
export const Scene03BaseLink: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Progressive typing for wa.me/ (f88..f114)
  const baseChars = Math.floor(
    interpolate(frame, [88, 114], [0, WA_EXAMPLE.base.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedBase = WA_EXAMPLE.base.slice(0, baseChars);

  // Progressive typing for 549 (f165..f182)
  const codeChars = Math.floor(
    interpolate(frame, [165, 182], [0, WA_EXAMPLE.countryCode.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedCode = WA_EXAMPLE.countryCode.slice(0, codeChars);

  // Progressive typing for 1123456789 (f192..f228)
  const phoneChars = Math.floor(
    interpolate(frame, [192, 228], [0, WA_EXAMPLE.phoneClean.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedPhone = WA_EXAMPLE.phoneClean.slice(0, phoneChars);

  const fullTypedUrl = `${typedBase}${typedCode}${typedPhone}`;

  // Active highlight stages
  const highlightBase = frame >= 88 && frame < 162;
  const highlightPhone = frame >= 165 && frame < 298;
  const highlightArgentina = frame >= 298;

  // Format rule card: ~~11-2345-6789~~ -> 1123456789 (appears at f244)
  const ruleCardPop = spring({
    frame: Math.max(0, frame - 244),
    fps,
    config: MOTION_SPRING.snappy,
  });

  const slashWrongProgress = interpolate(frame, [260, 276], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const cleanPhonePop = spring({
    frame: Math.max(0, frame - 274),
    fps,
    config: MOTION_SPRING.snappy,
  });

  // Argentina tag pops at f302 ("Por ejemplo, para Argentina empieza con 549")
  const argTagPop = spring({
    frame: Math.max(0, frame - 302),
    fps,
    config: MOTION_SPRING.snappy,
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${TUTORIAL_COLORS.white} 0%, ${TUTORIAL_COLORS.lavender} 100%)`,
        paddingTop: REELS_SAFE_ZONES.top + 20,
        paddingBottom: REELS_SAFE_ZONES.bottom + 20,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      {/* Kinetic Header */}
      <KineticWord
        primary="Armá tu"
        accent="link base"
        primarySize={68}
        accentSize={74}
        delayFrames={4}
        accentDelayFrames={12}
      />

      {/* Main Browser Stage */}
      <div
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 22,
        }}
      >
        <BrowserFrame
          url={fullTypedUrl || "Escribí tu dirección..."}
          variant="desktop"
          width="100%"
          height={430}
          delayFrames={6}
          style={{
            boxShadow: "0 28px 72px rgba(124, 58, 237, 0.14)",
            border: `2px solid ${TUTORIAL_COLORS.border}`,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              padding: "36px 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
              backgroundColor: TUTORIAL_COLORS.white,
            }}
          >
            {/* Large Visual URL Builder Bar */}
            <div
              style={{
                width: "100%",
                padding: "24px 26px",
                borderRadius: 24,
                backgroundColor: TUTORIAL_COLORS.lavender,
                border: `2px solid ${TUTORIAL_COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: 10,
                minHeight: 112,
              }}
            >
              {/* Block 1: wa.me/ */}
              <HighlightBox
                visible={highlightBase}
                delayFrames={88}
                label="Dominio oficial"
                borderRadius={14}
                style={{ padding: "8px 16px" }}
              >
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.mono,
                    fontSize: 44,
                    fontWeight: 800,
                    color: TUTORIAL_COLORS.primary,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {typedBase || (
                    <span style={{ color: TUTORIAL_COLORS.primaryLight, opacity: 0.55 }}>wa.me/</span>
                  )}
                </span>
              </HighlightBox>

              {/* Block 2: 549 */}
              {codeChars > 0 ? (
                <HighlightBox
                  visible={highlightArgentina}
                  delayFrames={298}
                  label="Argentina"
                  borderRadius={14}
                  style={{ padding: "8px 14px" }}
                >
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.mono,
                      fontSize: 44,
                      fontWeight: 800,
                      color: highlightArgentina ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.text,
                    }}
                  >
                    {typedCode}
                  </span>
                </HighlightBox>
              ) : null}

              {/* Block 3: 1123456789 */}
              {phoneChars > 0 ? (
                <HighlightBox
                  visible={highlightPhone}
                  delayFrames={165}
                  label="Tu celular"
                  labelPosition="bottom"
                  borderRadius={14}
                  style={{ padding: "8px 14px" }}
                >
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.mono,
                      fontSize: 44,
                      fontWeight: 700,
                      color: TUTORIAL_COLORS.text,
                    }}
                  >
                    {typedPhone}
                  </span>
                </HighlightBox>
              ) : null}

              {/* Blinking cursor */}
              {frame < 240 ? (
                <span
                  style={{
                    width: 4,
                    height: 46,
                    borderRadius: 4,
                    backgroundColor: TUTORIAL_COLORS.primary,
                    opacity: Math.floor(frame / 10) % 2 === 0 ? 1 : 0,
                  }}
                />
              ) : null}
            </div>

            {/* Structure Legend Pills */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
              {[
                { label: "wa.me/", desc: "Link base", active: frame >= 88 },
                { label: "549", desc: "Código país", active: frame >= 165 },
                { label: "1123456789", desc: "Tu número", active: frame >= 192 },
              ].map((item, i) => (
                <div
                  key={item.label}
                  style={{
                    padding: "10px 18px",
                    borderRadius: 14,
                    backgroundColor: item.active ? TUTORIAL_COLORS.lavender : "#F9FAFB",
                    border: `1.5px solid ${
                      item.active ? TUTORIAL_COLORS.primaryLight : TUTORIAL_COLORS.border
                    }`,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    opacity: item.active ? 1 : 0.45,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.mono,
                      fontSize: 19,
                      fontWeight: 700,
                      color: i === 0 || (i === 1 && highlightArgentina) ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.text,
                    }}
                  >
                    {item.label}
                  </span>
                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.body,
                      fontSize: 17,
                      fontWeight: 500,
                      color: TUTORIAL_COLORS.textMuted,
                    }}
                  >
                    · {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </BrowserFrame>

        {/* Micro-strikethrough formatting rule OR Argentina callout */}
        <div
          style={{
            width: "100%",
            minHeight: 165,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {frame >= 244 && frame < 302 ? (
            <div
              style={{
                width: "100%",
                padding: "24px 30px",
                borderRadius: 24,
                backgroundColor: TUTORIAL_COLORS.white,
                border: `2px solid ${TUTORIAL_COLORS.border}`,
                boxShadow: "0 18px 42px rgba(17, 17, 17, 0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 24,
                opacity: ruleCardPop,
                transform: `translateY(${interpolate(ruleCardPop, [0, 1], [22, 0])}px)`,
              }}
            >
              {/* Wrong formatted number with diagonal violet slash */}
              <div style={{ position: "relative", padding: "10px 18px" }}>
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.mono,
                    fontSize: 34,
                    fontWeight: 700,
                    color: TUTORIAL_COLORS.textMuted,
                  }}
                >
                  {WA_EXAMPLE.phoneRaw}
                </span>
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 260 60"
                  preserveAspectRatio="none"
                  style={{ position: "absolute", inset: 0, overflow: "visible" }}
                >
                  <path
                    d="M 8 52 L 252 8"
                    stroke={TUTORIAL_COLORS.primary}
                    strokeWidth="6"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - slashWrongProgress}
                  />
                </svg>
              </div>

              {/* Arrow */}
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12H19M19 12L13 6M19 12L13 18"
                  stroke={TUTORIAL_COLORS.primary}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Clean number */}
              <div
                style={{
                  padding: "12px 22px",
                  borderRadius: 16,
                  backgroundColor: TUTORIAL_COLORS.lavender,
                  border: `2px solid ${TUTORIAL_COLORS.primary}`,
                  fontFamily: TUTORIAL_FONTS.mono,
                  fontSize: 34,
                  fontWeight: 800,
                  color: TUTORIAL_COLORS.primary,
                  opacity: cleanPhonePop,
                  transform: `scale(${interpolate(cleanPhonePop, [0, 1], [0.85, 1])})`,
                }}
              >
                {WA_EXAMPLE.phoneClean}
              </div>
            </div>
          ) : null}

          {frame >= 302 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <DashedConnector
                idSuffix="s3-arg-tag"
                width={200}
                height={56}
                d="M 100 4 C 100 28, 130 30, 100 52"
                color={TUTORIAL_COLORS.primary}
                strokeWidth={3.5}
                delayFrames={302}
                durationFrames={14}
                endDot={{ x: 100, y: 52 }}
              />
              <div
                style={{
                  marginTop: 6,
                  padding: "18px 34px",
                  borderRadius: 22,
                  backgroundColor: TUTORIAL_COLORS.white,
                  border: `2px solid ${TUTORIAL_COLORS.primary}`,
                  boxShadow: "0 18px 44px rgba(124, 58, 237, 0.16)",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: argTagPop,
                  transform: `scale(${interpolate(argTagPop, [0, 1], [0.86, 1])})`,
                }}
              >
                <span
                  style={{
                    padding: "6px 14px",
                    borderRadius: 10,
                    backgroundColor: TUTORIAL_COLORS.primary,
                    color: TUTORIAL_COLORS.white,
                    fontFamily: TUTORIAL_FONTS.mono,
                    fontSize: 28,
                    fontWeight: 800,
                  }}
                >
                  549
                </span>
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 28,
                    fontWeight: 700,
                    color: TUTORIAL_COLORS.text,
                  }}
                >
                  Argentina · sin espacios ni guiones
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div style={{ height: 12 }} />
    </AbsoluteFill>
  );
};
