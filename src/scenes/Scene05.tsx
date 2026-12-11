import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS, SPRING_CONFIGS } from "../styles/tokens";
import { FONT_SANS, FONT_SERIF } from "../styles/fonts";
import { VitalityOrb } from "../components/VitalityOrb";

export const Scene05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const cardSpr = spring({ frame, fps, config: SPRING_CONFIGS.smooth });
  const pct = Math.round(interpolate(frame, [20, 210], [37, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const waveOffset = interpolate(frame, [40, 240], [1200, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: COLORS.darkCanvas,
        backgroundImage: "radial-gradient(rgba(46, 91, 255, 0.22) 1.5px, transparent 1.5px)",
        backgroundSize: "34px 34px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isVertical ? "80px 56px 200px" : "60px 140px 110px",
        gap: 36,
      }}
    >
      {/* Glowing Vitality Orb */}
      <div style={{ transform: `scale(${0.8 + 0.2 * cardSpr})` }}>
        <VitalityOrb size={150} glow />
      </div>

      {/* Headline */}
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: isVertical ? 60 : 68,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          color: COLORS.white,
          textAlign: "center",
        }}
      >
        03 · Repair &amp;{" "}
        <span style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontWeight: 400, color: COLORS.primaryBlue }}>
          Consistency
        </span>
      </div>

      {/* Dark-Mode Glassmorphic Progress Card */}
      <div
        style={{
          width: "100%",
          maxWidth: 960,
          background: COLORS.darkCard,
          border: "1.5px solid rgba(46, 91, 255, 0.55)",
          boxShadow: SHADOWS.blueGlow,
          borderRadius: 28,
          padding: isVertical ? "32px 30px" : "36px 44px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
          opacity: cardSpr,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: FONT_SANS }}>
          <span style={{ fontSize: 28, fontWeight: 700, color: "#CBD5E1" }}>Daily Consistency</span>
          <span style={{ fontSize: 48, fontWeight: 800, color: COLORS.primaryBlue }}>{pct}%</span>
        </div>

        <div style={{ width: "100%", height: 16, borderRadius: 999, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
          <div
            style={{
              width: `${pct}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${COLORS.primaryBlue}, #60A5FA)`,
              borderRadius: 999,
            }}
          />
        </div>

        {/* 7–8h Deep Sleep Waveform */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
          <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 700, color: "#93C5FD" }}>
            7–8h Deep Sleep · Collagen &amp; Hormone Repair
          </div>
          <svg width="100%" height="90" viewBox="0 0 860 90" fill="none">
            <path
              d="M0 45 Q 70 10, 140 45 T 280 45 T 420 45 T 560 45 T 700 45 T 860 45"
              stroke={COLORS.primaryBlue}
              strokeWidth="5"
              strokeDasharray="1200"
              strokeDashoffset={waveOffset}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
