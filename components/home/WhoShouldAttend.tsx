"use client";

import { motion } from "framer-motion";
import {
  School,
  BookCopy,
  Store,
  PenTool,
  Library,
  Presentation,
  GraduationCap,
  Users,
  Megaphone,
  HeartHandshake,
  Landmark,
  Printer,
  Laptop,
  BookMarked,
  Handshake,
  type LucideIcon,
} from "lucide-react";
import DotPattern from "@/components/ui/DotPattern";

const attendees: { label: string; icon: LucideIcon }[] = [
  { label: "Schools", icon: School },
  { label: "Publishers", icon: BookCopy },
  { label: "Booksellers", icon: Store },
  { label: "Authors", icon: PenTool },
  { label: "Librarians", icon: Library },
  { label: "Teachers", icon: Presentation },
  { label: "Students", icon: GraduationCap },
  { label: "Parents", icon: Users },
  { label: "Reading promoters", icon: Megaphone },
  { label: "NGOs", icon: HeartHandshake },
  { label: "Government agencies", icon: Landmark },
  { label: "Printers", icon: Printer },
  { label: "Education technology companies", icon: Laptop },
  { label: "Literary organisations", icon: BookMarked },
  { label: "Development partners", icon: Handshake },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

// Cards appear one after another as the grid scrolls into view, and
// replay every time the section re-enters the viewport
const cardReveal = (delay: number) => ({
  initial: { opacity: 0, y: 20, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: false, margin: "-40px" },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

export default function WhoShouldAttend() {
  return (
    <section
      id="who-should-attend"
      className="relative w-full bg-white py-16 md:py-24 overflow-hidden"
    >
      {/* Faint dots — top right */}
      <div
        aria-hidden="true"
        className="absolute top-10 right-4 md:right-10 hidden md:block opacity-40"
      >
        <DotPattern rows={5} cols={8} color="#D92F20" />
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Label + heading */}
        <motion.p
          {...fadeUp}
          className="text-[#D92F20] font-heading font-semibold text-sm md:text-base"
        >
          The Audience
        </motion.p>
        <motion.h2
          {...fadeUp}
          className="mt-3 font-heading font-bold text-2xl sm:text-3xl text-[#202325] tracking-tight"
        >
          Who Should Attend?
        </motion.h2>
      </div>

      {/* Full-width grid — border lines running edge to edge, like the
          Participating Organisations strip. Empty side columns keep the
          cells away from the screen edges. */}
      <div className="relative z-10 mt-10 md:mt-14 w-full border-y border-zinc-300">
        <div className="mx-5 sm:mx-14 lg:mx-28 border-x border-zinc-300 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {attendees.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                {...cardReveal(i * 0.06)}
                className="group relative overflow-hidden border-r border-b border-zinc-300 p-5 min-h-[130px] flex flex-col justify-between"
              >
                <Icon className="w-6 h-6 text-[#D92F20] shrink-0" />
                <p className="mt-4 font-heading font-semibold text-sm sm:text-base text-[#202325] leading-snug">
                  {item.label}
                </p>

                {/* Ghost icon — grey, faded, pushed into the bottom-right corner */}
                <Icon
                  aria-hidden="true"
                  className="absolute -bottom-4 -right-4 w-20 h-20 text-zinc-400 opacity-20 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
