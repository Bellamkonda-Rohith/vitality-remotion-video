import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS, SPRING_CONFIGS } from "../styles/tokens";
import { FONT_SANS, FONT_SERIF } from "../styles/fonts";
import { VitalityOrb } from "../components/VitalityOrb";

export const Scene01: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  // Blue cursor snaps in and clicks "+ New Routine" around frame 10
  const cursorX = interpolate(frame, [0, 10], [260, 0], { extrapolateRight: "clamp" });
  const cursorY = interpolate(frame, [0, 10], [200, 0], { extrapolateRight: "clamp" });
  const pillScale = frame >= 10 && frame < 18 ? interpolate(frame, [10, 13, 18], [1, 0.9, 1]) : 1;

  // Whip-zoom into Vitality Orb assembling from wireframe -> glossy sphere
  const orbSpring = spring({ frame: Math.max(0, frame - 16), fps, config: SPRING_CONFIGS.snappy });
  const assemble = interpolate(frame, [16, 36], [0.15, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const textSpring = spring({ frame: Math.max(0, frame - 24), fps, config: SPRING_CONFIGS.smooth });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: COLORS.lightCanvas,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isVertical ? "0 64px 120px" : "0 140px",
        gap: isVertical ? 44 : 36,
      }}
    >
      {/* Floating UI Pill + Cursor */}
      <div
        style={{
          position: "relative",
          transform: `scale(${pillScale})`,
          background: COLORS.cardSurface,
          border: `1px solid ${COLORS.borderSubtle}`,
          boxShadow: SHADOWS.card,
          borderRadius: 999,
          padding: "16px 36px",
          fontFamily: FONT_SANS,
          fontSize: isVertical ? 32 : 28,
          fontWeight: 700,
          color: COLORS.primaryBlue,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span>+ New Routine</span>
        {/* Cursor */}
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          style={{
            position: "absolute",
            right: -18,
            bottom: -22,
            transform: `translate(${cursorX}px, ${cursorY}px)`,
            filter: frame < 10 ? "blur(2px)" : "none",
          }}
        >
          <path d="M4 2L20 11L12 13L9 21L4 2Z" fill={COLORS.primaryBlue} stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Vitality Orb */}
      <div style={{ transform: `scale(${0.4 + 0.6 * orbSpring})` }}>
        <VitalityOrb size={isVertical ? 220 : 190} assemble={assemble} />
      </div>

      {/* Kinetic Headline */}
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: isVertical ? 68 : 76,
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: "-0.03em",
          color: COLORS.ink,
          textAlign: "center",
          opacity: textSpring,
          transform: `translateY(${(1 - textSpring) * 28}px)`,
        }}
      >
        Expensive creams won’t fix a{" "}
        <span
          style={{
            fontFamily: FONT_SERIF,
            fontStyle: "italic",
            fontWeight: 400,
            color: COLORS.primaryBlue,
          }}
        >
          tired system.
        </span>
      </div>
    </div>
  );
};
