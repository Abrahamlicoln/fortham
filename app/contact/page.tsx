import type { Metadata } from "next";
import { PageShell, Section } from "@/components/ui/PageBits";
import { Icons } from "@/components/registration/config";

export const metadata: Metadata = {
  title: "Contact | Fortham National Education and Book Exhibition 2026",
  description:
    "Contact the Fortham National Education and Book Exhibition for exhibition spaces, sponsorship, school participation, media, partnerships, and enquiries.",
};

const details = [
  {
    icon: Icons.phone,
    label: "Phone / WhatsApp",
    value: "07077771494",
    href: "tel:07077771494",
  },
  {
    icon: Icons.mail,
    label: "Email",
    value: "forthameducationexhibition@gmail.com",
    href: "mailto:forthameducationexhibition@gmail.com",
  },
  {
    icon: Icons.globe,
    label: "Website",
    value: "forthamedubook.com",
    href: "https://forthamedubook.com",
  },
  {
    icon: Icons.pin,
    label: "Venue",
    value: "Novare Central Mall, Wuse Zone 5, Abuja, Nigeria.",
  },
];

const socials = ["Facebook", "Instagram", "YouTube", "Twitter / X", "TikTok"];

export default function ContactPage() {
  return (
    <PageShell
      label="Get in Touch"
      title="Contact Us"
      image="/carousel_lady.png"
      intro="For enquiries regarding exhibition spaces, sponsorship, school participation, media, partnerships, and general information."
    >
      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          {details.map((d) => (
            <div
              key={d.label}
              className="border border-zinc-200 rounded-xl p-6 flex items-start gap-4"
            >
              <span className="w-11 h-11 rounded-lg bg-[#D92F20]/10 text-[#D92F20] flex items-center justify-center shrink-0">
                {d.icon}
              </span>
              <div className="min-w-0">
                <p className="text-zinc-500 font-sans text-sm">{d.label}</p>
                {d.href ? (
                  <a
                    href={d.href}
                    className="mt-1 block font-heading font-bold text-[#202325] hover:text-[#D92F20] transition-colors break-words"
                  >
                    {d.value}
                  </a>
                ) : (
                  <p className="mt-1 font-heading font-bold text-[#202325]">
                    {d.value}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Follow along" heading="Social Media" className="!bg-[#FDFBF7]">
        <div className="flex flex-wrap gap-3">
          {socials.map((s) => (
            <span
              key={s}
              className="border border-zinc-300 rounded-full px-5 py-2 text-sm font-heading font-semibold text-zinc-500"
            >
              {s} &middot; Coming soon
            </span>
          ))}
        </div>
        <p className="mt-6 text-zinc-500 font-sans text-sm">
          Organised by Fortham Publishers Limited.
        </p>
      </Section>
    </PageShell>
  );
}
