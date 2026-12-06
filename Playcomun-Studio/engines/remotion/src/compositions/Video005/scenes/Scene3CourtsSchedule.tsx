import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";
import { DesktopWindow, SceneHeader, StatusBadge } from "../shared/UiChrome";

const HOURS = ["18:00", "19:00", "20:00", "21:00"];

/**
 * Escena 3 — Gestión de canchas y horarios (28.33s – 39.33s, 330 frames)
 * Muestra grilla de canchas y franjas horarias (disponible, confirmada, ocupada),
 * la combinación visual de Cancha 1 + Cancha 2 → Cancha 1+2 (F8 Combinada),
 * y los servicios adicionales configurables (Parrillas y Quinchos).
 */
export const Scene3CourtsSchedule: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Combination animation activates around frame 90 (~33.7s, right when narrator says "combinar canchas")
  const combineProg = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  // Add-on badges highlight around frame 170 (~36.4s, "ofrecer servicios adicionales, como parrillas o quinchos")
  const addonsProg = spring({
    frame: Math.max(0, frame - 170),
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  return (
    <SceneFade background={COLORS.surface}>
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: "195px 132px 525px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <SceneHeader
          badge="CANCHAS Y HORARIOS"
          title={
            <>
              Configurá espacios y{" "}
              <span style={{ color: COLORS.primary }}>combiná canchas</span>
            </>
          }
        />

        <DesktopWindow activeNavIndex={1} rightBadge="Jueves · Grilla">
          {/* Legend bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 8 }}>
              <StatusBadge label="Disponible" tone="green" />
              <StatusBadge label="Confirmada" tone="purple" />
              <StatusBadge label="Ocupada" tone="neutral" />
            </div>
            <span style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: COLORS.primary }}>
              4 espacios activos
            </span>
          </div>

          {/* Schedule Grid */}
          <div
            style={{
              borderRadius: 18,
              border: `1.5px solid ${COLORS.border}`,
              overflow: "hidden",
              backgroundColor: "#FFFFFF",
            }}
          >
            {/* Header Row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "145px repeat(4, 1fr)",
                backgroundColor: "#FAFAFE",
                borderBottom: `1.5px solid ${COLORS.border}`,
                padding: "10px 12px",
                fontFamily: FONT_DISPLAY,
                fontSize: 16,
                fontWeight: 800,
                color: COLORS.text,
              }}
            >
              <span>Cancha</span>
              {HOURS.map((h) => (
                <span key={h} style={{ textAlign: "center" }}>
                  {h}
                </span>
              ))}
            </div>

            {/* Cancha 1 & Cancha 2 (visually link at 20:00!) */}
            <div style={{ position: "relative" }}>
              {/* Row Cancha 1 */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "145px repeat(4, 1fr)",
                  padding: "11px 12px",
                  borderBottom: "1.5px solid #F3F4F6",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800 }}>Cancha 1</div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: "#4B5563" }}>Fútbol 5</div>
                </div>
                <SlotCell label="Libre" tone="green" />
                <SlotCell label="Tomás B." tone="purple" />
                <SlotCell label={frame > 90 ? "" : "Libre"} tone={frame > 90 ? "ghost" : "green"} />
                <SlotCell label="Ocupada" tone="neutral" />
              </div>

              {/* Row Cancha 2 */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "145px repeat(4, 1fr)",
                  padding: "11px 12px",
                  borderBottom: "1.5px solid #F3F4F6",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800 }}>Cancha 2</div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: "#4B5563" }}>Fútbol 5</div>
                </div>
                <SlotCell label="Sofía H." tone="purple" />
                <SlotCell label="Libre" tone="green" />
                <SlotCell label={frame > 90 ? "" : "Libre"} tone={frame > 90 ? "ghost" : "green"} />
                <SlotCell label="Libre" tone="green" />
              </div>

              {/* Combined Pitch Overlay spanning Cancha 1 + Cancha 2 at 20:00 */}
              {frame >= 86 && (
                <div
                  style={{
                    position: "absolute",
                    left: "calc(145px + 50% - 72px + 4px)",
                    width: "calc(25% - 36px)",
                    top: 8,
                    bottom: 8,
                    borderRadius: 14,
                    backgroundColor: COLORS.primary,
                    border: "2.5px solid #5B21B6",
                    boxShadow: "0 14px 32px rgba(124, 58, 237, 0.34)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "6px 6px",
                    opacity: combineProg,
                    transform: `scale(${interpolate(combineProg, [0, 1], [0.82, 1])})`,
                  }}
                >
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 14, fontWeight: 800, color: "#FFFFFF" }}>
                    C1 + C2
                  </span>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 13, fontWeight: 600, color: "#EDE9FE" }}>
                    Combinada F8
                  </span>
                </div>
              )}
            </div>

            {/* Row Cancha 3 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "145px repeat(4, 1fr)",
                padding: "11px 12px",
                borderBottom: "1.5px solid #F3F4F6",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800 }}>Cancha 3</div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: "#4B5563" }}>Fútbol 7</div>
              </div>
              <SlotCell label="Ocupada" tone="neutral" />
              <SlotCell label="Libre" tone="green" highlight />
              <SlotCell label="Libre" tone="green" />
              <SlotCell label="Matías R." tone="purple" />
            </div>

            {/* Row Cancha 4 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "145px repeat(4, 1fr)",
                padding: "11px 12px",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800 }}>Cancha 4</div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: "#4B5563" }}>Fútbol 7</div>
              </div>
              <SlotCell label="Libre" tone="green" />
              <SlotCell label="Ocupada" tone="neutral" />
              <SlotCell label="Valentín C." tone="purple" />
              <SlotCell label="Libre" tone="green" />
            </div>
          </div>

          {/* Combined court explanation banner */}
          <div
            style={{
              padding: "12px 16px",
              borderRadius: 16,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: combineProg,
              transform: `translateY(${interpolate(combineProg, [0, 1], [12, 0])}px)`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 800, color: COLORS.primary }}>
                Combinación vinculada · Cancha 1 + Cancha 2
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 500, color: "#4B5563" }}>
                Bloquea ambos espacios F5 para ofrecer una reserva conjunta F8
              </div>
            </div>
            <StatusBadge label="Activa" tone="purple" />
          </div>

          {/* Configurable Add-ons bar (Parrillas & Quinchos) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              opacity: addonsProg,
              transform: `translateY(${interpolate(addonsProg, [0, 1], [14, 0])}px)`,
            }}
          >
            <div
              style={{
                padding: "12px 16px",
                borderRadius: 16,
                backgroundColor: "#FFFFFF",
                border: `2px solid ${COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 800, color: COLORS.text }}>
                  Parrillas
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: COLORS.primary }}>
                  +$10.000 · Opcional
                </div>
              </div>
              <StatusBadge label="Habilitado" tone="green" />
            </div>

            <div
              style={{
                padding: "12px 16px",
                borderRadius: 16,
                backgroundColor: "#FFFFFF",
                border: `2px solid ${COLORS.primary}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 800, color: COLORS.text }}>
                  Quincho completo
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: COLORS.primary }}>
                  +$18.000 · Opcional
                </div>
              </div>
              <StatusBadge label="Habilitado" tone="purple" />
            </div>
          </div>
        </DesktopWindow>
      </div>
    </SceneFade>
  );
};

const SlotCell: React.FC<{
  label: string;
  tone: "green" | "purple" | "neutral" | "ghost";
  highlight?: boolean;
}> = ({ label, tone, highlight }) => {
  if (tone === "ghost") {
    return <div style={{ height: 42 }} />;
  }
  const styles = {
    green: { bg: "#ECFDF5", border: highlight ? "#10B981" : "#A7F3D0", text: "#047857" },
    purple: { bg: "#F5F3FF", border: "#C4B5FD", text: "#6D28D9" },
    neutral: { bg: "#F3F4F6", border: "#E5E7EB", text: "#4B5563" },
  }[tone];

  return (
    <div
      style={{
        height: 42,
        borderRadius: 10,
        backgroundColor: styles.bg,
        border: `1.5px solid ${styles.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT_BODY,
        fontSize: 14,
        fontWeight: 600,
        color: styles.text,
      }}
    >
      {label}
    </div>
  );
};
