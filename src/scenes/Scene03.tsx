import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS, SPRING_CONFIGS } from "../styles/tokens";
import { FONT_SANS } from "../styles/fonts";
import { VitalityOrb } from "../components/VitalityOrb";

const DIAL_ITEMS = [
  { label: "Protein", sub: "Hair Keratin" },
  { label: "Millets & Fiber", sub: "Clear Skin" },
  { label: "Fats & Zinc", sub: "Scalp Strength" },
  { label: "3L Water", sub: "Cellular Flush" },
];

const PLATES = [
  { tag: "PLATE 01 · PROTEIN", title: "Eggs, Paneer & Lentils", desc: "Builds muscle & hair keratin" },
  { tag: "PLATE 02 · COMPLEX CARBS", title: "Millets & Whole Fiber", desc: "Prevents sugar spikes & acne" },
  { tag: "PLATE 03 · HYDRATION", title: "3L Water + Electrolytes", desc: "Flushes toxins for clear skin" },
];

export const Scene03: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const isVertical = height > width;
  const wipeAt = Math.floor(durationInFrames * 0.42);

  // Part A = Dotted Arc Dial | Part B = Navy Wipe Bar & Horizontal Strip
  const wipeProgress = spring({ frame: Math.max(0, frame - wipeAt), fps, config: SPRING_CONFIGS.snappy });
  const arcRotation = interpolate(frame, [0, wipeAt], [-18, 18], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: COLORS.cardSurface,
        overflow: "hidden",
      }}
    >
      {/* Part A: Curved Dotted Arc Dial (frames 0..180) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: isVertical ? "80px 56px 200px" : "60px 120px 100px",
          gap: isVertical ? 44 : 34,
          opacity: 1 - wipeProgress,
        }}
      >
        {/* Semicircular Dotted Track */}
        <svg
          width={isVertical ? 820 : 960}
          height={isVertical ? 280 : 300}
          viewBox="0 0 900 300"
          style={{ transform: `rotate(${arcRotation * 0.18}deg)` }}
        >
          <path
            d="M 70 270 A 380 380 0 0 1 830 270"
            fill="none"
            stroke={COLORS.primaryBlue}
            strokeWidth="4"
            strokeDasharray="8 14"
            opacity="0.45"
          />
          <circle cx="450" cy="240" r="14" fill={COLORS.primaryBlue} />
        </svg>

        <div style={{ marginTop: isVertical ? -150 : -170 }}>
          <VitalityOrb size={130} />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isVertical ? "1fr 1fr" : "repeat(4, 1fr)",
            gap: 20,
            width: "100%",
            maxWidth: 1320,
          }}
        >
          {DIAL_ITEMS.map((item, idx) => {
            const active = frame > idx * 38 + 15;
            return (
              <div
                key={item.label}
                style={{
                  background: active ? COLORS.primaryBlue : COLORS.cardSurface,
                  color: active ? COLORS.white : COLORS.ink,
                  border: `2px solid ${active ? COLORS.primaryBlue : COLORS.alertRed}`,
                  borderRadius: 20,
                  padding: "22px 20px",
                  boxShadow: SHADOWS.card,
                  textAlign: "center",
                  fontFamily: FONT_SANS,
                }}
              >
                <div style={{ fontSize: 28, fontWeight: 800 }}>{item.label}</div>
                <div style={{ fontSize: 20, fontWeight: 600, opacity: 0.85, marginTop: 4 }}>{item.sub}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Part B: Deep Navy Wipe Bar & 3-Card Horizontal Strip (frames 180..480) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: COLORS.lightCanvas,
          transform: `translateX(${(1 - wipeProgress) * 100}%)`,
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          padding: isVertical ? "120px 56px 200px" : "60px 110px 100px",
          gap: 32,
        }}
      >
        {/* Deep Navy Accent Bar */}
        <div
          style={{
            background: COLORS.deepNavy,
            borderRadius: 24,
            padding: isVertical ? "20px 36px" : "44px 36px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
          }}
        >
          <VitalityOrb size={86} />
          <div
            style={{
              background: COLORS.primaryBlue,
              color: COLORS.white,
              fontFamily: FONT_SANS,
              fontSize: 24,
              fontWeight: 800,
              padding: "8px 22px",
              borderRadius: 999,
            }}
          >
            01 · FUEL
          </div>
        </div>

        {/* 3-Card Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isVertical ? "1fr" : "repeat(3, 1fr)",
            gap: 24,
            flex: 1,
            width: "100%",
            maxWidth: 1280,
          }}
        >
          {PLATES.map((p, idx) => {
            const cardSpr = spring({ frame: Math.max(0, frame - (wipeAt + 20 + idx * 24)), fps, config: SPRING_CONFIGS.snappy });
            return (
              <div
                key={p.tag}
                style={{
                  background: COLORS.cardSurface,
                  border: `1px solid ${COLORS.borderSubtle}`,
                  boxShadow: SHADOWS.card,
                  borderRadius: 24,
                  padding: isVertical ? "24px 28px" : "34px 28px",
                  fontFamily: FONT_SANS,
                  opacity: cardSpr,
                  transform: `translateY(${(1 - cardSpr) * 26}px)`,
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.primaryBlue, letterSpacing: "0.08em" }}>
                  {p.tag}
                </div>
                <div style={{ fontSize: isVertical ? 32 : 30, fontWeight: 800, color: COLORS.ink, marginTop: 10 }}>
                  {p.title}
                </div>
                <div style={{ fontSize: 22, fontWeight: 500, color: COLORS.inkMuted, marginTop: 8 }}>{p.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
