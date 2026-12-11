import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS, SPRING_CONFIGS } from "../styles/tokens";
import { FONT_SANS, FONT_SERIF } from "../styles/fonts";
import { VitalityOrb } from "../components/VitalityOrb";
import { FigmaBox } from "../components/FigmaBox";

export const Scene02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const alertMix = interpolate(frame, [20, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pop1 = spring({ frame: Math.max(0, frame - 42), fps, config: SPRING_CONFIGS.punch });
  const pop2 = spring({ frame: Math.max(0, frame - 68), fps, config: SPRING_CONFIGS.punch });
  const stepperSpring = spring({ frame: Math.max(0, frame - 95), fps, config: SPRING_CONFIGS.smooth });

  const boxColor = alertMix > 0.45 ? COLORS.alertRed : COLORS.primaryBlue;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: COLORS.lightCanvas,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: isVertical ? "80px 64px 200px" : "60px 120px 110px",
        gap: isVertical ? 48 : 40,
      }}
    >
      {/* Subtle alert-red wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 45%, ${COLORS.alertWash} 0%, transparent 72%)`,
          opacity: alertMix,
          pointerEvents: "none",
        }}
      />

      {/* Asymmetric Split */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: isVertical ? 44 : 80,
          width: "100%",
          maxWidth: 1440,
        }}
      >
        <FigmaBox color={boxColor} padding={28} label={alertMix > 0.45 ? "System Stress" : "Vitality Core"}>
          <VitalityOrb size={isVertical ? 170 : 180} alert={alertMix > 0.45} />
        </FigmaBox>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: isVertical ? "center" : "flex-start" }}>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: isVertical ? 60 : 66,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: COLORS.ink,
              textAlign: isVertical ? "center" : "left",
            }}
          >
            What’s actually{" "}
            <span style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontWeight: 400, color: COLORS.alertRed }}>
              breaking?
            </span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: isVertical ? "center" : "flex-start" }}>
            <div
              style={{
                background: COLORS.cardSurface,
                border: `2px solid ${COLORS.alertRed}`,
                color: COLORS.alertRed,
                borderRadius: 999,
                padding: "12px 24px",
                fontFamily: FONT_SANS,
                fontSize: isVertical ? 28 : 24,
                fontWeight: 700,
                boxShadow: SHADOWS.card,
                transform: `scale(${pop1})`,
                opacity: pop1,
              }}
            >
              Sugar Spikes &amp; Junk
            </div>
            <div
              style={{
                background: COLORS.cardSurface,
                border: `2px solid ${COLORS.alertRed}`,
                color: COLORS.alertRed,
                borderRadius: 999,
                padding: "12px 24px",
                fontFamily: FONT_SANS,
                fontSize: isVertical ? 28 : 24,
                fontWeight: 700,
                boxShadow: SHADOWS.card,
                transform: `scale(${pop2})`,
                opacity: pop2,
              }}
            >
              Dehydration &amp; Sitting
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Skipped-Step UI */}
      <div
        style={{
          position: "relative",
          background: COLORS.cardSurface,
          border: `1px solid ${COLORS.borderSubtle}`,
          boxShadow: SHADOWS.card,
          borderRadius: 24,
          padding: isVertical ? "26px 28px" : "24px 42px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          opacity: stepperSpring,
          transform: `translateY(${(1 - stepperSpring) * 24}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: isVertical ? 14 : 24,
            fontFamily: FONT_SANS,
            fontSize: isVertical ? 26 : 26,
            fontWeight: 700,
            color: COLORS.ink,
          }}
        >
          <span>Quick Fix</span>
          <span style={{ color: COLORS.inkMuted }}>→</span>
          <span>Serum</span>
          <span style={{ color: COLORS.inkMuted }}>→</span>
          <span>Output</span>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          <span
            style={{
              background: COLORS.alertWash,
              color: COLORS.alertRed,
              padding: "6px 16px",
              borderRadius: 999,
              fontFamily: FONT_SANS,
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            No Fuel
          </span>
          <span
            style={{
              background: COLORS.alertWash,
              color: COLORS.alertRed,
              padding: "6px 16px",
              borderRadius: 999,
              fontFamily: FONT_SANS,
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            No Flow
          </span>
        </div>
      </div>
    </div>
  );
};
