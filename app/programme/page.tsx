import type { Metadata } from "next";
import { PageShell, Section } from "@/components/ui/PageBits";
import ProgrammeSchedule from "@/components/programme/ProgrammeSchedule";

export const metadata: Metadata = {
  title: "Programme | Fortham National Education and Book Exhibition 2026",
  description:
    "The three-day programme schedule for the Fortham National Education and Book Exhibition 2026.",
};

export default function ProgrammePage() {
  return (
    <PageShell
      label="Programme"
      title="Programme Schedule"
      intro="The Fortham National Education and Book Exhibition 2026 will run for three days, 17th to 19th September 2026."
    >
      <Section>
        <ProgrammeSchedule />
        <p className="mt-12 text-zinc-500 font-sans text-sm">
          Session times are indicative and may be updated. A detailed final
          programme will be published closer to the exhibition.
        </p>
      </Section>
    </PageShell>
  );
}
