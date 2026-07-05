"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type MenuItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const menuItems: MenuItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About", href: "/about" },
      { label: "Why exhibit?", href: "/why-exhibit" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    label: "Participate",
    href: "/register",
    children: [
      { label: "Register", href: "/register" },
      { label: "Exhibitors", href: "/exhibitors" },
      { label: "Sponsors & partners", href: "/sponsors" },
      { label: "Schools", href: "/schools" },
    ],
  },
  {
    label: "Event",
    href: "/programme",
    children: [
      { label: "Programme", href: "/programme" },
      { label: "Speakers", href: "/speakers" },
      { label: "Visit", href: "/visit" },
    ],
  },
  {
    label: "Media",
    href: "/news",
    children: [
      { label: "News", href: "/news" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

// Shared menu links with hover dropdowns
function NavLinks() {
  return (
    <nav className="flex items-center justify-center gap-6 lg:gap-8 font-sans font-semibold text-sm">
      {menuItems.map((item) =>
        item.children ? (
          <div key={item.label} className="relative group">
            <Link
              href={item.href}
              className="flex items-center gap-1 hover:text-[#D92F20] transition-colors py-2 whitespace-nowrap"
            >
              {item.label}
              <svg className="w-2.5 h-2.5 opacity-70 ml-0.5 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
            <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 z-50">
              <div className="bg-white rounded-2xl shadow-xl ring-1 ring-black/5 py-3 min-w-[210px] flex flex-col">
                {item.children.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    className="px-6 py-2.5 text-[15px] font-semibold text-[#202325] hover:text-[#D92F20] hover:bg-red-50 transition-colors whitespace-nowrap"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <Link
            key={item.label}
            href={item.href}
            className="hover:text-[#D92F20] transition-colors py-2 whitespace-nowrap"
          >
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-0" : "pt-4 md:pt-6 px-2 bg-transparent"
      }`}
    >
      {/* ── Desktop ─────────────────────────────────────────────── */}
      {scrolled ? (
        // Full-width sticky bar
        <div className="hidden md:flex items-center h-16 w-full max-w-7xl mx-auto px-6 text-[#202325] select-none">
          <Link href="/" className="flex items-center shrink-0">
            <img src="/logo.png" alt="Fortham Publishers Limited" className="h-11 w-auto object-contain" />
          </Link>
          <div className="flex-1 flex justify-center">
            <NavLinks />
          </div>
          <Link
            href="/register"
            className="shrink-0 inline-flex items-center justify-center bg-[#40ABE1] text-white font-heading font-medium text-sm h-10 px-5 rounded-full hover:bg-[#0072BC] transition-all duration-300 whitespace-nowrap"
          >
            Register to Attend
          </Link>
        </div>
      ) : (
        // Floating capsule design
        <div className="hidden md:block relative w-full max-w-7xl mx-auto select-none">
          <div className="relative w-full" style={{ height: "70px" }}>
            <div
              className="absolute inset-0 bg-white z-20 pointer-events-none"
              style={{ clipPath: "path('M 0 20 Q 0 0 20 0 L 150 0 L 210 70 L 20 70 Q 0 70 0 50 Z')" }}
            />
            <div
              className="absolute inset-0 bg-white z-10 rounded-tr-[35px] rounded-br-[35px] pointer-events-none"
              style={{ clipPath: "polygon(150px 0, 100% 0, 100% 100%, 210px 100%)" }}
            />
            <div className="absolute inset-0 flex items-center pl-[230px] pr-6 text-[#202325] z-30">
              <div className="flex-1">
                <NavLinks />
              </div>
              <div className="flex items-center shrink-0 ml-2">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center bg-[#40ABE1] text-white font-heading font-medium text-sm h-10 px-5 rounded-full hover:bg-[#0072BC] transition-all duration-300 whitespace-nowrap"
                >
                  Register to Attend
                </Link>
              </div>
            </div>
            <div className="absolute left-0 top-0 bottom-0 w-[210px] z-30 flex items-center pl-5 lg:pl-8">
              <Link href="/" className="flex items-center select-none">
                <img src="/logo.png" alt="Fortham Publishers Limited" className="h-50 w-auto object-contain" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── Mobile ──────────────────────────────────────────────── */}
      <div className={`md:hidden w-full relative z-30 ${scrolled ? "px-2 py-2" : ""}`}>
        <div
          className={`w-full bg-white text-[#202325] h-[60px] flex items-center justify-between px-5 ${
            scrolled
              ? "border-b border-zinc-100"
              : "border border-zinc-100 rounded-3xl shadow-md"
          }`}
        >
          <Link href="/" className="flex items-center select-none">
            <img src="/logo.png" alt="Fortham Publishers Limited" className="h-9 w-auto object-contain" />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#202325] hover:opacity-85"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="absolute top-[72px] left-2 right-2 bg-white text-[#202325] rounded-3xl p-6 shadow-xl z-50 flex flex-col gap-1 font-sans font-semibold text-[15px] max-h-[70vh] overflow-y-auto">
            {menuItems.map((item) =>
              item.children ? (
                <div key={item.label} className="flex flex-col border-b border-gray-100 pb-2 mb-1">
                  <span className="pt-2 pb-1 text-[11px] uppercase tracking-wider text-zinc-400">
                    {item.label}
                  </span>
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2 pl-3 hover:text-[#D92F20] transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-gray-100 hover:text-[#D92F20] transition-colors"
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full mt-4 flex items-center justify-center bg-[#40ABE1] text-white font-heading font-medium text-sm h-12 rounded-full hover:bg-[#0072BC] transition-all duration-300"
            >
              Register to Attend
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
