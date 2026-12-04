import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { SceneFade } from "../../../components/transitions/SceneFade";

export const Scene5DniCheckin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene duration = 243 frames (8.10s)
  // Case A: frames 0..122 (0..4.07s) -> type 8..36, verify 37..54, ALLOWED 55..122
  // Case B: frames 122..243 (4.07..8.10s) -> type 130..158, verify 159..174, DENIED 175..243
  const isCaseB = frame >= 122;

  const dniA = "34.812.450";
  const dniB = "38.940.112";

  let displayDni = "Ingresar DNI...";
  if (!isCaseB) {
    const count = Math.floor(interpolate(frame, [8, 36], [0, dniA.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    displayDni = count === 0 ? "Ingresar DNI..." : dniA.slice(0, count);
  } else {
    const count = Math.floor(interpolate(frame, [130, 158], [0, dniB.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    displayDni = count === 0 ? "Ingresar DNI..." : dniB.slice(0, count);
  }

  const isVerifying = (!isCaseB && frame >= 37 && frame < 55) || (isCaseB && frame >= 159 && frame < 175);
  const showAllowed = !isCaseB && frame >= 55;
  const showDenied = isCaseB && frame >= 175;

  const okPop = spring({ frame: Math.max(0, frame - 55), fps, config: { damping: 15, stiffness: 170 } });
  const errPop = spring({ frame: Math.max(0, frame - 175), fps, config: { damping: 15, stiffness: 170 } });
  const spinnerAngle = (frame * 14) % 360;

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
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: COLORS.surface,
              border: `2px solid ${COLORS.border}`,
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 600,
              color: COLORS.primary,
              letterSpacing: "0.05em",
            }}
          >
            <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: COLORS.primary }} />
            <span>CONTROL DE ASISTENCIA</span>
          </div>
          <h2
            style={{
              margin: "12px 0 0 0",
              fontFamily: FONT_DISPLAY,
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.08,
              color: COLORS.text,
              letterSpacing: "-0.025em",
            }}
          >
            Validación automática <span style={{ color: COLORS.primary }}>por DNI</span>
          </h2>

          <div style={{ display: "flex", gap: 14, marginTop: 16 }}>
            <div
              style={{
                flex: 1,
                padding: "13px 16px",
                borderRadius: 18,
                backgroundColor: !isCaseB ? COLORS.primary : "#FFFFFF",
                border: `2px solid ${!isCaseB ? COLORS.primary : COLORS.border}`,
                fontFamily: FONT_DISPLAY,
                fontSize: 23,
                fontWeight: 800,
                color: !isCaseB ? "#FFFFFF" : "#4B5563",
                textAlign: "center",
              }}
            >
              Caso A · Membresía activa
            </div>
            <div
              style={{
                flex: 1,
                padding: "13px 16px",
                borderRadius: 18,
                backgroundColor: isCaseB ? "#DC2626" : "#FFFFFF",
                border: `2px solid ${isCaseB ? "#DC2626" : COLORS.border}`,
                fontFamily: FONT_DISPLAY,
                fontSize: 23,
                fontWeight: 800,
                color: isCaseB ? "#FFFFFF" : "#4B5563",
                textAlign: "center",
              }}
            >
              Caso B · Sin membresía
            </div>
          </div>
        </div>

        <div
          style={{
            width: "100%",
            flex: 1,
            marginTop: 20,
            padding: "32px 30px",
            borderRadius: 34,
            backgroundColor: "#FFFFFF",
            border: `2.5px solid ${COLORS.border}`,
            boxShadow: "0 28px 70px rgba(124, 58, 237, 0.13)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 800, color: COLORS.text }}>
              Check-in de Asistencia
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 500, color: "#4B5563", marginTop: 6 }}>
              Ingresá tu DNI para validar el ingreso al gimnasio
            </div>
          </div>

          <div
            style={{
              width: "100%",
              padding: "24px 26px",
              borderRadius: 24,
              backgroundColor: COLORS.surface,
              border: `3px solid ${COLORS.primary}`,
              textAlign: "center",
              fontFamily: FONT_DISPLAY,
              fontSize: 60,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: COLORS.text,
              minHeight: 118,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {displayDni}
          </div>

          <div
            style={{
              position: "relative",
              flex: 1,
              minHeight: 340,
              borderRadius: 26,
              backgroundColor: "#FAFAFE",
              border: "2px solid #EDE9FE",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {isVerifying && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                <svg width="74" height="74" viewBox="0 0 76 76" fill="none" style={{ transform: `rotate(${spinnerAngle}deg)` }}>
                  <circle cx="38" cy="38" r="30" stroke="#DDD6FE" strokeWidth="8" />
                  <path d="M38 8 A30 30 0 0 1 68 38" stroke="#7C3AED" strokeWidth="8" strokeLinecap="round" />
                </svg>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 29, fontWeight: 800, color: COLORS.primary }}>
                  Verificando membresía...
                </div>
              </div>
            )}

            {showAllowed && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  padding: 28,
                  background: "linear-gradient(180deg, #F5F3FF 0%, #EDE9FE 100%)",
                  border: `3px solid ${COLORS.primary}`,
                  borderRadius: 26,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: 16,
                  opacity: okPop,
                  transform: `scale(${interpolate(okPop, [0, 1], [0.94, 1])})`,
                }}
              >
                <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "12px 26px", borderRadius: 999, backgroundColor: COLORS.primary, color: "#FFFFFF", fontFamily: FONT_DISPLAY, fontSize: 29, fontWeight: 800 }}>
                  <span>ACCESO PERMITIDO</span>
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 800, color: COLORS.text }}>
                  Sofía Martínez
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: "#4B5563" }}>
                  Plan Mensual Libre · Membresía activa
                </div>
                <div style={{ padding: "12px 22px", borderRadius: 16, backgroundColor: "#FFFFFF", border: `2px solid ${COLORS.border}`, fontFamily: FONT_BODY, fontSize: 23, fontWeight: 600, color: COLORS.primary }}>
                  Asistencia registrada automáticamente · 18:42 hs
                </div>
              </div>
            )}

            {showDenied && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  padding: 28,
                  background: "linear-gradient(180deg, #FEF2F2 0%, #FEE2E2 100%)",
                  border: "3px solid #DC2626",
                  borderRadius: 26,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: 16,
                  opacity: errPop,
                  transform: `scale(${interpolate(errPop, [0, 1], [0.94, 1])})`,
                }}
              >
                <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "12px 26px", borderRadius: 999, backgroundColor: "#DC2626", color: "#FFFFFF", fontFamily: FONT_DISPLAY, fontSize: 29, fontWeight: 800 }}>
                  <span>ACCESO DENEGADO</span>
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 800, color: COLORS.text }}>
                  Martín Gómez
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: "#991B1B" }}>
                  Sin membresía activa
                </div>
                <div style={{ padding: "12px 22px", borderRadius: 16, backgroundColor: "#FFFFFF", border: "2px solid #FCA5A5", fontFamily: FONT_BODY, fontSize: 23, fontWeight: 600, color: "#B91C1C" }}>
                  No se registró asistencia
                </div>
              </div>
            )}

            {!isVerifying && !showAllowed && !showDenied && (
              <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: "#4B5563" }}>
                Aguardando validación...
              </div>
            )}
          </div>
        </div>
      </div>
    </SceneFade>
  );
};
