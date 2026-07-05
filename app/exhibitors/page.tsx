import type { Metadata } from "next";
import { PageShell, Section, Prose } from "@/components/ui/PageBits";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Exhibitors | Fortham National Education and Book Exhibition 2026",
  description:
    "Meet the organisations showcasing books, learning resources, publishing services, and literacy solutions at Fortham 2026.",
};

const confirmed = [
  {
    name: "Gofree Books",
    category: "Bookselling & Distribution",
    description:
      "Books and learning resources for schools, students, and readers.",
  },
  {
    name: "EMTECH / El-Spice Media & Tech",
    category: "Education Technology",
    description:
      "Digital learning tools and media technology for modern classrooms.",
  },
  {
    name: "Erkam Publishing Nigeria",
    category: "Publishing",
    description: "Quality educational and general-interest titles.",
  },
  {
    name: "Topstar Publishing Limited",
    category: "Educational Publishing",
    description:
      "Curriculum-aligned children's and educational books.",
  },
  {
    name: "Adams Pages",
    category: "Bookstore & Workspace",
    description: "A bookstore, cafe, and workspace for readers and creatives.",
  },
];

const categories = [
  "Publishing",
  "Bookselling",
  "Printing",
  "Education Technology",
  "Stationery & School Supplies",
  "Digital Libraries",
  "Literary Organisations",
  "NGOs",
];

export default function ExhibitorsPage() {
  return (
    <PageShell
      label="Exhibitors"
      title="Exhibitors"
      intro="Meet the organisations showcasing books, learning resources, publishing services, educational products, and literacy solutions at Fortham 2026."
    >
      <Section eyebrow="On the floor" heading="Confirmed Exhibitors">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {confirmed.map((ex) => (
            <div
              key={ex.name}
              className="border border-zinc-200 rounded-xl p-6 flex flex-col"
            >
              <span className="inline-block w-fit text-xs font-heading font-semibold text-[#0072BC] bg-[#0072BC]/10 px-3 py-1 rounded-full">
                {ex.category}
              </span>
              <h3 className="mt-4 font-heading font-bold text-lg text-[#202325]">
                {ex.name}
              </h3>
              <p className="mt-2 text-zinc-600 font-sans text-sm leading-relaxed">
                {ex.description}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-zinc-500 font-sans text-sm">
          Booth numbers will be published as they are assigned. The full
          exhibitor directory is updated as more organisations confirm.
        </p>
      </Section>

      <Section eyebrow="Directory" heading="Exhibitor Categories" className="!bg-[#FDFBF7]">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <span
              key={cat}
              className="border border-zinc-300 rounded-full px-5 py-2 text-sm font-heading font-semibold text-[#202325]"
            >
              {cat}
            </span>
          ))}
        </div>
      </Section>

      <Section heading="Become an Exhibitor">
        <Prose>
          <p>
            Reserve your booth and showcase your organisation to schools,
            educators, and book lovers from across the nation. Each exhibitor
            listing includes a logo, organisation name, short description,
            product category, website, and booth number once assigned.
          </p>
        </Prose>
        <div className="mt-8">
          <Button
            label="Register as an Exhibitor"
            href="/register"
            variant="secondary"
          />
        </div>
      </Section>
    </PageShell>
  );
}
