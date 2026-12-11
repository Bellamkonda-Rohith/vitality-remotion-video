import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../styles/tokens";
import { FONT_SANS } from "../styles/fonts";
import captionsData from "../data/captions.json";
import timing from "../data/timing.json";

interface WordTiming {
  word: string;
  startSec: number;
  endSec: number;
}

interface CaptionPhrase {
  startSec: number;
  endSec: number;
  words: WordTiming[];
}

export const CaptionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const isVertical = height > width;
  const s5 = timing.scenes[4];
  const s6 = timing.scenes[5];
  const darkStart = s5 ? s5.startFrame : 1260;
  const darkEnd = s6 ? s6.startFrame + Math.floor(s6.durationFrames * 0.55) : 1710;
  const isDarkMode = frame >= darkStart && frame < darkEnd;

  const active = (captionsData as CaptionPhrase[]).find(
    (p) => t >= p.startSec && t <= p.endSec
  );

  if (!active) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: isVertical ? 140 : 64,
        display: "flex",
        justifyContent: "center",
        padding: "0 48px",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: isDarkMode ? "rgba(15, 23, 42, 0.86)" : "rgba(255, 255, 255, 0.94)",
          border: `1.5px solid ${isDarkMode ? "rgba(46, 91, 255, 0.65)" : COLORS.borderSubtle}`,
          boxShadow: "0 14px 34px rgba(15, 23, 42, 0.14)",
          borderRadius: 18,
          padding: isVertical ? "14px 26px" : "12px 28px",
          maxWidth: isVertical ? 940 : 1200,
          textAlign: "center",
          fontFamily: FONT_SANS,
          fontSize: isVertical ? 36 : 32,
          fontWeight: 700,
          lineHeight: 1.3,
          letterSpacing: "-0.02em",
        }}
      >
        {active.words.map((w, idx) => {
          const isCurrent = t >= w.startSec && t <= w.endSec;
          return (
            <span
              key={idx}
              style={{
                color: isCurrent
                  ? COLORS.primaryBlue
                  : isDarkMode
                    ? COLORS.white
                    : COLORS.ink,
                marginRight: idx < active.words.length - 1 ? 8 : 0,
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
