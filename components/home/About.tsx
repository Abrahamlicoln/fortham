"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Button from "@/components/ui/Button";
import DotPattern from "@/components/ui/DotPattern";

const stats = [
  { value: 3, suffix: "", label: "Days of Exhibition" },
  { value: 50, suffix: "+", label: "Targeted Schools" },
  { value: 20, suffix: "+", label: "Expected Exhibitors" },
  { value: 1000, suffix: "+", label: "Targeted Participants" },
];

const groups = [
  "Government Agencies and Educational Institutions",
  "Publishers, Authors, Booksellers and Literacy Stakeholders",
];

// Number that counts up fast when it scrolls into view, and replays
// on every re-entry
function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { margin: "-60px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, {
        duration: 1.1,
        ease: "easeOut",
      });
      return () => controls.stop();
    }
    count.set(0);
  }, [inView, value, count]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

const HEADING_TEXT =
  "The Fortham National Education and Book Exhibition is a national education, literacy, publishing, and knowledge-sharing platform designed to connect schools with quality books, credible learning resources, publishers, authors, booksellers, educators, librarians, government agencies, and key stakeholders in the education and book ecosystem. This exhibition is positioned to promote reading culture, strengthen access to quality educational materials, support ethical publishing, create business opportunities, and encourage meaningful collaboration across Nigeria’s educational and publishing sectors.";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

// One word of the reading effect: unread words sit blurred and grey,
// then sharpen and darken as the scroll progress sweeps past them
function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const color = useTransform(progress, range, ["#d4d4d8", "#202325"]);
  const filter = useTransform(progress, range, ["blur(4px)", "blur(0px)"]);
  const opacity = useTransform(progress, range, [0.55, 1]);
  return (
    <motion.span className="inline-block" style={{ color, filter, opacity }}>
      {children}
    </motion.span>
  );
}

function ReadingHeading() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    // start reading when the heading enters the lower part of the viewport,
    // finish just before it reaches the middle
    offset: ["start 0.9", "end 0.45"],
  });

  const words = HEADING_TEXT.split(" ");

  return (
    <h2
      ref={ref}
      className="font-heading font-semibold text-xl sm:text-2xl md:text-3xl tracking-normal text-justify"
    >
      {words.map((word, i) => (
        <span key={i}>
          <Word
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          >
            {word}
          </Word>{" "}
        </span>
      ))}
    </h2>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  // dot grids drift against the scroll direction for a gentle parallax
  const dotsYUp = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const dotsYDown = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full bg-white pt-8 md:pt-10 pb-8 md:pb-12 overflow-hidden"
    >
      {/* Decorative dots — top right, drifting up as you scroll */}
      <motion.div
        aria-hidden="true"
        style={{ y: dotsYUp }}
        className="absolute top-8 right-4 md:top-12 md:right-10 hidden md:block opacity-40"
      >
        <DotPattern rows={6} cols={9} color="#D92F20" />
      </motion.div>

      {/* Big rotating ring — thick 100px border, half cut off at the right edge */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-[62%] translate-x-1/2 -translate-y-1/2 hidden md:block"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          className="w-[380px] h-[380px] rounded-full"
          style={{
            border: "100px solid rgba(217, 47, 32,0.10)",
            borderTopColor: "rgba(217, 47, 32,0.32)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Label + scroll-highlighted heading */}
        <div className="grid md:grid-cols-[240px_1fr] gap-4 md:gap-10 items-start">
          <div>
            <motion.p
              {...fadeUp}
              className="text-[#D92F20] font-heading font-semibold text-sm md:text-base pt-2"
            >
              About the Exhibition
            </motion.p>

            {/* Stepped squares — blue base, deep red offset to the corner */}
            <motion.div
              {...fadeUp}
              aria-hidden="true"
              className="hidden md:block relative w-24 h-24 mt-5 pointer-events-none"
            >
              <div className="absolute top-0 left-0 w-16 h-16 bg-[#0072BC] rounded-md opacity-60" />
              <div className="absolute bottom-0 right-0 w-16 h-16 bg-[#D92F20] rounded-md opacity-60" />
            </motion.div>
          </div>

          <ReadingHeading />
        </div>

        {/* Image + stats and CTA — image stretches to match the right column height */}
        <div className="mt-8 md:mt-10 grid md:grid-cols-2 gap-10 md:gap-16 items-stretch">
          <motion.div
            {...fadeUp}
            className="relative w-full md:h-full md:min-h-[419px]"
          >
            {/* Decorative dots peeking out from behind the image corner */}
            <motion.div
              aria-hidden="true"
              style={{ y: dotsYDown }}
              className="absolute -bottom-8 -left-6 z-0 hidden md:block opacity-50"
            >
              <DotPattern rows={7} cols={7} color="#D92F20" />
            </motion.div>

            <div className="relative z-10 w-full aspect-[4/3] md:aspect-auto md:h-full rounded-2xl overflow-hidden">
              <Image
                src="/carousel_man.png"
                alt="Visitors at the Fortham National Education and Book Exhibition"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          <div className="relative flex flex-col justify-center">
            <motion.h3
              {...fadeUp}
              className="relative z-10 font-heading font-bold text-xl sm:text-2xl text-[#202325] leading-snug"
            >
              Built for everyone shaping the future of education in Nigeria.
            </motion.h3>

            <motion.div
              {...fadeUp}
              className="relative z-10 mt-10 grid grid-cols-2 gap-x-8 gap-y-10"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading font-extrabold text-4xl sm:text-5xl text-[#202325] tracking-tight tabular-nums">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-zinc-500 font-sans text-sm sm:text-base">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div {...fadeUp} className="relative z-10 mt-10 space-y-4">
              {groups.map((group) => (
                <div key={group} className="flex items-start gap-3.5">
                  <span className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-[#D92F20] text-white shrink-0 select-none">
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <p className="font-heading font-semibold text-base sm:text-lg text-[#202325] leading-snug">
                    {group}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div {...fadeUp} className="relative z-10 mt-10">
              <Button label="Learn More" href="/about" variant="secondary" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
