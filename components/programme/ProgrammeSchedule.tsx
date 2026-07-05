"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const days = [
  {
    day: "Day 1",
    date: "Thursday, 17th September 2026",
    sessions: [
      { time: "09:00", topic: "Opening ceremony" },
      { time: "10:00", topic: "Goodwill messages" },
      { time: "11:00", topic: "Keynote presentations" },
      { time: "12:30", topic: "Exhibition opening" },
      { time: "14:00", topic: "School visits" },
      { time: "15:30", topic: "Panel sessions" },
    ],
  },
  {
    day: "Day 2",
    date: "Friday, 18th September 2026",
    sessions: [
      { time: "09:00", topic: "Exhibitions open" },
      { time: "10:00", topic: "School activities" },
      { time: "11:30", topic: "Author interactions" },
      { time: "13:00", topic: "Literacy sessions" },
      { time: "14:30", topic: "Book launches" },
      { time: "16:00", topic: "Networking sessions" },
    ],
  },
  {
    day: "Day 3",
    date: "Saturday, 19th September 2026",
    sessions: [
      { time: "09:00", topic: "Public exhibition" },
      { time: "10:30", topic: "Family and student engagement" },
      { time: "12:00", topic: "Book sales" },
      { time: "14:00", topic: "Closing session" },
      { time: "15:00", topic: "Awards and recognitions" },
      { time: "16:00", topic: "Media interviews" },
    ],
  },
];

// Scroll-linked blur reveal, matching the Highlights section
function SessionRow({ time, topic }: { time: string; topic: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.6"],
  });
  const filter = useTransform(scrollYProgress, [0, 1], ["blur(8px)", "blur(0px)"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [20, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ filter, opacity, y }}
      className="flex items-center gap-5 py-5 border-b border-zinc-200"
    >
      <span className="font-heading font-extrabold text-lg sm:text-xl text-[#D92F20] tabular-nums shrink-0 w-16">
        {time}
      </span>
      <span className="w-px h-8 bg-zinc-200 shrink-0" />
      <h3 className="font-heading font-bold text-base sm:text-lg text-[#202325]">
        {topic}
      </h3>
    </motion.div>
  );
}

export default function ProgrammeSchedule() {
  return (
    <div className="space-y-14 md:space-y-20">
      {days.map((d) => (
        <div key={d.day} className="grid md:grid-cols-[220px_1fr] gap-6 md:gap-12 items-start">
          <div className="md:sticky md:top-24">
            <p className="text-[#D92F20] font-heading font-bold text-sm uppercase tracking-widest">
              {d.day}
            </p>
            <p className="mt-1 font-heading font-bold text-xl text-[#202325]">
              {d.date}
            </p>
          </div>
          <div className="border-t border-zinc-200">
            {d.sessions.map((s) => (
              <SessionRow key={s.topic} time={s.time} topic={s.topic} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
