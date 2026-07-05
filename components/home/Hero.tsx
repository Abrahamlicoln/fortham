"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const EVENT_START = new Date("2026-09-17T09:00:00+01:00").getTime();

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, EVENT_START - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

function useCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);
  return timeLeft;
}

const countdownUnits = (t: TimeLeft | null) => [
  { value: t ? t.days : "--", label: "Days" },
  { value: t ? t.hours : "--", label: "Hours" },
  { value: t ? t.minutes : "--", label: "Minutes" },
  { value: t ? t.seconds : "--", label: "Seconds" },
];

const slides = [
  {
    image: "/carousel_lady.png",
    description:
      "Promoting educational advancement and literacy. Empowering students, teachers, and schools with access to curriculum-aligned books and modern classroom materials.",
  },
  {
    image: "/carousel_man.png",
    description:
      "Bridging the gap between reputable publishers, talented authors, and educational institutions to foster a vibrant learning ecosystem across Nigeria.",
  },
  {
    image: "/carousel_exhibition.png",
    description:
      "A premier national book fair and marketplace connecting educators, school owners, librarians, and book lovers in one dynamic space.",
  },
];

export default function Hero() {
  const timeLeft = useCountdown();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-[90vh] md:min-h-screen flex items-center overflow-hidden bg-[#0d0d0d]">
      {/* Background Carousel */}
      <div className="absolute inset-0 z-0 bg-[#0d0d0d]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 bg-cover bg-no-repeat bg-center"
            style={{ backgroundImage: `url('${slides[activeSlide].image}')` }}
          />
        </AnimatePresence>
        {/* Dark overlays to maintain text readability and blend with the dark page design */}
        <div className="absolute inset-0 bg-black/80 z-10" />
        <div className="absolute inset-0 bg-linear-to-t from-[#0d0d0d] via-transparent to-transparent z-10" />
      </div>

      {/* ── Content ─────────────────────────────────────────────────
           Uses the same max-w-5xl + px as the Navbar so both edges
           line up perfectly.
      ──────────────────────────────────────────────────────────── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 pt-[110px] pb-16 md:pt-[140px] md:pb-24 flex flex-col items-center justify-center">
        {/* Centered single-column layout */}
        <div className="flex flex-col items-center text-center max-w-4xl w-full">
          {/* Main heading */}
          <h1 className="text-white font-heading font-extrabold text-3xl sm:text-5xl md:text-6xl leading-[1.2] tracking-tight">
            Fortham National Education and Book Exhibition 2026
          </h1>

          {/* Theme - Form control look with square red border */}
          <div className="relative mt-8 max-w-2xl w-full border-2 border-red-500 px-6 py-5 bg-black/40 rounded-none text-center">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-500 text-white font-heading font-bold text-xs uppercase tracking-widest px-3 py-0.5 select-none">
              THEME
            </span>
            <p className="text-white font-sans text-sm sm:text-base italic leading-relaxed">
              &ldquo;Strengthening Nigeria’s Reading Culture: Connecting Schools
              to Quality, Credible, and Impactful Learning Resources.&rdquo;
            </p>
          </div>

          {/* Description with Framer Motion transitions */}
          <div className="mt-6 min-h-[60px] sm:min-h-[80px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeSlide}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.6 }}
                className="text-zinc-300 font-sans text-sm sm:text-base leading-relaxed max-w-2xl"
              >
                {slides[activeSlide].description}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <Link
              href="/exhibitors"
              className="px-6 py-3 border-2 border-white/40 text-white font-sans font-semibold text-sm rounded-full hover:bg-white hover:text-[#0d0d0d] transition-all duration-300"
            >
              Book Exhibition Space
            </Link>
            <Link
              href="/sponsors"
              className="px-6 py-3 border-2 border-white/40 text-white font-sans font-semibold text-sm rounded-full hover:bg-white hover:text-[#0d0d0d] transition-all duration-300"
            >
              Become a Sponsor
            </Link>
            <Link
              href="/schools"
              className="px-6 py-3 border-2 border-white/40 text-white font-sans font-semibold text-sm rounded-full hover:bg-white hover:text-[#0d0d0d] transition-all duration-300"
            >
              Register Your School
            </Link>
          </div>
        </div>

        {/* Info Cards (Countdown, Date, Venue) */}
        <div className="mt-16 w-full max-w-5xl flex flex-col lg:flex-row gap-4 items-stretch justify-center">
          {/* Countdown card */}
          <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl px-6 py-5 text-white text-center flex items-center justify-between min-h-[96px]">
            {countdownUnits(timeLeft).map((unit, index) => (
              <div
                key={unit.label}
                className="flex-1 flex items-center justify-center relative"
              >
                <div className="flex flex-col items-center">
                  <span className="text-3xl md:text-4xl font-extrabold font-heading leading-none tabular-nums">
                    {unit.value}
                  </span>
                  <span className="mt-1.5 text-xs sm:text-sm font-semibold text-zinc-200">
                    {unit.label}
                  </span>
                </div>
                {index < 3 && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-8 bg-white/20" />
                )}
              </div>
            ))}
          </div>

          {/* Date & Venue cards inline wrapper */}
          <div className="flex-[1.2] flex flex-col sm:flex-row gap-4">
            {/* Date card */}
            <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl p-5 text-white flex flex-col justify-between min-w-[200px] min-h-[110px]">
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider text-left">
                  Date
                </p>
                <p className="mt-1.5 text-left text-base sm:text-lg font-extrabold font-heading leading-snug">
                  17th &ndash; 19th Sept, 2026
                </p>
              </div>
              <p className="mt-2.5 flex items-center gap-1.5 text-sm text-zinc-300 font-sans text-left">
                <svg
                  className="w-3.5 h-3.5 stroke-current shrink-0"
                  fill="none"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Thursday &ndash; Saturday
              </p>
            </div>

            {/* Venue card */}
            <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl p-5 text-white flex flex-col justify-between min-w-[200px] min-h-[110px]">
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider text-left">
                  Venue
                </p>
                <p className="mt-1.5 text-left text-base sm:text-lg font-extrabold font-heading leading-snug">
                  Novare Central Mall
                </p>
              </div>
              <p className="mt-2.5 flex items-center gap-1.5 text-sm text-zinc-300 font-sans text-left">
                <svg
                  className="w-3.5 h-3.5 stroke-current shrink-0"
                  fill="none"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Wuse Zone 5, Abuja
              </p>
            </div>
          </div>
        </div>

        {/* Carousel indicators (dots) */}
        <div className="flex items-center gap-2 mt-12 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === activeSlide
                  ? "bg-red-500 w-6"
                  : "bg-white/30 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
