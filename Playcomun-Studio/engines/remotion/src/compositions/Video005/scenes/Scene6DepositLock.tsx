import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";
import { FEATURED_BOOKING } from "../shared/mockData";
import { DesktopWindow, MobilePhoneFrame, SceneHeader, StatusBadge } from "../shared/UiChrome";

/**
 * Escena 6 — Señas, bloqueo temporal (10 min), pago online y sincronización en vivo (60.17s – 70.50s, 310 frames)
 * Fase A (0–155): Bloqueo temporal de 10 minutos + pago de seña vía Mercado Pago Checkout Pro + confirmación.
 * Fase B (155–310): Continuidad central — la misma reserva de Lucas Fernández aparece en el calendario del panel admin.
 */
export const Scene6DepositLock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPaid = frame >= 78;
  const showAdminSync = frame >= 132;

  const paidSpring = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const adminEnter = spring({
    frame: Math.max(0, frame - 132),
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  const liveSlotPop = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  // Countdown from 09:59 down while holding
  const secsElapsed = Math.floor(frame / 30);
  const remSec = Math.max(50, 59 - secsElapsed);
  const timerLabel = `09:${remSec.toString().padStart(2, "0")}`;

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
          badge={showAdminSync ? "SINCRONIZACIÓN EN TIEMPO REAL" : "SEÑAS Y BLOQUEO TEMPORAL"}
          title={
            showAdminSync ? (
              <>
                La reserva impacta <span style={{ color: COLORS.primary }}>al instante</span> en tu panel
              </>
            ) : (
              <>
                Bloqueo de <span style={{ color: COLORS.primary }}>10 minutos</span> y pago seguro
              </>
            )
          }
        />

        {!showAdminSync ? (
          <div
            style={{
              width: "100%",
              flex: 1,
              marginTop: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
            {/* Anti-collision indicator banner */}
            <div
              style={{
                width: "100%",
                padding: "12px 18px",
                borderRadius: 18,
                backgroundColor: "#FFFFFF",
                border: `2px solid ${isPaid ? "#10B981" : "#F59E0B"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 10px 26px rgba(17, 17, 17, 0.06)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 99,
                    backgroundColor: isPaid ? "#10B981" : "#F59E0B",
                  }}
                />
                <span style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600, color: COLORS.text }}>
                  {isPaid
                    ? "Cancha 3 · 19:00 marcada como RESERVADA para otros usuarios"
                    : "Cancha 3 · 19:00 bloqueada temporalmente (sin doble reserva)"}
                </span>
              </div>
              <StatusBadge
                label={isPaid ? "Confirmada" : `⏱ ${timerLabel}`}
                tone={isPaid ? "green" : "amber"}
              />
            </div>

            <MobilePhoneFrame url={FEATURED_BOOKING.publicUrl} scale={0.98}>
              {!isPaid ? (
                <>
                  {/* 10-min temporary hold box */}
                  <div
                    style={{
                      padding: "12px 14px",
                      borderRadius: 14,
                      backgroundColor: "#FFFBEB",
                      border: "1.5px solid #FDE68A",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: "#B45309" }}>
                      Horario retenido por 10 min
                    </span>
                    <span style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 800, color: "#B45309" }}>
                      {timerLabel}
                    </span>
                  </div>

                  {/* Generic Mercado Pago Checkout Pro card */}
                  <div
                    style={{
                      padding: "16px 18px",
                      borderRadius: 18,
                      backgroundColor: "#FAFAFE",
                      border: `2px solid ${COLORS.border}`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 800, color: COLORS.text }}>
                        Checkout online
                      </span>
                      <StatusBadge label="Mercado Pago" tone="purple" />
                    </div>
                    <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: "#4B5563" }}>
                      {FEATURED_BOOKING.pitchName} · {FEATURED_BOOKING.dayLabel} {FEATURED_BOOKING.timeShort}
                      <br />+ {FEATURED_BOOKING.addonName}
                    </div>
                    <div style={{ height: 1.5, backgroundColor: "#EDE9FE" }} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <span style={{ fontFamily: FONT_BODY, fontSize: 17, fontWeight: 600, color: "#4B5563" }}>
                        Seña a pagar ahora (30%)
                      </span>
                      <span style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 800, color: COLORS.primary }}>
                        {FEATURED_BOOKING.depositAmount}
                      </span>
                    </div>
                    <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: "#4B5563" }}>
                      Saldo en el complejo: {FEATURED_BOOKING.remainingAmount} · Total: {FEATURED_BOOKING.totalPrice}
                    </div>
                  </div>

                  {/* Processing button */}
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
                    }}
                  >
                    {frame > 60 ? "Confirmando pago..." : "Pagar con Mercado Pago Checkout Pro"}
                  </div>
                </>
              ) : (
                /* Payment confirmed screen */
                <div
                  style={{
                    padding: "24px 16px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: 14,
                    opacity: paidSpring,
                    transform: `scale(${interpolate(paidSpring, [0, 1], [0.92, 1])})`,
                  }}
                >
                  <div
                    style={{
                      width: 74,
                      height: 74,
                      borderRadius: 99,
                      backgroundColor: "#ECFDF5",
                      border: "3px solid #10B981",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 38,
                      fontWeight: 800,
                      color: "#047857",
                    }}
                  >
                    ✓
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 800, color: COLORS.text }}>
                    ¡Reserva confirmada!
                  </div>
                  <StatusBadge label={`Reserva ${FEATURED_BOOKING.code} · Seña paga`} tone="green" />
                  <div
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      borderRadius: 16,
                      backgroundColor: COLORS.surface,
                      border: `1.5px solid ${COLORS.border}`,
                      textAlign: "left",
                      fontFamily: FONT_BODY,
                      fontSize: 17,
                      lineHeight: 1.5,
                      color: COLORS.text,
                    }}
                  >
                    <strong>{FEATURED_BOOKING.playerName}</strong> · {FEATURED_BOOKING.pitchName}
                    <br />
                    {FEATURED_BOOKING.dayLabel} {FEATURED_BOOKING.timeSlot} · + {FEATURED_BOOKING.addonName}
                    <br />
                    Seña acreditada: <strong style={{ color: COLORS.primary }}>{FEATURED_BOOKING.depositAmount}</strong>
                  </div>
                </div>
              )}
            </MobilePhoneFrame>
          </div>
        ) : (
          /* Phase B: Live Admin Calendar showing Lucas Fernández's exact reservation synced */
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              opacity: adminEnter,
              transform: `translateY(${interpolate(adminEnter, [0, 1], [24, 0])}px)`,
            }}
          >
            <DesktopWindow activeNavIndex={2} rightBadge="Actualizado ahora">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800, color: COLORS.text }}>
                  Calendario de reservas · Jueves
                </span>
                <StatusBadge label="Nueva reserva online" tone="green" />
              </div>

              {/* Compact Calendar focused on Cancha 3 */}
              <div
                style={{
                  borderRadius: 18,
                  border: `1.5px solid ${COLORS.border}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "145px repeat(3, 1fr)",
                    backgroundColor: "#FAFAFE",
                    borderBottom: `1.5px solid ${COLORS.border}`,
                    padding: "10px 12px",
                    fontFamily: FONT_DISPLAY,
                    fontSize: 16,
                    fontWeight: 800,
                  }}
                >
                  <span>Cancha</span>
                  <span style={{ textAlign: "center" }}>18:00</span>
                  <span style={{ textAlign: "center", color: COLORS.primary }}>19:00</span>
                  <span style={{ textAlign: "center" }}>20:00</span>
                </div>

                {[
                  { name: "Cancha 1 (F5)", s18: "Libre", s19: "Tomás B.", s20: "C1+C2 F8" },
                  { name: "Cancha 2 (F5)", s18: "Sofía H.", s19: "Libre", s20: "C1+C2 F8" },
                  { name: "Cancha 3 (F7)", s18: "Ocupada", s19: "LUCAS", s20: "Libre" },
                  { name: "Cancha 4 (F7)", s18: "Libre", s19: "Ocupada", s20: "Valentín C." },
                ].map((row) => (
                  <div
                    key={row.name}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "145px repeat(3, 1fr)",
                      padding: "12px 12px",
                      borderBottom: "1.5px solid #F3F4F6",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <span style={{ fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 800 }}>
                      {row.name}
                    </span>
                    <MiniSlot text={row.s18} />
                    {row.s19 === "LUCAS" ? (
                      <div
                        style={{
                          padding: "10px 10px",
                          borderRadius: 12,
                          backgroundColor: COLORS.primary,
                          color: "#FFFFFF",
                          textAlign: "center",
                          fontFamily: FONT_DISPLAY,
                          fontSize: 15,
                          fontWeight: 800,
                          boxShadow: "0 10px 24px rgba(124, 58, 237, 0.35)",
                          transform: `scale(${interpolate(liveSlotPop, [0, 1], [0.82, 1.03])})`,
                        }}
                      >
                        Lucas F. · Seña ✓
                      </div>
                    ) : (
                      <MiniSlot text={row.s19} />
                    )}
                    <MiniSlot text={row.s20} />
                  </div>
                ))}
              </div>

              {/* Synced reservation detail card */}
              <div
                style={{
                  padding: "16px 18px",
                  borderRadius: 18,
                  backgroundColor: COLORS.surface,
                  border: `2px solid ${COLORS.primary}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: liveSlotPop,
                  transform: `translateY(${interpolate(liveSlotPop, [0, 1], [14, 0])}px)`,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 800, color: COLORS.text }}>
                    {FEATURED_BOOKING.playerName} · {FEATURED_BOOKING.code}
                  </div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: "#4B5563" }}>
                    {FEATURED_BOOKING.pitchName} · Jue {FEATURED_BOOKING.timeSlot} · + {FEATURED_BOOKING.addonName}
                  </div>
                </div>
                <StatusBadge label={`Seña ${FEATURED_BOOKING.depositAmount} ✓`} tone="green" />
              </div>
            </DesktopWindow>
          </div>
        )}
      </div>
    </SceneFade>
  );
};

const MiniSlot: React.FC<{ text: string }> = ({ text }) => {
  const isFree = text === "Libre";
  return (
    <div
      style={{
        padding: "10px 8px",
        borderRadius: 10,
        textAlign: "center",
        fontFamily: FONT_BODY,
        fontSize: 14,
        fontWeight: 600,
        backgroundColor: isFree ? "#ECFDF5" : "#F3F4F6",
        color: isFree ? "#047857" : "#4B5563",
      }}
    >
      {text}
    </div>
  );
};
