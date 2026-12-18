import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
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
 * Escena 04 — Sumamos el mensaje prearmado (0:26.30 – 0:35.97 | frames 789–1079 | duration 290)
 * Micro-cortes:
 * - f0   (26.3s): Zoom controlado sobre la barra de URL que se extiende
 * - f68  (28.6s): Aparece `?text=` en negrita violeta #7C3AED dentro de HighlightBox
 * - f150 (31.3s): Se escribe `Hola%20quiero%20info`
 * - f198 (32.9s): Micro-animación de espacio " " transformándose (morphing) en `%20`
 * - f168 (31.9s): Debajo, burbuja de vista previa limpia: "Hola quiero info"
 */
export const Scene04CustomMessage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Controlled smooth zoom on URL card
  const zoomScale = interpolate(frame, [0, 35, 290], [0.96, 1.02, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  // ?text= pops in on "agregás ?text=" (f68)
  const queryPop = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: MOTION_SPRING.snappy,
  });

  // Encoded message types in on "y el texto que quieras" (f148..f188)
  const msgChars = Math.floor(
    interpolate(frame, [148, 188], [0, WA_EXAMPLE.encodedMsg.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedMsg = WA_EXAMPLE.encodedMsg.slice(0, msgChars);

  // Space -> %20 morph animation on "reemplazando cada espacio por %20" (f198..f250)
  const morphEnter = spring({
    frame: Math.max(0, frame - 196),
    fps,
    config: MOTION_SPRING.snappy,
  });
  const morphProgress = interpolate(frame, [212, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  // Preview bubble pops in cleanly underneath (f164)
  const previewPop = spring({
    frame: Math.max(0, frame - 164),
    fps,
    config: MOTION_SPRING.smooth,
  });

  // Render typedMsg highlighting `%20` segments in violet
  const renderEncodedTokens = (text: string) => {
    const parts = text.split(/(%20)/g);
    return parts.map((part, idx) =>
      part === "%20" ? (
        <span
          key={idx}
          style={{
            display: "inline-block",
            padding: "2px 7px",
            margin: "0 2px",
            borderRadius: 8,
            backgroundColor: TUTORIAL_COLORS.primary,
            color: TUTORIAL_COLORS.white,
            fontWeight: 800,
          }}
        >
          %20
        </span>
      ) : (
        <span key={idx}>{part}</span>
      )
    );
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TUTORIAL_COLORS.white,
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
        primary="Sumale tu"
        accent="mensaje"
        primarySize={68}
        accentSize={76}
        delayFrames={4}
        accentDelayFrames={12}
      />

      {/* Center Stage: Zoomed URL Bar + Morph Pill + Live Preview Bubble */}
      <div
        style={{
          width: "100%",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
        }}
      >
        {/* Zoomed Extended URL Card */}
        <div
          style={{
            width: "100%",
            padding: "34px 28px",
            borderRadius: 28,
            backgroundColor: TUTORIAL_COLORS.lavender,
            border: `2.5px solid ${TUTORIAL_COLORS.primaryLight}`,
            boxShadow: "0 28px 68px rgba(124, 58, 237, 0.14)",
            transform: `scale(${zoomScale})`,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {/* Mini browser address dots */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: "#DDD6FE" }} />
            <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: "#DDD6FE" }} />
            <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: "#DDD6FE" }} />
            <span
              style={{
                marginLeft: 10,
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 17,
                fontWeight: 600,
                color: TUTORIAL_COLORS.textMuted,
              }}
            >
              Barra de direcciones
            </span>
          </div>

          {/* URL Parts */}
          <div
            style={{
              padding: "22px 24px",
              borderRadius: 20,
              backgroundColor: TUTORIAL_COLORS.white,
              border: `1.5px solid ${TUTORIAL_COLORS.border}`,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 6,
              lineHeight: 1.45,
            }}
          >
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.mono,
                fontSize: 32,
                fontWeight: 600,
                color: TUTORIAL_COLORS.textMuted,
              }}
            >
              wa.me/5491123456789
            </span>

            {frame >= 68 ? (
              <HighlightBox
                visible={frame >= 68 && frame < 196}
                delayFrames={68}
                label="Parámetro de mensaje"
                borderRadius={12}
                style={{
                  padding: "4px 12px",
                  opacity: queryPop,
                  transform: `scale(${interpolate(queryPop, [0, 1], [0.85, 1])})`,
                }}
              >
                <span
                  style={{
                    fontFamily: TUTORIAL_FONTS.mono,
                    fontSize: 34,
                    fontWeight: 800,
                    color: TUTORIAL_COLORS.primary,
                  }}
                >
                  {WA_EXAMPLE.queryParam}
                </span>
              </HighlightBox>
            ) : null}

            {msgChars > 0 ? (
              <span
                style={{
                  fontFamily: TUTORIAL_FONTS.mono,
                  fontSize: 33,
                  fontWeight: 700,
                  color: TUTORIAL_COLORS.text,
                }}
              >
                {renderEncodedTokens(typedMsg)}
              </span>
            ) : null}
          </div>
        </div>

        {/* Space " " morphing into %20 micro-animation */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            opacity: morphEnter,
            transform: `translateY(${interpolate(morphEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: "18px 34px",
              borderRadius: 22,
              backgroundColor: TUTORIAL_COLORS.white,
              border: `2px solid ${TUTORIAL_COLORS.border}`,
              boxShadow: "0 16px 38px rgba(17, 17, 17, 0.06)",
              display: "inline-flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            {/* Space Keycap */}
            <div
              style={{
                padding: "10px 26px",
                borderRadius: 14,
                backgroundColor: TUTORIAL_COLORS.lavender,
                border: `2px dashed ${TUTORIAL_COLORS.primaryLight}`,
                fontFamily: TUTORIAL_FONTS.mono,
                fontSize: 26,
                fontWeight: 700,
                color: TUTORIAL_COLORS.text,
                transform: `scale(${interpolate(morphProgress, [0, 0.5, 1], [1, 0.92, 0.96])})`,
              }}
            >
              “ ” <span style={{ fontFamily: TUTORIAL_FONTS.body, fontSize: 18, color: TUTORIAL_COLORS.textMuted }}>espacio</span>
            </div>

            {/* Animated morph arrow */}
            <svg width="46" height="28" viewBox="0 0 46 28" fill="none">
              <path
                d="M4 14 H 38 M 30 6 L 40 14 L 30 22"
                stroke={TUTORIAL_COLORS.primary}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - Math.max(0.2, morphProgress)}
              />
            </svg>

            {/* %20 Violet Pill */}
            <div
              style={{
                padding: "10px 26px",
                borderRadius: 14,
                backgroundColor: TUTORIAL_COLORS.primary,
                color: TUTORIAL_COLORS.white,
                fontFamily: TUTORIAL_FONTS.mono,
                fontSize: 32,
                fontWeight: 800,
                boxShadow: "0 12px 28px rgba(124, 58, 237, 0.32)",
                transform: `scale(${interpolate(morphProgress, [0, 0.7, 1], [0.82, 1.1, 1])})`,
              }}
            >
              %20
            </div>
          </div>
        </div>

        {/* Dashed connector to clean preview bubble */}
        <DashedConnector
          idSuffix="s4-url-to-preview"
          width={180}
          height={54}
          d="M 90 4 C 90 26, 62 28, 90 50"
          color={TUTORIAL_COLORS.primaryLight}
          strokeWidth={3.2}
          delayFrames={154}
          durationFrames={14}
          endDot={{ x: 90, y: 50 }}
        />

        {/* Clean WhatsApp Preview Bubble */}
        <div
          style={{
            width: "100%",
            maxWidth: 680,
            padding: "24px 32px",
            borderRadius: 26,
            backgroundColor: TUTORIAL_COLORS.lavender,
            border: `2px solid ${TUTORIAL_COLORS.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            opacity: previewPop,
            transform: `translateY(${interpolate(previewPop, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 18,
                fontWeight: 600,
                color: TUTORIAL_COLORS.primary,
              }}
            >
              Así lo ve tu cliente
            </span>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 36,
                fontWeight: 700,
                color: TUTORIAL_COLORS.text,
                letterSpacing: "-0.015em",
              }}
            >
              “{WA_EXAMPLE.decodedMsg}”
            </span>
          </div>

          {/* Linear Send Icon */}
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 999,
              backgroundColor: TUTORIAL_COLORS.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              boxShadow: "0 12px 26px rgba(124, 58, 237, 0.28)",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 3L10 14M21 3L14.5 21L10 14L3 9.5L21 3Z"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <div style={{ height: 12 }} />
    </AbsoluteFill>
  );
};
