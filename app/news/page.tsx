import type { Metadata } from "next";
import Image from "next/image";
import { PageShell, Section } from "@/components/ui/PageBits";
import Button from "@/components/ui/Button";
import { articles } from "@/components/news/data";

export const metadata: Metadata = {
  title: "News & Updates | Fortham 2026",
  description:
    "Official updates, press releases, announcements, sponsor news, and exhibitor spotlights for the Fortham National Education and Book Exhibition.",
};

const categories = [
  "Event Updates",
  "Press Releases",
  "Sponsor Announcements",
  "Exhibitor Spotlights",
  "School Participation News",
  "Media Features",
];

export default function NewsPage() {
  return (
    <PageShell
      label="Media"
      title="News and Updates"
      intro="Official updates, press releases, announcements, media coverage, sponsor announcements, exhibitor spotlights, and important notices about the exhibition."
      image="/carousel_lady.png"
    >
      <Section>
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

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a) => (
            <article
              key={a.slug}
              className="border border-zinc-200 rounded-md overflow-hidden flex flex-col"
            >
              <div className="relative h-48 w-full">
                <Image src={a.image} alt={a.title} fill sizes="380px" className="object-cover" />
              </div>
              <div className="p-6 flex flex-col grow">
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-[#0072BC] font-heading font-semibold">
                    {a.category}
                  </span>
                  <span className="text-zinc-400">{a.date}</span>
                </div>
                <h3 className="mt-3 font-heading font-bold text-lg text-[#202325] leading-snug">
                  {a.title}
                </h3>
                <p className="mt-2 text-zinc-600 font-sans text-sm leading-relaxed grow">
                  {a.excerpt}
                </p>
                <div className="mt-5">
                  <Button
                    label="Read More"
                    href={`/news/${a.slug}`}
                    variant="primary"
                    className="!px-5 !py-2.5 !text-xs"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
