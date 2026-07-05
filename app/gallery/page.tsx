import type { Metadata } from "next";
import { PageShell, Section } from "@/components/ui/PageBits";
import GalleryGrid, { type Shot } from "@/components/ui/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery | Fortham National Education and Book Exhibition 2026",
  description:
    "Photos and videos from the Fortham National Education and Book Exhibition.",
};

const sections = [
  "Photos",
  "Videos",
  "Media Interviews",
  "Behind the Scenes",
  "Exhibitor Highlights",
];

// First tile spans two columns so five tiles fill two clean rows of three
const shots: Shot[] = [
  { image: "/carousel_exhibition.png", caption: "Exhibition Hall", span: "sm:col-span-2 lg:col-span-2" },
  { image: "/carousel_lady.png", caption: "Young Readers" },
  { image: "/carousel_man.png", caption: "Book Discovery" },
  { image: "/hero-speaker.png", caption: "Speaker Sessions" },
  { image: "/countdown1-1.webp", caption: "Behind the Scenes" },
];

export default function GalleryPage() {
  return (
    <PageShell
      label="Media"
      title="Gallery"
      image="/carousel_man.png"
      intro="Photos and videos from the Fortham National Education and Book Exhibition will be uploaded here."
    >
      <Section>
        <div className="flex flex-wrap gap-3">
          {sections.map((s) => (
            <span
              key={s}
              className="border border-zinc-300 rounded-full px-5 py-2 text-sm font-heading font-semibold text-[#202325]"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="mt-10">
          <GalleryGrid shots={shots} />
        </div>
        <p className="mt-8 text-zinc-500 font-sans text-sm">
          Photos and videos from the 2026 exhibition will be added here after
          the event. Click any image to view it larger.
        </p>
      </Section>
    </PageShell>
  );
}
