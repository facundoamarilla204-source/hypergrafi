import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { IDE_COLORS, IDE_FONTS, IDE_SPRING } from "../theme/tokens";

type Token = {
  text: string;
  color: string;
  italic?: boolean;
};

const KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "function",
  "return",
  "if",
  "else",
  "for",
  "in",
  "of",
  "while",
  "import",
  "from",
  "export",
  "default",
  "def",
  "class",
  "record",
  "interface",
  "extends",
  "implements",
  "public",
  "private",
  "protected",
  "static",
  "final",
  "void",
  "new",
  "this",
  "super",
  "throw",
  "throws",
  "try",
  "catch",
  "async",
  "await",
  "SELECT",
  "FROM",
  "WHERE",
  "AS",
  "JOIN",
  "ON",
  "ORDER",
  "BY",
  "true",
  "false",
  "True",
  "False",
  "None",
  "null",
  "undefined",
]);

const TYPES = new Set([
  "string",
  "number",
  "boolean",
  "int",
  "long",
  "double",
  "float",
  "char",
  "String",
  "Integer",
  "Object",
  "Objects",
  "Random",
  "List",
  "Array",
  "System",
  "Promise",
  "React",
  "FC",
  "display",
  "grid",
  "flex",
  "place-items",
  "center",
]);

function tokenizeLine(line: string): Token[] {
  const commentMatch = line.match(/(\/\/.*|#.*|--\s.*)$/);
  const codePart = commentMatch ? line.slice(0, commentMatch.index) : line;
  const commentPart = commentMatch ? commentMatch[0] : null;

  const tokens: Token[] = [];
  const regex =
    /("(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`|\b\d+(?:\.\d+)?(?:%|px|rem|em|dvh|vh|vw|ch|fr|deg|s|ms)?|\b[A-Za-z_][A-Za-z0-9_-]*\b(?=\s*\()|\b[A-Za-z_][A-Za-z0-9_-]*\b|[{}()[\].,:;+\-/*=<>!&|%]+|\s+|.)/g;

  let match: RegExpExecArray | null;
  while ((match = regex.exec(codePart)) !== null) {
    const text = match[0];
    if (/^\s+$/.test(text)) {
      tokens.push({ text, color: IDE_COLORS.synDefault });
    } else if (
      text.startsWith('"') ||
      text.startsWith("'") ||
      text.startsWith("`")
    ) {
      tokens.push({ text, color: IDE_COLORS.synString });
    } else if (/^\d/.test(text)) {
      tokens.push({ text, color: IDE_COLORS.synNumber });
    } else if (KEYWORDS.has(text)) {
      tokens.push({ text, color: IDE_COLORS.synKeyword });
    } else if (TYPES.has(text)) {
      tokens.push({ text, color: IDE_COLORS.synType });
    } else if (
      /^[A-Za-z_][A-Za-z0-9_-]*$/.test(text) &&
      codePart.slice(match.index + text.length).trimStart().startsWith("(")
    ) {
      tokens.push({ text, color: IDE_COLORS.synFunction });
    } else if (/^[{}()[\].,:;+-/*=<>!&|]+$/.test(text)) {
      tokens.push({ text, color: IDE_COLORS.synOperator });
    } else {
      tokens.push({ text, color: IDE_COLORS.synDefault });
    }
  }

  if (commentPart) {
    tokens.push({
      text: commentPart,
      color: IDE_COLORS.synComment,
      italic: true,
    });
  }

  return tokens;
}

export type CodeCardProps = {
  filename?: string;
  lines: string[];
  activeLines?: number[];
  dimInactive?: boolean;
  fontSize?: number;
  enterAtFrame?: number;
};

export const CodeCard: React.FC<CodeCardProps> = ({
  filename = "main.py",
  lines,
  activeLines = [],
  dimInactive = true,
  fontSize = 30,
  enterAtFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: Math.max(0, frame - enterAtFrame),
    fps,
    config: IDE_SPRING.snappy,
  });

  const translateY = interpolate(enterProgress, [0, 1], [28, 0]);
  const opacity = interpolate(enterProgress, [0, 0.5, 1], [0, 0.85, 1]);
  const hasActive = activeLines.length > 0;

  return (
    <div
      style={{
        backgroundColor: IDE_COLORS.surface,
        border: `1.5px solid ${IDE_COLORS.border}`,
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      {/* Window chrome with classic 3 dots */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 26px",
          backgroundColor: IDE_COLORS.surfaceElevated,
          borderBottom: `1px solid ${IDE_COLORS.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: IDE_COLORS.trafficRed,
            }}
          />
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: IDE_COLORS.trafficYellow,
            }}
          />
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: IDE_COLORS.trafficGreen,
            }}
          />
        </div>

        <span
          style={{
            fontFamily: IDE_FONTS.mono,
            fontSize: 22,
            fontWeight: 500,
            color: IDE_COLORS.textSecondary,
          }}
        >
          {filename}
        </span>

        <div style={{ width: 62 }} />
      </div>

      {/* Code lines */}
      <div
        style={{
          padding: "26px 0",
          display: "flex",
          flexDirection: "column",
          fontFamily: IDE_FONTS.mono,
          fontSize,
          lineHeight: 1.55,
        }}
      >
        {lines.map((line, idx) => {
          const lineNumber = idx + 1;
          const isActive = activeLines.includes(lineNumber);
          const lineOpacity = hasActive && dimInactive && !isActive ? 0.36 : 1;

          return (
            <div
              key={lineNumber}
              style={{
                display: "flex",
                alignItems: "flex-start",
                padding: "4px 28px 4px 22px",
                backgroundColor: isActive ? IDE_COLORS.accentSoft : "transparent",
                borderLeft: isActive
                  ? `4px solid ${IDE_COLORS.accent}`
                  : "4px solid transparent",
                opacity: lineOpacity,
              }}
            >
              <span
                style={{
                  width: 52,
                  flexShrink: 0,
                  userSelect: "none",
                  textAlign: "right",
                  paddingRight: 22,
                  color: isActive ? IDE_COLORS.accent : IDE_COLORS.textMuted,
                  fontWeight: isActive ? 700 : 400,
                }}
              >
                {lineNumber}
              </span>
              <span
                style={{
                  flex: 1,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {line.length === 0
                  ? " "
                  : tokenizeLine(line).map((tok, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          color: tok.color,
                          fontStyle: tok.italic ? "italic" : "normal",
                        }}
                      >
                        {tok.text}
                      </span>
                    ))}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
