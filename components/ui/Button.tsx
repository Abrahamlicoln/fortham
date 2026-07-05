import Link from "next/link";

type ButtonProps = {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline" | "outline-light" | "primary" | "secondary";
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit";
};

const ArrowUpRight = () => (
  <svg
    className="w-3.5 h-3.5 shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17L17 7" />
    <path d="M9 7h8v8" />
  </svg>
);

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  solid: "bg-[#D92F20] text-white hover:bg-[#b52619]",
  outline:
    "border-2 border-[#202325] text-[#202325] bg-transparent hover:bg-[#202325] hover:text-white",
  "outline-light":
    "border-2 border-white/40 text-white bg-transparent hover:bg-white hover:text-[#0d0d0d]",
  primary: "bg-[#0072BC] text-white hover:bg-[#005a95]",
  secondary: "bg-[#D92F20] text-white hover:bg-[#b52619]",
};

export default function Button({
  label,
  href,
  onClick,
  variant = "solid",
  showArrow = true,
  className = "",
  type = "button",
}: ButtonProps) {
  const classes = `inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-heading font-bold text-sm uppercase tracking-wide transition-all duration-300 select-none ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {label}
      {showArrow && <ArrowUpRight />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
