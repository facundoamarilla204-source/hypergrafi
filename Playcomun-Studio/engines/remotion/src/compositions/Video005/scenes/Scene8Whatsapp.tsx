import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";
import { FEATURED_BOOKING } from "../shared/mockData";
import { DesktopWindow, SceneHeader, StatusBadge } from "../shared/UiChrome";

/**
 * Escena 8 — Comunicación directa por WhatsApp (79.17s – 87.83s, 260 frames)
 * Muestra la reserva de Lucas Fernández seleccionada en el panel de administración
 * con el botón directo "Contactar por WhatsApp" utilizando el contacto del complejo.
 * No inventa bandeja de entrada ni chatbot: representa el inicio de contacto directo.
 */
export const Scene8Whatsapp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const waClicked = frame >= 122;
  const waCardSpring = spring({
    frame: Math.max(0, frame - 122),
    fps,
    config: { damping: 15, stiffness: 155 },
  });

  const btnScale =
    frame >= 110 && frame < 124
      ? interpolate(frame, [110, 117, 124], [1, 0.95, 1])
      : 1;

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
          badge="COMUNICACIÓN DIRECTA"
          title={
            <>
              Contactá a tus clientes{" "}
              <span style={{ color: COLORS.primary }}>directo por WhatsApp</span>
            </>
          }
        />

        <DesktopWindow activeNavIndex={2} rightBadge={`Reserva ${FEATURED_BOOKING.code}`}>
          {/* Selected Booking Detail Card */}
          <div
            style={{
              padding: "18px 20px",
              borderRadius: 20,
              backgroundColor: "#FAFAFE",
              border: `2px solid ${COLORS.border}`,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 800, color: COLORS.text }}>
                  {FEATURED_BOOKING.playerName}
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 17, fontWeight: 600, color: "#4B5563" }}>
                  Tel: {FEATURED_BOOKING.playerPhone} · Reserva {FEATURED_BOOKING.code}
                </div>
              </div>
              <StatusBadge label="Seña confirmada" tone="green" />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                padding: "12px 14px",
                borderRadius: 14,
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #EDE9FE",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: "#4B5563" }}>Espacio y horario</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800, color: COLORS.text }}>
                  {FEATURED_BOOKING.pitchShort} · Jue 19:00
                </div>
              </div>
              <div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: "#4B5563" }}>Adicional + Seña</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 800, color: COLORS.primary }}>
                  + Quincho · {FEATURED_BOOKING.depositAmount} paga
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Action Button */}
            <div
              style={{
                padding: "15px 20px",
                borderRadius: 16,
                backgroundColor: "#16A34A",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                fontFamily: FONT_DISPLAY,
                fontSize: 20,
                fontWeight: 800,
                boxShadow: "0 14px 28px rgba(22, 163, 74, 0.25)",
                transform: `scale(${btnScale})`,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 99,
                  backgroundColor: "#FFFFFF",
                  color: "#16A34A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  fontWeight: 800,
                }}
              >
                W
              </span>
              <span>Contactar por WhatsApp</span>
            </div>
          </div>

          {/* Direct WhatsApp Launch Card (No inbox / No chatbot) */}
          <div
            style={{
              padding: "18px 20px",
              borderRadius: 20,
              backgroundColor: "#FFFFFF",
              border: `2px solid ${waClicked ? "#16A34A" : "#E5E7EB"}`,
              boxShadow: waClicked ? "0 18px 40px rgba(22, 163, 74, 0.14)" : "none",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              opacity: waClicked ? waCardSpring : 0.45,
              transform: `translateY(${waClicked ? interpolate(waCardSpring, [0, 1], [16, 0]) : 8}px)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 19, fontWeight: 800, color: "#15803D" }}>
                Abriendo chat directo en WhatsApp
              </span>
              <StatusBadge label="Contacto del complejo" tone="green" />
            </div>
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 14,
                backgroundColor: "#F0FDF4",
                border: "1.5px solid #BBF7D0",
                fontFamily: FONT_BODY,
                fontSize: 16,
                lineHeight: 1.45,
                color: COLORS.text,
              }}
            >
              <strong>Desde:</strong> {FEATURED_BOOKING.complexName} ({FEATURED_BOOKING.complexWhatsapp})
              <br />
              <strong>Para:</strong> {FEATURED_BOOKING.playerName} ({FEATURED_BOOKING.playerPhone})
              <br />
              <em>
                &ldquo;Hola Lucas, te escribimos desde Complejo Norte por tu reserva #4821 de Cancha 3 + Quincho el jueves a las 19:00 hs.&rdquo;
              </em>
            </div>
          </div>
        </DesktopWindow>
      </div>
    </SceneFade>
  );
};
