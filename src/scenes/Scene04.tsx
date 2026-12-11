import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS, SPRING_CONFIGS } from "../styles/tokens";
import { FONT_SANS } from "../styles/fonts";
import { FigmaBox } from "../components/FigmaBox";
import { VitalityOrb } from "../components/VitalityOrb";

const WHEEL_WORDS = ["Strength", "Blood Flow", "Posture", "Oxygen", "Sweat-Cleanse", "Metabolism"];

const TRACKER_ROWS = [
  { title: "3x/wk Resistance", tag: "Muscle & Tone" },
  { title: "30m Daily Brisk Walk", tag: "Circulation & Fat Loss" },
  { title: "Post-Sweat Face Rinse", tag: "Clear Pores" },
];

export const Scene04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const isVertical = height > width;
  const trackerAt = Math.floor(durationInFrames * 0.42);

  // Part A = Figma Wheel | Part B = Minimalist Timeline Tracker UI
  const trackerMode = spring({ frame: Math.max(0, frame - trackerAt), fps, config: SPRING_CONFIGS.snappy });
  const activeIdx = Math.min(WHEEL_WORDS.length - 1, Math.floor(interpolate(frame, [0, trackerAt - 10], [0, WHEEL_WORDS.length - 0.01])));

  return (
    <div style={{ position: "absolute", inset: 0, background: COLORS.lightCanvas, overflow: "hidden" }}>
      {/* Part A: Figma Bounding-Box Wheel (frames 0..210) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          opacity: 1 - trackerMode,
          paddingBottom: isVertical ? 120 : 60,
        }}
      >
        {WHEEL_WORDS.map((word, idx) => {
          const dist = Math.abs(idx - activeIdx);
          const isCenter = idx === activeIdx;
          const inner = (
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: isVertical ? 64 : 72,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: isCenter ? COLORS.ink : COLORS.inkMuted,
                opacity: isCenter ? 1 : Math.max(0.18, 0.55 - dist * 0.18),
                filter: isCenter ? "none" : `blur(${Math.min(8, dist * 3)}px)`,
                padding: isCenter ? "6px 24px" : "4px 24px",
              }}
            >
              {word}
            </div>
          );
          return isCenter ? (
            <FigmaBox key={word} color={COLORS.primaryBlue} padding={10} label="Active Flow">
              {inner}
            </FigmaBox>
          ) : (
            <div key={word}>{inner}</div>
          );
        })}
      </div>

      {/* Part B: Minimalist Timeline Tracker UI (frames 210..480) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: COLORS.lightCanvas,
          transform: `translateY(${(1 - trackerMode) * 100}%)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: isVertical ? "90px 56px 190px" : "60px 140px 100px",
          gap: 32,
        }}
      >
        {/* Top Navy Header Bar */}
        <div
          style={{
            width: "100%",
            maxWidth: 1200,
            background: COLORS.deepNavy,
            borderRadius: 22,
            padding: "20px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <VitalityOrb size={58} />
            <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 700, color: COLORS.white }}>
              Daily Movement Timeline
            </span>
          </div>
          <div
            style={{
              background: COLORS.primaryBlue,
              color: COLORS.white,
              fontFamily: FONT_SANS,
              fontSize: 22,
              fontWeight: 800,
              padding: "8px 22px",
              borderRadius: 999,
            }}
          >
            02 · FLOW
          </div>
        </div>

        {/* 3 Animated Timeline Rows */}
        <div style={{ width: "100%", maxWidth: 1200, display: "flex", flexDirection: "column", gap: 22 }}>
          {TRACKER_ROWS.map((row, idx) => {
            const rowSpr = spring({ frame: Math.max(0, frame - (trackerAt + 25 + idx * 38)), fps, config: SPRING_CONFIGS.snappy });
            const keyframeX = interpolate(rowSpr, [0, 1], [0, 100]);
            return (
              <div
                key={row.title}
                style={{
                  background: COLORS.cardSurface,
                  border: `1px solid ${COLORS.borderSubtle}`,
                  boxShadow: SHADOWS.card,
                  borderRadius: 22,
                  padding: isVertical ? "24px 28px" : "26px 36px",
                  display: "flex",
                  flexDirection: isVertical ? "column" : "row",
                  alignItems: isVertical ? "flex-start" : "center",
                  justifyContent: "space-between",
                  gap: 18,
                  opacity: rowSpr,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800, color: COLORS.ink }}>
                    {row.title}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 600, color: COLORS.primaryBlue }}>
                    {row.tag}
                  </div>
                </div>

                {/* Keyframe Diamond Track */}
                <div
                  style={{
                    position: "relative",
                    width: isVertical ? "100%" : 380,
                    height: 14,
                    background: COLORS.periwinkleTint,
                    borderRadius: 999,
                  }}
                >
                  <div
                    style={{
                      width: `${keyframeX}%`,
                      height: "100%",
                      background: COLORS.primaryBlue,
                      borderRadius: 999,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: `calc(${keyframeX}% - 10px)`,
                      top: -3,
                      width: 20,
                      height: 20,
                      background: COLORS.primaryBlue,
                      border: "3px solid #FFFFFF",
                      transform: "rotate(45deg)",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
