import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";
import { FEATURED_BOOKING } from "../shared/mockData";
import { MobilePhoneFrame, SceneHeader, StatusBadge } from "../shared/UiChrome";

const COURTS = [
  { id: "c1", name: "Cancha 1 · F5", price: "$36.000", selected: false },
  { id: "c3", name: "Cancha 3 · Fútbol 7", price: "$48.000", selected: true },
  { id: "c4", name: "Cancha 4 · Fútbol 7", price: "$48.000", selected: false },
];

const TIMES = [
  { label: "18:00", avail: false },
  { label: "19:00", avail: true, pick: true },
  { label: "20:00", avail: true },
  { label: "21:00", avail: false },
];

/**
 * Escena 4 — Reservas online desde celular (39.33s – 53.50s, 425 frames)
 * El jugador ingresa al enlace público propio del complejo (reservas.complejonorte.app),
 * consulta disponibilidad, elige Cancha 3 · F7, selecciona Jueves 19:00
 * y completa su nombre y teléfono (Lucas Fernández · +54 9 11 4829-3104).
 */
export const Scene4OnlineBooking: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneEnter = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });

  // Progressive interaction timeline synced to narration:
  // 0-242: Public link highlight & availability
  // 242-300: Select Cancha 3 · F7
  // 300-335: Select Jueves 19:00
  // 335-415: Fill Name & Phone (Lucas Fernández)
  const courtSelected = frame >= 242;
  const timeSelected = frame >= 300;
  const formActive = frame >= 335;

  const typedNameLen = formActive
    ? Math.min(FEATURED_BOOKING.playerName.length, Math.floor((frame - 338) / 1.8))
    : 0;
  const typedPhoneLen =
    frame >= 366
      ? Math.min(FEATURED_BOOKING.playerPhone.length, Math.floor((frame - 366) / 1.7))
      : 0;

  const formPop = spring({
    frame: Math.max(0, frame - 330),
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  return (
    <SceneFade background="linear-gradient(180deg, #FFFFFF 0%, #F5F3FF 100%)">
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: "195px 132px 525px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ width: "100%" }}>
          <SceneHeader
            badge="RESERVAS ONLINE · MÓVIL"
            badgeBg={COLORS.surface}
            title={
              <>
                Enlace público propio para{" "}
                <span style={{ color: COLORS.primary }}>reservar en segundos</span>
              </>
            }
          />
        </div>

        {/* Phone Mockup + Side Callout */}
        <div
          style={{
            width: "100%",
            flex: 1,
            marginTop: 18,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            opacity: phoneEnter,
            transform: `translateY(${interpolate(phoneEnter, [0, 1], [30, 0])}px)`,
          }}
        >
          <MobilePhoneFrame url={FEATURED_BOOKING.publicUrl} scale={1.03}>
            {/* Complex header inside mobile app */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 800, color: COLORS.text }}>
                  {FEATURED_BOOKING.complexName}
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 500, color: "#4B5563" }}>
                  Reservas online · Jueves
                </div>
              </div>
              <StatusBadge label="Enlace público" tone="purple" />
            </div>

            {/* Step 1: Select Pitch */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800, color: COLORS.text }}>
                1. Elegí una cancha
              </span>
              {COURTS.map((c) => {
                const isPicked = c.selected && courtSelected;
                return (
                  <div
                    key={c.id}
                    style={{
                      padding: "11px 14px",
                      borderRadius: 15,
                      backgroundColor: isPicked ? COLORS.surface : "#FAFAFE",
                      border: `2px solid ${isPicked ? COLORS.primary : "#EDE9FE"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      transform: isPicked ? "scale(1.015)" : "scale(1)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 99,
                          border: `2px solid ${isPicked ? COLORS.primary : "#C4B5FD"}`,
                          backgroundColor: isPicked ? COLORS.primary : "#FFFFFF",
                        }}
                      />
                      <span style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600, color: COLORS.text }}>
                        {c.name}
                      </span>
                    </div>
                    <span style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 800, color: COLORS.primary }}>
                      {c.price}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Step 2: Select Time */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800, color: COLORS.text }}>
                2. Seleccioná el horario (Jueves)
              </span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                {TIMES.map((t) => {
                  const isPicked = t.pick && timeSelected;
                  return (
                    <div
                      key={t.label}
                      style={{
                        padding: "11px 0",
                        borderRadius: 12,
                        textAlign: "center",
                        fontFamily: FONT_DISPLAY,
                        fontSize: 18,
                        fontWeight: 800,
                        backgroundColor: !t.avail
                          ? "#F3F4F6"
                          : isPicked
                          ? COLORS.primary
                          : "#FFFFFF",
                        color: !t.avail ? "#9CA3AF" : isPicked ? "#FFFFFF" : COLORS.text,
                        border: `2px solid ${
                          !t.avail ? "#E5E7EB" : isPicked ? COLORS.primary : COLORS.border
                        }`,
                        boxShadow: isPicked ? "0 8px 18px rgba(124, 58, 237, 0.28)" : "none",
                      }}
                    >
                      {t.label}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Player Data (Nombre y Teléfono) */}
            <div
              style={{
                padding: "14px 16px",
                borderRadius: 18,
                backgroundColor: "#FAFAFE",
                border: `2px solid ${formActive ? COLORS.primary : "#EDE9FE"}`,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                opacity: formActive ? formPop : 0.72,
              }}
            >
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800, color: COLORS.text }}>
                3. Tus datos para reservar
              </span>
              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: 12,
                  backgroundColor: "#FFFFFF",
                  border: `1.5px solid ${COLORS.border}`,
                  fontFamily: FONT_BODY,
                  fontSize: 18,
                  fontWeight: 600,
                  color: typedNameLen > 0 ? COLORS.text : "#9CA3AF",
                }}
              >
                {typedNameLen > 0
                  ? FEATURED_BOOKING.playerName.slice(0, typedNameLen)
                  : "Nombre y apellido"}
              </div>
              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: 12,
                  backgroundColor: "#FFFFFF",
                  border: `1.5px solid ${COLORS.border}`,
                  fontFamily: FONT_BODY,
                  fontSize: 18,
                  fontWeight: 600,
                  color: typedPhoneLen > 0 ? COLORS.text : "#9CA3AF",
                }}
              >
                {typedPhoneLen > 0
                  ? FEATURED_BOOKING.playerPhone.slice(0, typedPhoneLen)
                  : "Teléfono de contacto"}
              </div>
            </div>
          </MobilePhoneFrame>
        </div>
      </div>
    </SceneFade>
  );
};
