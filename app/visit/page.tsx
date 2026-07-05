import type { Metadata } from "next";
import { PageShell, Section, Prose, BulletList } from "@/components/ui/PageBits";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Visit | Fortham National Education and Book Exhibition 2026",
  description:
    "Visit the Fortham National Education and Book Exhibition — open to schools, students, teachers, parents, readers, and the public.",
};

export default function VisitPage() {
  return (
    <PageShell
      label="Plan Your Visit"
      title="Visit the Exhibition"
      image="/carousel_lady.png"
      intro="Open to everyone interested in books, education, literacy, and learning resources — 17th to 19th September 2026, Novare Central Mall, Wuse Zone 5, Abuja."
    >
      <Section>
        <Prose>
          <p>
            The Fortham National Education and Book Exhibition is open to
            schools, students, teachers, parents, readers, authors, publishers,
            booksellers, librarians, educators, and members of the public
            interested in books, education, literacy, and learning resources.
          </p>
        </Prose>
      </Section>

      <Section eyebrow="At the exhibition" heading="What You Can Do" className="!bg-[#FDFBF7]">
        <BulletList
          columns={2}
          items={[
            "Discover books and educational resources.",
            "Meet publishers, authors, and booksellers.",
            "Attend learning sessions.",
            "Network with education stakeholders.",
            "Participate in literacy activities.",
            "Explore book displays and exhibitions.",
            "Connect with organisations promoting education and reading culture.",
          ]}
        />
      </Section>

      <Section heading="Getting There">
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="border border-zinc-200 rounded-xl p-6">
            <p className="text-[#D92F20] font-heading font-bold text-sm uppercase tracking-wide">
              Dates
            </p>
            <p className="mt-2 font-heading font-bold text-lg text-[#202325]">
              17th &ndash; 19th September 2026
            </p>
            <p className="mt-1 text-zinc-500 text-sm">Thursday &ndash; Saturday</p>
          </div>
          <div className="border border-zinc-200 rounded-xl p-6">
            <p className="text-[#D92F20] font-heading font-bold text-sm uppercase tracking-wide">
              Venue
            </p>
            <p className="mt-2 font-heading font-bold text-lg text-[#202325]">
              Novare Central Mall
            </p>
            <p className="mt-1 text-zinc-500 text-sm">Wuse Zone 5, Abuja</p>
          </div>
          <div className="border border-zinc-200 rounded-xl p-6">
            <p className="text-[#D92F20] font-heading font-bold text-sm uppercase tracking-wide">
              Entry
            </p>
            <p className="mt-2 font-heading font-bold text-lg text-[#202325]">
              Free with Registration
            </p>
            <p className="mt-1 text-zinc-500 text-sm">Register ahead to save time</p>
          </div>
        </div>
        <div className="mt-10">
          <Button label="Register to Visit" href="/register" variant="secondary" />
        </div>
      </Section>
    </PageShell>
  );
}
