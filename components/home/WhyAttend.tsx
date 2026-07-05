"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import DotPattern from "@/components/ui/DotPattern";

const registrations = [
  { label: "Visitor Registration", href: "/register?type=visitor" },
  { label: "Exhibitor Registration", href: "/register?type=exhibitor" },
  { label: "School Registration", href: "/register?type=school" },
  { label: "Sponsor/Partner Registration", href: "/register?type=sponsor" },
  { label: "Media Registration", href: "/register?type=media" },
  { label: "Volunteer Registration", href: "/register?type=volunteer" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

// Concentric dashed circles, half cut off at the banner edges
function DashedCircles({ className }: { className: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      className={`pointer-events-none select-none absolute w-[340px] h-[340px] md:w-[420px] md:h-[420px] ${className}`}
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
    >
      {[190, 150, 110].map((r) => (
        <circle
          key={r}
          cx="200"
          cy="200"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
          strokeDasharray="4 10"
        />
      ))}
    </motion.svg>
  );
}

export default function WhyAttend() {
  return (
    <section
      id="why-attend"
      className="relative w-full bg-[#0d0d0d] overflow-hidden py-20 md:py-28"
    >
      {/* Background image with dark overlay so the content stays readable */}
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/carousel_exhibition.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      {/* Animated gradient glow — red and blue blobs drifting behind the content */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [-60, 60, -60], scale: [1, 1.25, 1] }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
        className="absolute left-1/2 -translate-x-1/2 bottom-[-220px] w-[560px] h-[560px] rounded-full bg-[#D92F20] opacity-30 blur-[130px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [80, -80, 80], scale: [1.15, 0.95, 1.15] }}
        transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
        className="absolute left-1/3 -translate-x-1/2 bottom-[-260px] w-[620px] h-[620px] rounded-full bg-[#0072BC] opacity-25 blur-[140px]"
      />

      {/* Faint dot grid across the banner */}
      <div
        aria-hidden="true"
        className="absolute inset-0 items-center justify-center opacity-25 hidden md:flex"
      >
        <DotPattern rows={9} cols={28} gap={52} radius={1.5} color="#ffffff" />
      </div>

      {/* Dashed circles cut off at each edge */}
      <DashedCircles className="top-1/2 -translate-y-1/2 -left-40 hidden md:block" />
      <DashedCircles className="top-1/2 -translate-y-1/2 -right-40 hidden md:block" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <motion.h2
          {...fadeUp}
          className="text-white font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight"
        >
          Why Attend?
        </motion.h2>

        <motion.p
          {...fadeUp}
          className="mt-6 text-white font-semibold text-lg leading-relaxed"
        >
          The exhibition provides a unique opportunity for participants to meet
          the right people within the education and book ecosystem. It is not
          just about gathering crowds; it is about creating meaningful
          engagement, visibility, networking, business opportunities, and
          long-term partnerships.
        </motion.p>
      </div>

      {/* Registration buttons — outlined, four on the first row, two below */}
      <motion.div
        {...fadeUp}
        className="relative z-10 max-w-7xl mx-auto px-4 mt-10"
      >
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-6">
          {registrations.slice(0, 4).map((reg) => (
            <Button
              key={reg.label}
              label={reg.label}
              href={reg.href}
              variant="outline-light"
              className="whitespace-nowrap"
            />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-8">
          {registrations.slice(4).map((reg) => (
            <Button
              key={reg.label}
              label={reg.label}
              href={reg.href}
              variant="outline-light"
              className="whitespace-nowrap"
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
