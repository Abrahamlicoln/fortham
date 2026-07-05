"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import DotPattern from "@/components/ui/DotPattern";

const highlights = [
  {
    title: "Three-day national exhibition",
    description:
      "Three full days of exhibitions, connections, and learning experiences from 17th to 19th September 2026 at Novare Central Mall, Abuja.",
  },
  {
    title: "School participation",
    description:
      "Schools from across the nation attend with students, teachers, and administrators to explore quality learning resources first-hand.",
  },
  {
    title: "Book displays and sales",
    description:
      "Publishers and booksellers showcase and sell curriculum-aligned books, storybooks, and educational materials at exhibition-friendly prices.",
  },
  {
    title: "Publisher-school networking",
    description:
      "Direct connections between reputable publishers and school decision-makers, shortening the path from catalogue to classroom.",
  },
  {
    title: "Author interactions",
    description:
      "Readings, signings, and meet-and-greet sessions that bring students and book lovers face to face with celebrated Nigerian authors.",
  },
  {
    title: "Literacy conversations",
    description:
      "Focused dialogues on strengthening Nigeria's reading culture and improving access to credible, impactful learning resources.",
  },
  {
    title: "Government agency participation",
    description:
      "Key education and regulatory agencies participate, aligning policy, standards, and practice across the book ecosystem.",
  },
  {
    title: "Business and partnership opportunities",
    description:
      "A marketplace for distribution deals, collaborations, and partnerships across the education and publishing sectors.",
  },
  {
    title: "Book launches",
    description:
      "New titles unveiled live on a national stage, giving authors and publishers direct access to their audience.",
  },
  {
    title: "Educational panels and learning sessions",
    description:
      "Panels, workshops, and learning sessions led by educators, librarians, and industry experts throughout the exhibition.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

// Scroll-linked reveal: the item sharpens out of a blur while it scrolls
// into view, and blurs back when scrolled out — same feel as the About
// section's reading effect
function HighlightItem({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.6"],
  });
  const filter = useTransform(
    scrollYProgress,
    [0, 1],
    ["blur(8px)", "blur(0px)"],
  );
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ filter, opacity, y }}
      className="py-6 border-b border-zinc-300"
    >
      <div className="flex items-baseline gap-4">
        <p className="font-heading font-extrabold text-xl sm:text-2xl text-[#D92F20] tracking-wide shrink-0">
          {number}
        </p>
        <h3 className="font-heading font-bold text-lg sm:text-xl text-[#202325]">
          {title}
        </h3>
      </div>
      <p className="mt-2 text-zinc-600 font-sans text-sm sm:text-base leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

export default function Highlights() {
  return (
    <section
      id="highlights"
      className="relative w-full bg-white pt-8 md:pt-12 pb-16 md:pb-24 overflow-hidden"
    >
      {/* Rotating ring — half cut off at the left edge, blue tint */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-[35%] -translate-x-1/2 -translate-y-1/2 hidden md:block"
      >
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="w-[340px] h-[340px] rounded-full"
          style={{
            border: "90px solid rgba(0, 114, 188, 0.08)",
            borderTopColor: "rgba(0, 114, 188, 0.22)",
          }}
        />
      </div>

      {/* Dots — bottom right corner */}
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-4 md:right-10 hidden md:block opacity-40"
      >
        <DotPattern rows={6} cols={9} color="#0072BC" />
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Label + heading */}
        <motion.p
          {...fadeUp}
          className="text-[#D92F20] font-heading font-semibold text-sm md:text-base"
        >
          Key Highlights
        </motion.p>
        <motion.h2
          {...fadeUp}
          className="mt-3 font-heading font-bold text-2xl sm:text-3xl text-[#202325] tracking-tight"
        >
          What to expect at the exhibition
        </motion.h2>

        {/* Numbered highlights — two columns on md screens */}
        <div className="relative z-10 mt-10 md:mt-14 grid md:grid-cols-2 gap-x-12 lg:gap-x-16">
          {highlights.map((item, i) => (
            <HighlightItem
              key={item.title}
              number={String(i + 1).padStart(2, "0")}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
