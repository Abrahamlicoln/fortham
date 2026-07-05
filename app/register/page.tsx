import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import RegistrationForm from "@/components/registration/RegistrationForm";

export const metadata: Metadata = {
  title: "Register | Fortham National Education and Book Exhibition 2026",
  description:
    "Register as a visitor, exhibitor, school, sponsor, media, volunteer, or speaker for the Fortham National Education and Book Exhibition 2026.",
};

const perks = [
  "Access to publishers, authors, and booksellers",
  "Discover curriculum-aligned books and resources",
  "Literacy sessions, panels, and workshops",
  "Networking with education stakeholders",
];

export default function RegisterPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />
      <main className="grow bg-white">
        {/* Header with image banner */}
        <section className="relative w-full bg-[#0d0d0d] overflow-hidden pt-[120px] pb-16 md:pt-[150px] md:pb-20">
          <Image
            src="/carousel_exhibition.png"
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
          <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
            <p className="text-[#D92F20] font-heading font-semibold text-sm md:text-base">
              Join Us
            </p>
            <h1 className="mt-3 text-white font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight">
              Register for the Exhibition
            </h1>
            <p className="mt-5 text-zinc-200 font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Choose your registration type below and fill in your details.
              17th &ndash; 19th September 2026, Novare Central Mall, Wuse Zone 5,
              Abuja.
            </p>
          </div>
        </section>

        {/* Two-column: form + sidebar */}
        <section className="w-full py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-14 items-start">
            <Suspense fallback={<div className="bg-white border border-zinc-200 rounded-2xl p-8 animate-pulse h-96" />}>
              <RegistrationForm />
            </Suspense>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-24 space-y-6">
              <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8">
                <h3 className="font-heading font-bold text-lg text-[#202325]">
                  What you get
                </h3>
                <ul className="mt-5 space-y-3">
                  {perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-3 text-zinc-600 font-sans text-sm"
                    >
                      <span className="mt-0.5 flex items-center justify-center w-4 h-4 rounded-full bg-[#D92F20] text-white shrink-0 select-none">
                        <svg
                          className="w-2.5 h-2.5"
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
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8">
                <h3 className="font-heading font-bold text-lg text-[#202325]">
                  Need help?
                </h3>
                <p className="mt-3 text-zinc-600 font-sans text-sm leading-relaxed">
                  For enquiries about registration, exhibition spaces, or
                  partnerships, reach the Organising Committee.
                </p>
                <div className="mt-5 space-y-2 text-sm font-sans">
                  <a
                    href="tel:07077771494"
                    className="block text-[#202325] font-semibold hover:text-[#D92F20] transition-colors"
                  >
                    07077771494
                  </a>
                  <a
                    href="mailto:forthameducationexhibition@gmail.com"
                    className="block text-[#0072BC] hover:text-[#D92F20] transition-colors break-all"
                  >
                    forthameducationexhibition@gmail.com
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
