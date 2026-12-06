import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../../../components/branding";
import { ADMIN_NAV } from "./mockData";

export const SceneHeader: React.FC<{
  badge: string;
  title: React.ReactNode;
  badgeBg?: string;
}> = ({ badge, title, badgeBg = "#FFFFFF" }) => {
  return (
    <div>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "9px 20px",
          borderRadius: 999,
          backgroundColor: badgeBg,
          border: `2px solid ${COLORS.border}`,
          fontFamily: FONT_BODY,
          fontSize: 23,
          fontWeight: 600,
          color: COLORS.primary,
          letterSpacing: "0.05em",
        }}
      >
        <span
          style={{
            width: 11,
            height: 11,
            borderRadius: 99,
            backgroundColor: COLORS.primary,
          }}
        />
        <span>{badge}</span>
      </div>
      <h2
        style={{
          margin: "12px 0 0 0",
          fontFamily: FONT_DISPLAY,
          fontSize: 52,
          fontWeight: 800,
          lineHeight: 1.08,
          color: COLORS.text,
          letterSpacing: "-0.025em",
        }}
      >
        {title}
      </h2>
    </div>
  );
};

export const DesktopWindow: React.FC<{
  activeNavIndex: number;
  complexName?: string;
  rightBadge?: string;
  cameraZoom?: number;
  children: React.ReactNode;
}> = ({
  activeNavIndex,
  complexName = "Complejo Norte",
  rightBadge = "Sistema de gestión",
  cameraZoom = 1,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 145 } });

  return (
    <div
      style={{
        width: "100%",
        flex: 1,
        marginTop: 20,
        borderRadius: 30,
        backgroundColor: "#FFFFFF",
        border: `2px solid ${COLORS.border}`,
        boxShadow: "0 28px 72px rgba(124, 58, 237, 0.12)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        opacity: enter,
        transform: `scale(${interpolate(enter, [0, 1], [0.95, 1]) * cameraZoom})`,
      }}
    >
      {/* Topbar */}
      <div
        style={{
          height: 66,
          padding: "0 24px",
          borderBottom: "2px solid #F3F4F6",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              backgroundColor: COLORS.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontFamily: FONT_DISPLAY,
              fontSize: 18,
              fontWeight: 800,
            }}
          >
            C
          </div>
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 23,
              fontWeight: 800,
              color: COLORS.text,
            }}
          >
            ComplejoPanel
          </span>
          <span
            style={{
              marginLeft: 6,
              padding: "5px 14px",
              borderRadius: 10,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
              fontFamily: FONT_BODY,
              fontSize: 18,
              fontWeight: 600,
              color: COLORS.primary,
            }}
          >
            {complexName} ▾
          </span>
        </div>
        <span
          style={{
            padding: "5px 14px",
            borderRadius: 999,
            backgroundColor: "#FAFAFE",
            border: "1.5px solid #EDE9FE",
            color: "#4B5563",
            fontFamily: FONT_BODY,
            fontSize: 17,
            fontWeight: 600,
          }}
        >
          {rightBadge}
        </span>
      </div>

      {/* Body with Sidebar */}
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <aside
          style={{
            width: 182,
            backgroundColor: "#FAFAFE",
            borderRight: "2px solid #F3F4F6",
            padding: "18px 12px",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {ADMIN_NAV.map((item, idx) => {
            const active = idx === activeNavIndex;
            return (
              <div
                key={item}
                style={{
                  padding: "11px 14px",
                  borderRadius: 13,
                  fontFamily: FONT_BODY,
                  fontSize: 19,
                  fontWeight: 600,
                  backgroundColor: active ? COLORS.primary : "transparent",
                  color: active ? "#FFFFFF" : "#4B5563",
                  boxShadow: active ? "0 8px 20px rgba(124, 58, 237, 0.22)" : "none",
                }}
              >
                {item}
              </div>
            );
          })}
        </aside>

        <main
          style={{
            flex: 1,
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            minWidth: 0,
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export const MobilePhoneFrame: React.FC<{
  url: string;
  children: React.ReactNode;
  scale?: number;
}> = ({ url, children, scale = 1 }) => {
  return (
    <div
      style={{
        width: 540,
        borderRadius: 46,
        backgroundColor: "#111111",
        padding: 14,
        boxShadow: "0 34px 80px rgba(17, 17, 17, 0.22)",
        transform: `scale(${scale})`,
        transformOrigin: "center top",
      }}
    >
      <div
        style={{
          width: "100%",
          borderRadius: 34,
          backgroundColor: "#FFFFFF",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Status bar + dynamic island */}
        <div
          style={{
            height: 44,
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "#FAFAFE",
            fontFamily: FONT_BODY,
            fontSize: 16,
            fontWeight: 600,
            color: COLORS.text,
          }}
        >
          <span>18:40</span>
          <div
            style={{
              width: 96,
              height: 20,
              borderRadius: 99,
              backgroundColor: "#111111",
            }}
          />
          <span>5G · 94%</span>
        </div>

        {/* Public Link URL Bar */}
        <div
          style={{
            padding: "8px 18px 12px 18px",
            backgroundColor: "#FAFAFE",
            borderBottom: "1.5px solid #EDE9FE",
          }}
        >
          <div
            style={{
              padding: "9px 16px",
              borderRadius: 14,
              backgroundColor: "#FFFFFF",
              border: `1.5px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: FONT_BODY,
              fontSize: 18,
              fontWeight: 600,
              color: COLORS.primary,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 99,
                backgroundColor: "#10B981",
                flexShrink: 0,
              }}
            />
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {url}
            </span>
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            padding: "18px 20px 22px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export const StatusBadge: React.FC<{
  label: string;
  tone: "purple" | "green" | "amber" | "red" | "neutral";
}> = ({ label, tone }) => {
  const palette = {
    purple: { bg: "#F5F3FF", border: "#DDD6FE", text: "#7C3AED" },
    green: { bg: "#ECFDF5", border: "#A7F3D0", text: "#047857" },
    amber: { bg: "#FFFBEB", border: "#FDE68A", text: "#B45309" },
    red: { bg: "#FEF2F2", border: "#FECACA", text: "#B91C1C" },
    neutral: { bg: "#F3F4F6", border: "#E5E7EB", text: "#374151" },
  }[tone];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "5px 12px",
        borderRadius: 999,
        backgroundColor: palette.bg,
        border: `1.5px solid ${palette.border}`,
        color: palette.text,
        fontFamily: FONT_BODY,
        fontSize: 16,
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
};
