import type { Metadata } from "next";
import {
  PageShell,
  Section,
  BulletList,
  FeatureCard,
} from "@/components/ui/PageBits";
import { Lightbulb, GraduationCap } from "@/components/ui/EduDecor";
import AboutIntro from "@/components/about/AboutIntro";

export const metadata: Metadata = {
  title: "About | Fortham National Education and Book Exhibition 2026",
  description:
    "About the Fortham National Education and Book Exhibition — an annual national platform for education, literacy, publishing, and knowledge advancement in Nigeria.",
};

export default function AboutPage() {
  return (
    <PageShell
      label="About"
      title="About Fortham National Education and Book Exhibition"
      intro="An annual national platform created to strengthen Nigeria's reading culture, promote access to credible educational resources, and connect stakeholders within the education and book sectors."
    >
      <Section>
        <AboutIntro />
      </Section>

      <Section className="bg-[#FDFBF7]!">
        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            icon={<Lightbulb className="w-8 h-8" />}
            title="Our Vision"
          >
            To become one of Nigeria&rsquo;s leading national platforms for
            education, literacy, publishing, and knowledge advancement.
          </FeatureCard>
          <FeatureCard
            icon={<GraduationCap className="w-8 h-8" />}
            title="Our Mission"
          >
            To promote reading culture, improve access to quality educational
            resources, support ethical publishing, and create meaningful
            opportunities for collaboration among stakeholders in the education
            and book ecosystem.
          </FeatureCard>
        </div>
      </Section>

      <Section eyebrow="What we set out to do" heading="Our Objectives">
        <BulletList
          columns={2}
          items={[
            "Promote literacy and reading culture.",
            "Connect schools with credible books and learning resources.",
            "Create visibility for publishers, authors, and booksellers.",
            "Support ethical publishing and anti-piracy awareness.",
            "Encourage business networking and partnerships.",
            "Provide a platform for education stakeholders to interact.",
            "Promote educational advancement and knowledge development.",
          ]}
        />
      </Section>
    </PageShell>
  );
}
