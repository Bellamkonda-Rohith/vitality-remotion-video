import React from "react";
import { COLORS } from "../styles/tokens";

interface FigmaBoxProps {
  children: React.ReactNode;
  color?: string;
  padding?: number;
  label?: string;
}

export const FigmaBox: React.FC<FigmaBoxProps> = ({
  children,
  color = COLORS.primaryBlue,
  padding = 24,
  label,
}) => {
  const handleStyle: React.CSSProperties = {
    position: "absolute",
    width: 10,
    height: 10,
    background: "#FFFFFF",
    border: `2px solid ${color}`,
  };

  return (
    <div
      style={{
        position: "relative",
        border: `2px solid ${color}`,
        padding,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {label && (
        <div
          style={{
            position: "absolute",
            top: -28,
            left: 0,
            background: color,
            color: "#FFFFFF",
            fontSize: 13,
            fontWeight: 700,
            padding: "3px 10px",
            borderRadius: 4,
          }}
        >
          {label}
        </div>
      )}
      <div style={{ ...handleStyle, top: -6, left: -6 }} />
      <div style={{ ...handleStyle, top: -6, right: -6 }} />
      <div style={{ ...handleStyle, bottom: -6, left: -6 }} />
      <div style={{ ...handleStyle, bottom: -6, right: -6 }} />
      {children}
    </div>
  );
};
