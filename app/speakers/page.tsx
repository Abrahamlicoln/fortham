import type { Metadata } from "next";
import { PageShell, Section, Prose, BulletList } from "@/components/ui/PageBits";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Speakers | Fortham National Education and Book Exhibition 2026",
  description:
    "Speakers, facilitators, and resource persons from government agencies, educational institutions, publishing organisations, and the creative industry.",
};

export default function SpeakersPage() {
  return (
    <PageShell
      label="Programme"
      title="Speakers and Resource Persons"
      image="/hero-speaker.png"
      intro="Featuring speakers, facilitators, and resource persons from government agencies, educational institutions, publishing organisations, literacy bodies, and the creative industry."
    >
      <Section>
        <Prose>
          <p>
            The exhibition will feature speakers, facilitators, and resource
            persons from government agencies, educational institutions,
            publishing organisations, literacy bodies, and the creative
            industry.
          </p>
        </Prose>
      </Section>

      <Section eyebrow="On the agenda" heading="Session Areas" className="!bg-[#FDFBF7]">
        <BulletList
          columns={2}
          items={[
            "Strengthening Nigeria's reading culture",
            "Curriculum and learning resources",
            "Copyright and ethical publishing",
            "Digital reading and educational technology",
            "School-library development",
            "Publishing and book distribution",
            "Literacy and national development",
          ]}
        />
      </Section>

      <Section heading="Speakers Coming Soon">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="border border-zinc-200 rounded-xl p-6 flex items-center gap-4"
            >
              <div className="w-16 h-16 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-300 shrink-0">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
                </svg>
              </div>
              <div>
                <p className="font-heading font-bold text-[#202325]">
                  To be announced
                </p>
                <p className="text-zinc-500 text-sm">Speaker &amp; Panelist</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-zinc-500 font-sans text-sm">
          Speaker profiles — photo, name, organisation, position, session topic,
          and bio — will be published as they are confirmed.
        </p>
        <div className="mt-8">
          <Button
            label="Apply as a Speaker"
            href="/register"
            variant="secondary"
          />
        </div>
      </Section>
    </PageShell>
  );
}
