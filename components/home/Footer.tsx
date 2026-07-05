"use client";

import Link from "next/link";

const InstagramIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
  </svg>
);
const PhoneIcon = () => (
  <svg className="w-4 h-4 text-[#D92F20]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const MailIcon = () => (
  <svg className="w-4 h-4 text-[#D92F20]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);
const PinIcon = () => (
  <svg className="w-4 h-4 text-[#D92F20]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Register", href: "/register" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Useful Links",
    links: [
      { label: "Exhibitors", href: "/exhibitors" },
      { label: "Sponsors & Partners", href: "/sponsors" },
      { label: "Schools", href: "/schools" },
      { label: "Programme", href: "/programme" },
    ],
  },
  {
    title: "Event",
    links: [
      { label: "Key Highlights", href: "#highlights" },
      { label: "Why Attend", href: "#why-attend" },
      { label: "Who Should Attend", href: "#who-should-attend" },
      { label: "Gallery", href: "#gallery" },
    ],
  },
];

const socials = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Twitter / X", href: "#" },
  { label: "TikTok", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0d0d0d] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 pt-16 md:pt-20 pb-10">
        {/* Giant gradient wordmark */}
        <p className="text-center font-heading font-black tracking-tight leading-none text-[13vw] md:text-[9rem] bg-gradient-to-b from-white to-zinc-600 bg-clip-text text-transparent select-none">
          FORTHAM 2026
        </p>
        <p className="mt-4 text-center text-zinc-400 font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Advancing Education, Literacy, Publishing, and Knowledge Development in
          Nigeria.
        </p>

        {/* Columns */}
        <div className="mt-14 pt-14 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-12">
          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="text-white font-heading font-bold text-base">
                {column.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-zinc-400 font-sans text-sm hover:text-white transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social Links */}
          <div>
            <h4 className="text-white font-heading font-bold text-base">
              Social Links
            </h4>
            <ul className="mt-5 space-y-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="text-zinc-400 font-sans text-sm hover:text-white transition-colors duration-300"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-bold text-base">
              Contact
            </h4>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href="tel:07077771494"
                  className="flex items-center gap-2.5 text-zinc-300 font-sans text-sm hover:text-white transition-colors duration-300"
                >
                  <PhoneIcon />
                  07077771494
                </a>
              </li>
              <li>
                <a
                  href="mailto:forthameducationexhibition@gmail.com"
                  className="flex items-start gap-2.5 text-zinc-300 font-sans text-sm hover:text-white transition-colors duration-300 break-all"
                >
                  <span className="mt-0.5">
                    <MailIcon />
                  </span>
                  forthameducationexhibition@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-zinc-300 font-sans text-sm">
                <span className="mt-0.5">
                  <PinIcon />
                </span>
                Novare Central Mall, Wuse Zone 5, Abuja
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 font-sans text-sm text-center sm:text-left">
            Copyright &copy;2026 Fortham. All rights reserved.
          </p>
          <p className="gold-glow font-heading font-bold text-sm sm:text-base tracking-wide text-center sm:text-right">
            Organised by Fortham Publishers Limited
          </p>
        </div>
      </div>
    </footer>
  );
}
