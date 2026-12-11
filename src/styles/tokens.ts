export const COLORS = {
  lightCanvas: "#F8FAFC",
  cardSurface: "#FFFFFF",
  borderSubtle: "#E2E8F0",
  ink: "#0F172A",
  inkMuted: "#475569",
  primaryBlue: "#2E5BFF",
  periwinkleTint: "#EEF2FF",
  deepNavy: "#1E3A8A",
  alertRed: "#EF4444",
  alertWash: "#FEE2E2",
  darkCanvas: "#000000",
  darkCard: "rgba(15, 23, 42, 0.72)",
  white: "#FFFFFF",
} as const;

export const SHADOWS = {
  card: "0 20px 50px rgba(15, 23, 42, 0.06), 0 4px 12px rgba(15, 23, 42, 0.03)",
  blueGlow: "0 0 60px rgba(46, 91, 255, 0.45)",
} as const;

export const SPRING_CONFIGS = {
  snappy: { damping: 18, stiffness: 220, mass: 0.7 },
  smooth: { damping: 22, stiffness: 140, mass: 0.9 },
  punch: { damping: 14, stiffness: 260, mass: 0.6 },
} as const;
