import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Section, BulletList } from "@/components/ui/PageBits";
import Button from "@/components/ui/Button";
import WhyExhibitIntro from "@/components/why-exhibit/WhyExhibitIntro";

export const metadata: Metadata = {
  title: "Why Exhibit | Fortham National Education and Book Exhibition 2026",
  description:
    "Showcase your books, products, services, and educational resources to a targeted audience of schools, educators, students, publishers, and book lovers.",
};

export default function WhyExhibitPage() {
  return (
    <PageShell
      label="For Exhibitors"
      title="Why Exhibit?"
      image="/carousel_man.png"
      intro="Showcase your books, products, services, and educational resources before a targeted audience across Nigeria's education and book ecosystem."
    >
      <Section>
        <WhyExhibitIntro />
      </Section>

      <Section eyebrow="The value" heading="Benefits of Exhibiting" className="bg-[#FDFBF7]!">
        <BulletList
          columns={2}
          items={[
            "Direct access to schools and institutional buyers.",
            "Visibility before educators, students, parents, and book lovers.",
            "Networking with publishers, authors, booksellers, and literacy advocates.",
            "Opportunities for book sales and business deals.",
            "Promotion of new books, products, and services.",
            "Media and online visibility.",
            "Brand recognition within the education and publishing ecosystem.",
            "Participation in national conversations around literacy and education.",
          ]}
        />
      </Section>

      <Section eyebrow="Is this you?" heading="Who Can Exhibit?">
        <BulletList
          columns={2}
          items={[
            "Publishers",
            "Booksellers",
            "Authors",
            "Printers",
            "Education technology companies",
            "Stationery companies",
            "School suppliers",
            "Digital libraries",
            "Literary organisations",
            "NGOs",
            "Educational consultants",
            "Training institutions",
          ]}
        />
        <div className="mt-10">
          <Button
            label="Register as an Exhibitor"
            href="/register"
            variant="secondary"
          />
        </div>
        <p className="mt-4 text-zinc-500 font-sans text-sm">
          Already exhibiting?{" "}
          <Link href="/exhibitors" className="text-[#0072BC] font-semibold">
            See confirmed exhibitors
          </Link>
          .
        </p>
      </Section>
    </PageShell>
  );
}
