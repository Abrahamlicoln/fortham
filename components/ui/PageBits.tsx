import type { ReactNode } from "react";
import Image from "next/image";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import { EduDecorLayer } from "@/components/ui/EduDecor";
import Reveal from "@/components/ui/Reveal";

// Full-page wrapper: navbar, dark decorated header, white body, footer
export function PageShell({
  label,
  title,
  intro,
  image,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  image?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <main className="grow bg-white">
        <PageHeader label={label} title={title} intro={intro} image={image} />
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function PageHeader({
  label,
  title,
  intro,
  image = "/carousel_exhibition.png",
}: {
  label: string;
  title: string;
  intro?: string;
  image?: string;
}) {
  return (
    <section className="relative w-full bg-[#0d0d0d] overflow-hidden pt-[120px] pb-16 md:pt-[150px] md:pb-24">
      {/* Background image with black overlay */}
      <Image
        src={image}
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/75" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-[#0d0d0d]/60"
      />
      <EduDecorLayer />
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <p className="text-[#D92F20] font-heading font-semibold text-sm md:text-base">
          {label}
        </p>
        <h1 className="mt-3 text-white font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 text-zinc-200 font-sans text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}

// White content section with an optional heading
export function Section({
  eyebrow,
  heading,
  children,
  className = "",
}: {
  eyebrow?: string;
  heading?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`w-full bg-white py-14 md:py-20 ${className}`}>
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          {eyebrow && (
            <p className="text-[#D92F20] font-heading font-semibold text-sm md:text-base">
              {eyebrow}
            </p>
          )}
          {heading && (
            <h2 className="mt-3 font-heading font-bold text-2xl sm:text-3xl text-[#202325] tracking-tight">
              {heading}
            </h2>
          )}
          <div className={eyebrow || heading ? "mt-8" : ""}>{children}</div>
        </Reveal>
      </div>
    </section>
  );
}

// Paragraph block
export function Prose({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`space-y-5 text-zinc-600 font-sans text-base leading-relaxed max-w-3xl ${className}`}
    >
      {children}
    </div>
  );
}

// Bulleted list with rounded checkmark markers
export function BulletList({
  items,
  columns = 1,
}: {
  items: string[];
  columns?: 1 | 2;
}) {
  return (
    <ul
      className={`grid gap-x-8 gap-y-4 ${columns === 2 ? "sm:grid-cols-2" : ""}`}
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3.5 text-zinc-700 font-sans text-base leading-relaxed"
        >
          <span className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-[#D92F20] text-white shrink-0 select-none">
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// Bordered feature card (no shadow)
export function FeatureCard({
  icon,
  title,
  children,
}: {
  icon?: ReactNode;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="border border-zinc-200 rounded-xl p-6 bg-white">
      {icon && <div className="text-[#D92F20] mb-4">{icon}</div>}
      <h3 className="font-heading font-bold text-lg text-[#202325]">{title}</h3>
      {children && (
        <p className="mt-2 text-zinc-600 font-sans text-sm leading-relaxed">
          {children}
        </p>
      )}
    </div>
  );
}
