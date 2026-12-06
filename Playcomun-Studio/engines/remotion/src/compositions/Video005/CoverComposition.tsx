import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY, useLocalBrandFonts } from "../../components/branding";

/**
 * Portada independiente 4:5 (1080 × 1350) para Video 005 — Sistema de gestión para complejos deportivos.
 * Incluye logo oficial Playcomun, título en Plus Jakarta Sans, dashboard, calendario de reservas y cancha sintética.
 */
export const CoverComplejosDeportivos: React.FC = () => {
  useLocalBrandFonts();

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #F5F3FF 100%)",
        padding: "68px 68px 64px 68px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top Bar: Playcomun Logo + Category Pill */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Img src={staticFile("logos/logo.png")} style={{ width: 250, height: "auto" }} />
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
            border: `2px solid ${COLORS.border}`,
            fontFamily: FONT_BODY,
            fontSize: 22,
            fontWeight: 600,
            color: COLORS.primary,
            letterSpacing: "0.05em",
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: COLORS.primary }} />
          <span>SISTEMAS A MEDIDA</span>
        </div>
      </div>

      {/* Main Title */}
      <h1
        style={{
          margin: "24px 0 0 0",
          fontFamily: FONT_DISPLAY,
          fontSize: 70,
          fontWeight: 800,
          lineHeight: 1.09,
          letterSpacing: "-0.03em",
          color: COLORS.text,
        }}
      >
        ¿CÓMO SE ADMINISTRA UN{" "}
        <span style={{ color: COLORS.primary }}>COMPLEJO DEPORTIVO</span>?
      </h1>

      {/* Visual Composition: Dashboard + Calendar + Synthetic Pitch */}
      <div
        style={{
          flex: 1,
          marginTop: 32,
          marginBottom: 28,
          borderRadius: 36,
          backgroundColor: "#FFFFFF",
          border: `2.5px solid ${COLORS.border}`,
          boxShadow: "0 30px 80px rgba(124, 58, 237, 0.14)",
          padding: 28,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          overflow: "hidden",
        }}
      >
        {/* Mini Dashboard Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 11,
                backgroundColor: COLORS.primary,
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_DISPLAY,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              C
            </div>
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 800, color: COLORS.text }}>
              ComplejoPanel · Gestión integral
            </span>
          </div>
          <span
            style={{
              padding: "7px 16px",
              borderRadius: 999,
              backgroundColor: "#ECFDF5",
              border: "1.5px solid #A7F3D0",
              color: "#047857",
              fontFamily: FONT_BODY,
              fontSize: 19,
              fontWeight: 600,
            }}
          >
            Reservas online activas
          </span>
        </div>

        {/* 3 KPI Strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {[
            { label: "Ocupación hoy", value: "86%", sub: "24 reservas" },
            { label: "Señas online", value: "$412k", sub: "Mercado Pago" },
            { label: "Turnos fijos", value: "18", sub: "3 complejos" },
          ].map((k) => (
            <div
              key={k.label}
              style={{
                padding: "16px 18px",
                borderRadius: 20,
                backgroundColor: COLORS.surface,
                border: `1.5px solid ${COLORS.border}`,
              }}
            >
              <div style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600, color: "#4B5563" }}>
                {k.label}
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 800, color: COLORS.text, lineHeight: 1.1 }}>
                {k.value}
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 17, fontWeight: 600, color: COLORS.primary }}>
                {k.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Split: Booking Calendar (left) + Synthetic Pitch Illustration (right) */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 18 }}>
          {/* Calendar card */}
          <div
            style={{
              borderRadius: 22,
              backgroundColor: "#FAFAFE",
              border: `1.5px solid ${COLORS.border}`,
              padding: 18,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800, color: COLORS.text }}>
                Calendario de canchas
              </span>
              <span style={{ fontFamily: FONT_BODY, fontSize: 17, fontWeight: 600, color: COLORS.primary }}>
                Jueves
              </span>
            </div>

            {[
              { court: "Cancha 1 · F5", time: "19:00", status: "Confirmada", bg: "#F5F3FF", color: "#7C3AED" },
              { court: "Cancha 3 · F7", time: "19:00", status: "Seña paga ✓", bg: "#7C3AED", color: "#FFFFFF" },
              { court: "C1 + C2 · F8", time: "20:00", status: "Combinada", bg: "#ECFDF5", color: "#047857" },
            ].map((r) => (
              <div
                key={r.court + r.time}
                style={{
                  padding: "12px 14px",
                  borderRadius: 14,
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #EDE9FE",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 19, fontWeight: 800, color: COLORS.text }}>
                    {r.court}
                  </div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 600, color: "#4B5563" }}>
                    {r.time} hs
                  </div>
                </div>
                <span
                  style={{
                    padding: "6px 12px",
                    borderRadius: 10,
                    backgroundColor: r.bg,
                    color: r.color,
                    fontFamily: FONT_BODY,
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                >
                  {r.status}
                </span>
              </div>
            ))}
          </div>

          {/* Synthetic Football Pitch Visual */}
          <div
            style={{
              borderRadius: 22,
              backgroundColor: "#ECFDF5",
              border: "2.5px solid #10B981",
              padding: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <svg width="320" height="270" viewBox="0 0 320 270" fill="none">
              <rect x="12" y="12" width="296" height="246" rx="18" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeWidth="3.5" />
              <line x1="160" y1="14" x2="160" y2="256" stroke="#10B981" strokeWidth="2.5" strokeDasharray="8 6" />
              <circle cx="160" cy="135" r="42" stroke="#10B981" strokeWidth="2.5" />
              <circle cx="160" cy="135" r="5" fill="#10B981" />
              <rect x="14" y="75" width="42" height="120" rx="6" stroke="#10B981" strokeWidth="2.5" />
              <rect x="264" y="75" width="42" height="120" rx="6" stroke="#10B981" strokeWidth="2.5" />
              <rect x="76" y="106" width="168" height="58" rx="16" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />
              <text x="160" y="131" textAnchor="middle" fill="#111111" fontSize="17" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                CANCHA 3 · F7
              </text>
              <text x="160" y="152" textAnchor="middle" fill="#7C3AED" fontSize="15" fontWeight="700" fontFamily="Work Sans, sans-serif">
                + Quincho · 19:00 hs
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Footer Tagline */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: "#4B5563" }}>
          Canchas · Reservas online · Señas · Turnos fijos
        </span>
        <span style={{ fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 800, color: COLORS.primary }}>
          Gestión de Complejos
        </span>
      </div>
    </AbsoluteFill>
  );
};
