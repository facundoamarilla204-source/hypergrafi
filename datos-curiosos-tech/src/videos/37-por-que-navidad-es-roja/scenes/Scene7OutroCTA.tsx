import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrandOutroCTA } from "../../../components";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CARTOON_PALETTE } from "../components/CartoonStage";
import {
  NAVIDAD_ROJA_CONFIG,
  NAVIDAD_ROJA_OUTRO_SUBTITLES,
  NAVIDAD_ROJA_SCENES,
} from "../script";

const CTA_START_LOCAL = 177; // "Seguime" empieza en 3221f global (scene7 from 3044 => local 177f)

const SnowSparklesOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const flakes = Array.from({ length: 24 }, (_, i) => {
    const x = ((i * 173 + 67) % 1020) + 30;
    const speed = 2.4 + (i % 5) * 0.7;
    const y = ((frame * speed + i * 97) % 1960) - 20;
    const r = 4 + (i % 4) * 2.5;
    const opacity = 0.45 + (i % 3) * 0.18;
    const fill = i % 3 === 0 ? CARTOON_PALETTE.gold : "#FFFFFF";
    return { x, y, r, opacity, fill };
  });

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 30 }}
    >
      {flakes.map((f, idx) => (
        <circle
          key={idx}
          cx={f.x}
          cy={f.y}
          r={f.r}
          fill={f.fill}
          opacity={f.opacity}
        />
      ))}
    </svg>
  );
};

export const Scene7OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = NAVIDAD_ROJA_SCENES.scene7OutroCTA.durationInFrames;

  const chunk = NAVIDAD_ROJA_OUTRO_SUBTITLES[0];
  const chunkPop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 250, mass: 0.6 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: CARTOON_PALETTE.bgNight }}>
      {/* Pregunta de cierre sobre el fondo cartoon navideño */}
      {frame < CTA_START_LOCAL ? (
        <AbsoluteFill>
          <OffthreadVideo
            src={staticFile(NAVIDAD_ROJA_CONFIG.cartoonVideoSrc)}
            startFrom={Math.round(32.5 * fps)}
            endAt={Math.round(35.6 * fps)}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.85)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(10,16,32,0.82) 0%, rgba(10,16,32,0.28) 34%, rgba(10,16,32,0.5) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 190,
              left: 60,
              right: 60,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "12px 16px",
              transform: `scale(${interpolate(chunkPop, [0, 1], [0.9, 1])})`,
              opacity: chunkPop,
              zIndex: 25,
            }}
          >
            {chunk.words.map((word, idx) => {
              const isActive = frame >= word.s && frame <= word.e;
              return (
                <span
                  key={`${word.w}-${idx}`}
                  style={{
                    fontFamily: BLUEPRINT_FONTS.sans,
                    fontSize: 58,
                    fontWeight: 900,
                    lineHeight: 1.15,
                    color: isActive
                      ? CARTOON_PALETTE.gold
                      : word.highlight
                        ? "#FFE58F"
                        : CARTOON_PALETTE.cream,
                    WebkitTextStroke: `3px ${CARTOON_PALETTE.ink}`,
                    paintOrder: "stroke fill",
                    textShadow: `0 6px 0 ${CARTOON_PALETTE.ink}, 0 12px 24px rgba(0,0,0,0.65)`,
                    transform: isActive ? "scale(1.09)" : "scale(1)",
                    display: "inline-block",
                  }}
                >
                  {word.w}
                </span>
              );
            })}
          </div>
          <SnowSparklesOverlay frame={frame} />
        </AbsoluteFill>
      ) : null}

      {/* Cierre CTA reutilizando BrandOutroCTA con nieve navideña */}
      <Sequence
        from={CTA_START_LOCAL}
        durationInFrames={duration - CTA_START_LOCAL}
        name="BrandOutroCTA"
      >
        <AbsoluteFill>
          <BrandOutroCTA
            label="Seguime para más datos"
            durationInFrames={duration - CTA_START_LOCAL}
          />
          <SnowSparklesOverlay frame={frame} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
