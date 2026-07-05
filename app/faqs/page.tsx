import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Section } from "@/components/ui/PageBits";
import FaqAccordion from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQs | Fortham National Education and Book Exhibition 2026",
  description:
    "Answers to common questions about attending, exhibiting, registering, and participating in the Fortham National Education and Book Exhibition 2026.",
};

export default function FaqsPage() {
  return (
    <PageShell
      label="Support"
      title="Frequently Asked Questions"
      intro="Everything you need to know about attending, exhibiting, and participating in the exhibition."
    >
      <Section>
        <div className="max-w-3xl mx-auto">
          <FaqAccordion />
          <p className="mt-10 text-zinc-600 font-sans text-base">
            Still have a question?{" "}
            <Link href="/contact" className="text-[#0072BC] font-semibold">
              Contact the Organising Committee
            </Link>{" "}
            or call 07077771494.
          </p>
        </div>
      </Section>
    </PageShell>
  );
}
