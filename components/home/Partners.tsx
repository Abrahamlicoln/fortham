"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// Real partner logos live in public/logos. Gofree, Emtech, Topstar and
// Adams Pages have no published logo, so they keep styled text marks.
const LogoImage = ({ src, alt }: { src: string; alt: string }) => (
  <Image
    src={src}
    alt={alt}
    width={150}
    height={56}
    className="h-12 w-auto max-w-[150px] object-contain"
  />
);

const GofreeBooksLogo = () => (
  <div className="flex items-center gap-1 select-none">
    <div className="bg-[#E75B00] text-white p-1 rounded-lg shrink-0 flex items-center justify-center">
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    </div>
    <span className="font-heading font-bold text-[13px] text-[#0072BC]">
      Go<span className="text-[#E75B00]">free</span>
    </span>
  </div>
);

const EmtechLogo = () => (
  <div className="flex items-center gap-1 select-none">
    <svg
      className="w-6 h-6 text-[#1E293B]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <rect width="24" height="24" rx="4" fill="#E31B23" />
      <path d="M6 8h12M6 12h12M6 16h12" stroke="white" />
    </svg>
    <span className="font-sans font-black text-[11px] text-[#1E293B] uppercase tracking-tighter">
      EMTECH
    </span>
  </div>
);

const TopstarLogo = () => (
  <div className="flex items-center gap-1 select-none">
    <svg
      className="w-6 h-6 text-[#0072BC]"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        fill="#FFD700"
      />
    </svg>
    <span className="font-heading font-black text-[11px] text-[#0072BC]">
      TOPSTAR
    </span>
  </div>
);

const AdamsPagesLogo = () => (
  <div className="flex items-center gap-1.5 select-none">
    <svg
      className="w-5 h-5 text-[#800020] shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6 2v18" />
    </svg>
    <span className="font-heading font-black text-[12px] text-[#202325]">
      ADAMS
      <span className="text-[#800020] font-normal block text-[8px] tracking-wider leading-none">
        PAGES
      </span>
    </span>
  </div>
);

const partners = [
  {
    id: 1,
    logo: (
      <LogoImage
        src="/logos/marvelous-mike.png"
        alt="Marvelous Mike Press Limited"
      />
    ),
  },
  {
    id: 2,
    logo: (
      <LogoImage
        src="/logos/repronig.png"
        alt="Reproduction Rights Society of Nigeria (REPRONIG)"
      />
    ),
  },
  {
    id: 3,
    logo: (
      <LogoImage
        src="/logos/national-library.png"
        alt="National Library of Nigeria"
      />
    ),
  },
  {
    id: 4,
    logo: (
      <LogoImage
        src="/logos/ministry-education.png"
        alt="Federal Ministry of Education"
      />
    ),
  },
  {
    id: 5,
    logo: (
      <LogoImage
        src="/logos/nerdc.png"
        alt="Nigerian Educational Research and Development Council (NERDC)"
      />
    ),
  },
  {
    id: 6,
    logo: (
      <LogoImage
        src="/logos/ubec.png"
        alt="Universal Basic Education Commission (UBEC)"
      />
    ),
  },
  {
    id: 7,
    logo: (
      <LogoImage
        src="/logos/copyright-commission.png"
        alt="Nigerian Copyright Commission"
      />
    ),
  },
  {
    id: 8,
    logo: (
      <LogoImage src="/logos/ana.png" alt="Association of Nigerian Authors" />
    ),
  },
  { id: 9, logo: <GofreeBooksLogo /> },
  { id: 10, logo: <EmtechLogo /> },
  {
    id: 11,
    logo: <LogoImage src="/logos/erkam.png" alt="Erkam Publishing Nigeria" />,
  },
  { id: 12, logo: <TopstarLogo /> },
  { id: 13, logo: <AdamsPagesLogo /> },
];

const CELL_WIDTH = 180; // px — must stay in sync with the separator gradient below
const SLIDE_DURATION = 0.6; // seconds
const PAUSE_MS = 4000;

export default function Partners() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => i + 1),
      PAUSE_MS + SLIDE_DURATION * 1000,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="w-full bg-white py-10">
      <div className="w-full select-none">
        {/* Title Section */}
        <h3 className="text-center font-heading font-bold text-[#202325] text-2xl md:text-2xl tracking-wide mb-8">
          Participating Organisations
        </h3>

        {/* Logos slider - borders and separators stay still, only logos step across */}
        <div
          className="w-full overflow-hidden border-y-2 border-zinc-200 bg-white relative"
          style={{
            backgroundImage: `repeating-linear-gradient(to right, transparent 0, transparent ${CELL_WIDTH - 1}px, #e4e4e7 ${CELL_WIDTH - 1}px, #e4e4e7 ${CELL_WIDTH}px)`,
          }}
        >
          <motion.div
            className="flex min-w-max"
            animate={{ x: -index * CELL_WIDTH }}
            transition={
              index === 0
                ? { duration: 0 }
                : { duration: SLIDE_DURATION, ease: "easeInOut" }
            }
            onAnimationComplete={() => {
              // after sliding through one full set, snap back invisibly
              if (index >= partners.length) setIndex(0);
            }}
          >
            {[...partners, ...partners].map((partner, idx) => (
              <div
                key={`${partner.id}-${idx}`}
                className="flex items-center justify-center h-20 shrink-0"
                style={{ width: CELL_WIDTH }}
              >
                {partner.logo}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
