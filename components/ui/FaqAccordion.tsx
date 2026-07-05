"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export const forthamFaqs = [
  {
    q: "Who can attend the exhibition?",
    a: "Schools, students, teachers, parents, publishers, authors, booksellers, librarians, government agencies, NGOs, and members of the public.",
  },
  {
    q: "Who can exhibit?",
    a: "Publishers, booksellers, authors, printers, education companies, digital libraries, NGOs, school suppliers, and related organisations.",
  },
  {
    q: "Is registration required?",
    a: "Yes. All visitors, exhibitors, schools, sponsors, and media representatives are encouraged to register.",
  },
  {
    q: "Where will the exhibition hold?",
    a: "Novare Central Mall, Wuse Zone 5, Abuja, Nigeria.",
  },
  {
    q: "When will the exhibition hold?",
    a: "Thursday, 17th September to Saturday, 19th September 2026.",
  },
  {
    q: "How can my school participate?",
    a: "Schools can register through the School Registration portal or contact the Organising Committee.",
  },
  {
    q: "Can sponsors participate?",
    a: "Yes. Organisations can support the exhibition through sponsorship, partnership, media support, book donations, and other forms of collaboration.",
  },
  {
    q: "Will there be book sales?",
    a: "Yes. Exhibitors will display and sell books, educational resources, and related products.",
  },
  {
    q: "Can authors participate?",
    a: "Yes. Authors can attend, exhibit, launch books, network, and participate in relevant sessions.",
  },
  {
    q: "Who do I contact for enquiries?",
    a: "Call or WhatsApp 07077771494.",
  },
];

export default function FaqAccordion({
  items = forthamFaqs,
}: {
  items?: { q: string; a: string }[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-zinc-300">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-zinc-300">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-heading font-bold text-base sm:text-lg text-[#202325]">
                {item.q}
              </span>
              <span
                className={`shrink-0 w-6 h-6 flex items-center justify-center text-[#D92F20] transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pr-10 text-zinc-600 font-sans text-sm sm:text-base leading-relaxed">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
