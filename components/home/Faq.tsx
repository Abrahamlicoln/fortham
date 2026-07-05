"use client";

import { motion } from "framer-motion";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { Lightbulb, Floating } from "@/components/ui/EduDecor";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function Faq() {
  return (
    <section id="faq" className="relative w-full bg-white py-16 md:py-24 overflow-hidden">
      <Floating className="top-14 right-[8%] text-[#D92F20]/10 hidden md:block" range={16}>
        <Lightbulb className="w-20 h-20" />
      </Floating>
      <div className="max-w-4xl mx-auto px-4">
        <motion.p
          {...fadeUp}
          className="text-[#D92F20] font-heading font-semibold text-sm md:text-base"
        >
          Got Questions?
        </motion.p>
        <motion.h2
          {...fadeUp}
          className="mt-3 font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-[#202325] tracking-tight"
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="mt-10 md:mt-14">
          <FaqAccordion />
        </div>
      </div>
    </section>
  );
}
