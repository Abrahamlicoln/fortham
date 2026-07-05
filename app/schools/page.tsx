import type { Metadata } from "next";
import { PageShell, Section, Prose, BulletList } from "@/components/ui/PageBits";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Schools | Fortham National Education and Book Exhibition 2026",
  description:
    "Schools are central to Fortham 2026 — access credible books, approved learning resources, publishers, authors, and literacy activities.",
};

export default function SchoolsPage() {
  return (
    <PageShell
      label="For Schools"
      title="Schools Participation"
      image="/carousel_man.png"
      intro="Schools are central to the exhibition, gaining access to credible books, approved learning resources, publishers, authors, and educational stakeholders."
    >
      <Section>
        <Prose>
          <p>
            Schools are central to the Fortham National Education and Book
            Exhibition. The exhibition provides schools with access to credible
            books, approved learning resources, publishers, authors, literacy
            activities, and educational stakeholders.
          </p>
        </Prose>
      </Section>

      <Section eyebrow="For your school" heading="Benefits for Schools" className="!bg-[#FDFBF7]">
        <BulletList
          columns={2}
          items={[
            "Access to quality books and learning resources.",
            "Direct interaction with publishers and booksellers.",
            "Exposure for students.",
            "Participation in educational activities.",
            "Networking with education stakeholders.",
            "Opportunity to discover new learning materials.",
          ]}
        />
      </Section>

      <Section eyebrow="On the day" heading="School Activities">
        <BulletList
          columns={2}
          items={[
            "Quiz competitions",
            "Debate sessions",
            "Reading activities",
            "Book interactions",
            "Educational talks",
            "Guided exhibition visits",
          ]}
        />
        <div className="mt-10">
          <Button
            label="Register Your School"
            href="/register"
            variant="secondary"
          />
        </div>
      </Section>
    </PageShell>
  );
}
