import type { Metadata } from "next";
import { PageShell, Section, Prose, BulletList } from "@/components/ui/PageBits";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Sponsors & Partners | Fortham 2026",
  description:
    "Organisations supporting the Fortham National Education and Book Exhibition — sponsors, strategic partners, institutional participants, and media partners.",
};

const institutions = [
  "National Library of Nigeria",
  "NERDC",
  "UBEC",
  "Federal Ministry of Education",
  "Nigerian Copyright Commission",
  "Association of Nigerian Authors",
];

const opportunities = [
  "Official Digital Library Partner",
  "Official Reading and Literacy Partner",
  "Official Technology and Digital Learning Partner",
  "Media Partner",
  "Printing Sponsor",
  "Refreshment Sponsor",
  "Internet / WiFi Sponsor",
  "Student Competition Sponsor",
  "Book Donation Partner",
];

export default function SponsorsPage() {
  return (
    <PageShell
      label="Sponsors & Partners"
      title="Sponsors and Partners"
      image="/hero-speaker.png"
      intro="Supported by organisations committed to education, literacy, publishing, innovation, and national development."
    >
      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-zinc-200 rounded-xl p-6">
            <p className="text-[#D92F20] font-heading font-bold text-sm uppercase tracking-wide">
              Sponsor
            </p>
            <h3 className="mt-2 font-heading font-bold text-xl text-[#202325]">
              Marvelous Mike Press Ltd
            </h3>
          </div>
          <div className="border border-zinc-200 rounded-xl p-6">
            <p className="text-[#D92F20] font-heading font-bold text-sm uppercase tracking-wide">
              Strategic Partner
            </p>
            <h3 className="mt-2 font-heading font-bold text-xl text-[#202325]">
              REPRONIG
            </h3>
          </div>
        </div>
      </Section>

      <Section eyebrow="Supporting the vision" heading="Institutional Participants" className="!bg-[#FDFBF7]">
        <BulletList columns={2} items={institutions} />
      </Section>

      <Section eyebrow="Get involved" heading="Sponsorship Opportunities">
        <Prose>
          <p>
            Partner with the exhibition through any of the following sponsorship
            categories and connect your brand with education, literacy, and
            national development.
          </p>
        </Prose>
        <div className="mt-8">
          <BulletList columns={2} items={opportunities} />
        </div>
        <div className="mt-10">
          <Button
            label="Become a Sponsor"
            href="/register"
            variant="secondary"
          />
        </div>
      </Section>
    </PageShell>
  );
}
