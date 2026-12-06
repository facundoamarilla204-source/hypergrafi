import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";
import { ADDON_OPTIONS, FEATURED_BOOKING } from "../shared/mockData";
import { MobilePhoneFrame, SceneHeader, StatusBadge } from "../shared/UiChrome";

/**
 * Escena 5 — Servicios adicionales y cálculo de seña (53.50s – 60.17s, 200 frames)
 * Continúa la reserva de Lucas Fernández en móvil: selecciona "Quincho con Parrilla" (+$18.000)
 * y el resumen actualiza automáticamente el total ($66.000) y la seña online (30% = $19.800).
 */
export const Scene5Addons: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Select Quincho con Parrilla around frame 38 (~55.3s)
  const addonSelected = frame >= 38;
  const selectSpring = spring({
    frame: Math.max(0, frame - 38),
    fps,
    config: { damping: 15, stiffness: 170 },
  });

  // Highlight "Pagar seña online" CTA around frame 94 (~57.1s)
  const ctaPulse = frame >= 94 ? 1 + Math.sin((frame - 94) / 8) * 0.018 : 1;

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
            badge="SERVICIOS ADICIONALES"
            badgeBg={COLORS.surface}
            title={
              <>
                Sumá <span style={{ color: COLORS.primary }}>parrillas o quinchos</span> a la reserva
              </>
            }
          />
        </div>

        <div
          style={{
            width: "100%",
            flex: 1,
            marginTop: 18,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >
          <MobilePhoneFrame url={FEATURED_BOOKING.publicUrl} scale={1.03}>
            {/* Booking context pill */}
            <div
              style={{
                padding: "10px 14px",
                borderRadius: 14,
                backgroundColor: COLORS.surface,
                border: `1.5px solid ${COLORS.border}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 800, color: COLORS.text }}>
                  {FEATURED_BOOKING.pitchName}
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 600, color: "#4B5563" }}>
                  {FEATURED_BOOKING.dayLabel} {FEATURED_BOOKING.timeSlot} · {FEATURED_BOOKING.playerName}
                </div>
              </div>
              <StatusBadge label="$48.000" tone="purple" />
            </div>

            {/* Add-on cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 800, color: COLORS.text }}>
                Servicios adicionales del complejo
              </span>

              {ADDON_OPTIONS.map((opt) => {
                const active = opt.id === "quincho" && addonSelected;
                return (
                  <div
                    key={opt.id}
                    style={{
                      padding: "14px 16px",
                      borderRadius: 18,
                      backgroundColor: active ? COLORS.surface : "#FFFFFF",
                      border: `2px solid ${active ? COLORS.primary : "#EDE9FE"}`,
                      boxShadow: active ? "0 12px 26px rgba(124, 58, 237, 0.14)" : "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      transform: active
                        ? `scale(${interpolate(selectSpring, [0, 1], [0.98, 1.015])})`
                        : "scale(1)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 8,
                          backgroundColor: active ? COLORS.primary : "#FFFFFF",
                          border: `2px solid ${active ? COLORS.primary : "#C4B5FD"}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#FFFFFF",
                          fontFamily: FONT_DISPLAY,
                          fontSize: 16,
                          fontWeight: 800,
                        }}
                      >
                        {active ? "✓" : ""}
                      </div>
                      <div>
                        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 19, fontWeight: 800, color: COLORS.text }}>
                          {opt.name}
                        </div>
                        <div style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 500, color: "#4B5563" }}>
                          {opt.desc}
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontSize: 19,
                        fontWeight: 800,
                        color: active ? COLORS.primary : COLORS.text,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {opt.price}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Live Updated Summary */}
            <div
              style={{
                padding: "16px 18px",
                borderRadius: 20,
                backgroundColor: "#FAFAFE",
                border: `2px solid ${COLORS.border}`,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 17, color: "#4B5563" }}>
                <span>{FEATURED_BOOKING.pitchName}</span>
                <span style={{ fontWeight: 600, color: COLORS.text }}>{FEATURED_BOOKING.pitchPrice}</span>
              </div>
              {addonSelected && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONT_BODY,
                    fontSize: 17,
                    color: COLORS.primary,
                    opacity: selectSpring,
                  }}
                >
                  <span>+ {FEATURED_BOOKING.addonName}</span>
                  <span style={{ fontWeight: 700 }}>{FEATURED_BOOKING.addonPrice}</span>
                </div>
              )}
              <div style={{ height: 1.5, backgroundColor: "#EDE9FE", margin: "4px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_DISPLAY, fontSize: 21, fontWeight: 800, color: COLORS.text }}>
                <span>Total estimado</span>
                <span>{addonSelected ? FEATURED_BOOKING.totalPrice : FEATURED_BOOKING.pitchPrice}</span>
              </div>
              <div
                style={{
                  marginTop: 4,
                  padding: "10px 14px",
                  borderRadius: 14,
                  backgroundColor: COLORS.surface,
                  border: `1.5px solid ${COLORS.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: COLORS.primary }}>
                  Seña online ({FEATURED_BOOKING.depositPct}% configurable)
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800, color: COLORS.primary }}>
                  {addonSelected ? FEATURED_BOOKING.depositAmount : "$14.400"}
                </span>
              </div>
            </div>

            {/* Pay Deposit CTA */}
            <div
              style={{
                padding: "15px 18px",
                borderRadius: 16,
                backgroundColor: COLORS.primary,
                color: "#FFFFFF",
                textAlign: "center",
                fontFamily: FONT_DISPLAY,
                fontSize: 20,
                fontWeight: 800,
                boxShadow: "0 14px 30px rgba(124, 58, 237, 0.28)",
                transform: `scale(${ctaPulse})`,
              }}
            >
              Continuar al pago de la seña ({addonSelected ? FEATURED_BOOKING.depositAmount : "$14.400"})
            </div>
          </MobilePhoneFrame>
        </div>
      </div>
    </SceneFade>
  );
};
