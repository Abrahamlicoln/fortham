import Link from "next/link";

export default function ViewAllButton({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 shrink-0 border-2 border-[#202325] text-[#202325] rounded-full px-6 py-2.5 font-heading font-bold text-xs uppercase tracking-wide hover:bg-[#202325] hover:text-white transition-all duration-300"
    >
      View All
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17L17 7M9 7h8v8" />
      </svg>
    </Link>
  );
}
