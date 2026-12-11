import React from "react";
import { COLORS, SHADOWS } from "../styles/tokens";

interface VitalityOrbProps {
  size?: number;
  assemble?: number; // 0 = wireframe triangles, 1 = glossy faceted orb
  alert?: boolean;
  glow?: boolean;
  rotationDeg?: number;
}

export const VitalityOrb: React.FC<VitalityOrbProps> = ({
  size = 180,
  assemble = 1,
  alert = false,
  glow = false,
  rotationDeg = 0,
}) => {
  const primary = alert ? COLORS.alertRed : COLORS.primaryBlue;
  const dark = alert ? "#991B1B" : COLORS.deepNavy;
  const light = alert ? "#FCA5A5" : "#93C5FD";

  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        filter: glow ? `drop-shadow(${SHADOWS.blueGlow})` : "drop-shadow(0 18px 34px rgba(46, 91, 255, 0.28))",
        transform: `rotate(${rotationDeg}deg)`,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 200 200" fill="none">
        <defs>
          <radialGradient id="orbGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="32%" stopColor={light} />
            <stop offset="70%" stopColor={primary} />
            <stop offset="100%" stopColor={dark} />
          </radialGradient>
        </defs>
        {/* Solid glossy sphere */}
        <circle cx="100" cy="100" r="82" fill="url(#orbGrad)" opacity={assemble} />
        {/* Faceted geometric overlay */}
        <g stroke={assemble < 0.9 ? primary : "rgba(255,255,255,0.45)"} strokeWidth={assemble < 0.9 ? 2.5 : 1.5}>
          <polygon points="100,18 168,68 100,100" fill="rgba(255,255,255,0.14)" fillOpacity={assemble} />
          <polygon points="100,18 32,68 100,100" fill="rgba(255,255,255,0.28)" fillOpacity={assemble} />
          <polygon points="32,68 100,100 54,166" fill="rgba(46,91,255,0.18)" fillOpacity={assemble} />
          <polygon points="168,68 100,100 146,166" fill="rgba(15,23,42,0.15)" fillOpacity={assemble} />
          <polygon points="54,166 100,100 146,166" fill="rgba(15,23,42,0.22)" fillOpacity={assemble} />
        </g>
        {/* Specular highlight */}
        <ellipse cx="72" cy="60" rx="22" ry="11" transform="rotate(-28 72 60)" fill="#FFFFFF" opacity={0.65 * assemble} />
      </svg>
    </div>
  );
};
