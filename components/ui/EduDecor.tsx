"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Educational line icons used as large, faded background decorations
export const GraduationCap = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
    <path d="M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5" />
    <path d="M22 10v6" />
  </svg>
);
export const Books = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
    <path d="M9 6h7M9 10h7" />
  </svg>
);
export const OpenBook = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 7v14M3 18V5a1 1 0 0 1 1-1h5a3 3 0 0 1 3 3 3 3 0 0 1 3-3h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a2 2 0 0 0-2 2 2 2 0 0 0-2-2H4a1 1 0 0 1-1-1Z" />
  </svg>
);
export const Pencil = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);
export const Lightbulb = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18h6M10 22h4" />
    <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1v.2h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z" />
  </svg>
);
export const Globe = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
  </svg>
);

// A floating decoration wrapper
export function Floating({
  children,
  className = "",
  delay = 0,
  range = 14,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  range?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute ${className}`}
      animate={{ y: [0, -range, 0] }}
      transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

// A scattered layer of faded educational icons for section backgrounds
export function EduDecorLayer() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <Floating className="top-10 left-[6%] text-[#D92F20]/10" delay={0}>
        <GraduationCap className="w-24 h-24" />
      </Floating>
      <Floating className="top-1/3 right-[8%] text-[#0072BC]/10" delay={1.2} range={18}>
        <Books className="w-20 h-20" />
      </Floating>
      <Floating className="bottom-16 left-[12%] text-[#0072BC]/10" delay={0.6} range={12}>
        <OpenBook className="w-16 h-16" />
      </Floating>
      <Floating className="bottom-24 right-[14%] text-[#D92F20]/10" delay={1.8}>
        <Pencil className="w-14 h-14" />
      </Floating>
    </div>
  );
}
