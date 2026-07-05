"use client";

import { motion } from "framer-motion";

type CircleOrnamentProps = {
  size?: number;
  color?: string;
  className?: string;
};

// Decorative circular ornament: a dashed outer ring and a solid middle ring
// spinning in opposite directions around an inner disc that gently pulses.
export default function CircleOrnament({
  size = 110,
  color = "#D92F20",
  className = "",
}: CircleOrnamentProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none relative ${className}`}
      style={{ width: size, height: size }}
    >
      {/* outer dashed ring — slow spin */}
      <motion.svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
      >
        <circle
          cx="50"
          cy="50"
          r="47"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeDasharray="5 9"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* middle arc ring — counter spin */}
      <motion.svg
        className="absolute inset-[16%] w-[68%] h-[68%]"
        viewBox="0 0 100 100"
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeDasharray="120 90"
          strokeLinecap="round"
          opacity="0.55"
        />
      </motion.svg>

      {/* inner disc — gentle breathing pulse */}
      <motion.div
        className="absolute inset-[36%] rounded-full"
        style={{ backgroundColor: color, opacity: 0.22 }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
      />
    </div>
  );
}
