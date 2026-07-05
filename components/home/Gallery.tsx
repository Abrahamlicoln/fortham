"use client";

import { motion } from "framer-motion";
import ViewAllButton from "@/components/ui/ViewAllButton";
import GalleryGrid, { type Shot } from "@/components/ui/GalleryGrid";
import { GraduationCap, Floating } from "@/components/ui/EduDecor";

// First tile spans two columns so five tiles fill two clean rows of three
const shots: Shot[] = [
  { image: "/carousel_exhibition.png", caption: "Exhibition Highlights", span: "sm:col-span-2 lg:col-span-2" },
  { image: "/carousel_lady.png", caption: "Young Readers" },
  { image: "/carousel_man.png", caption: "Book Discovery" },
  { image: "/hero-speaker.png", caption: "Speaker Sessions" },
  { image: "/countdown1-1.webp", caption: "Behind the Scenes" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function Gallery() {
  return (
    <section id="gallery" className="relative w-full bg-white py-16 md:py-24 overflow-hidden">
      <Floating className="bottom-16 left-[5%] text-[#D92F20]/10 hidden md:block" range={14}>
        <GraduationCap className="w-24 h-24" />
      </Floating>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <motion.p {...fadeUp} className="text-[#D92F20] font-heading font-semibold text-sm md:text-base">
              Gallery
            </motion.p>
            <motion.h2 {...fadeUp} className="mt-3 font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-[#202325] tracking-tight">
              Moments from the exhibition
            </motion.h2>
          </div>
          <motion.div {...fadeUp} className="hidden sm:block">
            <ViewAllButton href="/gallery" />
          </motion.div>
        </div>

        <div className="mt-10 md:mt-14">
          <GalleryGrid shots={shots} />
        </div>

        <div className="mt-8 sm:hidden">
          <ViewAllButton href="/gallery" />
        </div>
      </div>
    </section>
  );
}
