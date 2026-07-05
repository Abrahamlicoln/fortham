"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const HEADING_TEXT =
  "Exhibiting at the Fortham National Education and Book Exhibition gives organisations the opportunity to showcase their books, products, services, and educational resources before a targeted audience of schools, educators, students, parents, publishers, authors, booksellers, librarians, government stakeholders, and book lovers.";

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

export default function WhyExhibitIntro() {
  return (
    <div className="w-full">
      <ReadingHeading />
    </div>
  );
}
