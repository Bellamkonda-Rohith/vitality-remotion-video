import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS, SPRING_CONFIGS } from "../styles/tokens";
import { FONT_SANS, FONT_SERIF } from "../styles/fonts";
import { VitalityOrb } from "../components/VitalityOrb";

const SUMMARY = [
  { label: "01 · Fuel", detail: "Protein + Fiber + 3L Water" },
  { label: "02 · Flow", detail: "3x Lifting + 30m Walk" },
  { label: "03 · Repair", detail: "7–8h Deep Sleep" },
];

export const Scene06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  // 0..120 = Dark-Mode 3D Point-Cloud Sphere + Floating Glass Cards
  // 120..210 = Flash-cut back to Crisp Off-White #F8FAFC with Vitality Orb
  const isLightFinale = frame >= 120;
  const finaleSpr = spring({ frame: Math.max(0, frame - 120), fps, config: SPRING_CONFIGS.snappy });

  // Deterministic 3D point-cloud sphere dots
  const points = Array.from({ length: 110 }, (_, i) => {
    const lat = Math.acos(1 - 2 * ((i + 0.5) / 110));
    const lon = Math.PI * (1 + Math.sqrt(5)) * i + frame * 0.04;
    const R = isVertical ? 210 : 220;
    const x = R * Math.sin(lat) * Math.cos(lon);
    const y = R * Math.cos(lat);
    const z = Math.sin(lat) * Math.sin(lon);
    return { x, y, z, i };
  });

  if (isLightFinale) {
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
          gap: 32,
        }}
      >
        <div style={{ transform: `scale(${0.7 + 0.3 * finaleSpr})` }}>
          <VitalityOrb size={isVertical ? 200 : 180} />
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: isVertical ? 68 : 78,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: COLORS.ink,
            textAlign: "center",
            opacity: finaleSpr,
          }}
        >
          Your turn to{" "}
          <span style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontWeight: 400, color: COLORS.primaryBlue }}>
            rebuild.
          </span>
        </div>

        <div
          style={{
            background: COLORS.primaryBlue,
            color: COLORS.white,
            fontFamily: FONT_SANS,
            fontSize: isVertical ? 30 : 28,
            fontWeight: 700,
            padding: "16px 38px",
            borderRadius: 999,
            boxShadow: SHADOWS.card,
            opacity: finaleSpr,
          }}
        >
          Save this blueprint · Start today
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: COLORS.darkCanvas,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isVertical ? "80px 56px 200px" : "60px 120px 110px",
        gap: 36,
        overflow: "hidden",
      }}
    >
      {/* 3D Point-Cloud Sphere */}
      <svg width="520" height="460" viewBox="-260 -230 520 460" style={{ transform: `translateY(${interpolate(frame, [0, 30], [100, 0], { extrapolateRight: "clamp" })}px)` }}>
        {points.map((p) => (
          <circle
            key={p.i}
            cx={p.x}
            cy={p.y}
            r={2.5 + (p.z + 1) * 2.2}
            fill={p.i % 4 === 0 ? COLORS.white : COLORS.primaryBlue}
            opacity={0.2 + (p.z + 1) * 0.4}
          />
        ))}
      </svg>

      {/* 3 Floating Dark-Glass Habit Summary Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isVertical ? "1fr" : "repeat(3, 1fr)",
          gap: 20,
          width: "100%",
          maxWidth: 1180,
        }}
      >
        {SUMMARY.map((item, idx) => {
          const spr = spring({ frame: Math.max(0, frame - idx * 14), fps, config: SPRING_CONFIGS.snappy });
          return (
            <div
              key={item.label}
              style={{
                background: COLORS.darkCard,
                border: "1.5px solid rgba(46, 91, 255, 0.5)",
                borderRadius: 22,
                padding: "24px 28px",
                fontFamily: FONT_SANS,
                opacity: spr,
                transform: `translateY(${(1 - spr) * 24}px)`,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.primaryBlue }}>{item.label}</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: COLORS.white, marginTop: 6 }}>{item.detail}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
