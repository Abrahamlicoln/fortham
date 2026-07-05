"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const HEADING_TEXT =
  "The Fortham National Education and Book Exhibition is an annual national platform created to strengthen Nigeria’s reading culture, promote access to credible educational resources, and connect stakeholders within the education and book sectors. It brings together publishers, schools, authors, booksellers, librarians, educators, government agencies, literacy advocates, NGOs, development partners, and book lovers in one organised space for exhibition, learning, networking, business engagement, and knowledge sharing. The exhibition is designed to serve as a bridge between schools and quality learning resources, publishers and institutional buyers, authors and readers, government agencies and education stakeholders, and the larger book industry.";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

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
    offset: ["start 0.9", "end 0.45"],
  });

  const words = HEADING_TEXT.split(" ");

  return (
    <h2
      ref={ref}
      className="font-heading font-semibold text-xl sm:text-2xl md:text-3xl leading-relaxed md:leading-[1.6] tracking-normal text-justify"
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

export default function AboutIntro() {
  return (
    <div className="w-full">
      <ReadingHeading />
    </div>
  );
}
