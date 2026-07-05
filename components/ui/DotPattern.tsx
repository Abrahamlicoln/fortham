"use client";

type DotPatternProps = {
  rows?: number;
  cols?: number;
  /** distance between dot centers, px */
  gap?: number;
  /** dot radius, px */
  radius?: number;
  color?: string;
  className?: string;
};

// Decorative animated dot grid. Dots twinkle in a staggered diagonal wave
// (CSS keyframes — far cheaper than per-dot JS animation).
export default function DotPattern({
  rows = 6,
  cols = 6,
  gap = 22,
  radius = 3,
  color = "#D92F20",
  className = "",
}: DotPatternProps) {
  const width = (cols - 1) * gap + radius * 2;
  const height = (rows - 1) * gap + radius * 2;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <circle
            key={`${r}-${c}`}
            cx={radius + c * gap}
            cy={radius + r * gap}
            r={radius}
            fill={color}
            style={{
              animation: "dot-twinkle 3.2s ease-in-out infinite",
              animationDelay: `${(r + c) * 0.18}s`,
            }}
          />
        )),
      )}
    </svg>
  );
}
