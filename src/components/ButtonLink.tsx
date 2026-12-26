import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "yellow" | "navy" | "white" | "blue" | "ghost";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  className?: string;
  fullWidth?: boolean;
  onClick?: () => void;
}

const styles: Record<Variant, { wrap: string; iconBg: string; iconColor: string }> = {
  yellow: {
    wrap: "btn-skeu-yellow text-navy",
    iconBg: "badge-skeu-dark",
    iconColor: "text-sun-yellow",
  },
  navy: {
    wrap: "btn-skeu-navy text-white",
    iconBg: "badge-skeu-yellow",
    iconColor: "text-navy",
  },
  blue: {
    wrap: "btn-skeu-blue text-white",
    iconBg: "badge-skeu-white",
    iconColor: "text-brand-blue",
  },
  white: {
    wrap: "btn-skeu-white text-navy",
    iconBg: "badge-skeu-dark",
    iconColor: "text-white",
  },
  ghost: {
    wrap: "btn-skeu-ghost text-white",
    iconBg: "badge-skeu-white",
    iconColor: "text-navy",
  },
};

export function ButtonLink({
  href,
  children,
  variant = "navy",
  size = "md",
  className = "",
  fullWidth = false,
  onClick,
}: ButtonLinkProps) {
  const s = styles[variant];
  const pad =
    size === "sm"
      ? "pl-4 pr-1.5 py-1.5 text-sm"
      : size === "lg"
      ? "pl-6 pr-2 py-2 text-base"
      : "pl-5 pr-1.5 py-1.5 text-[15px]";
  const badge = size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-9 h-9";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center justify-between gap-3 rounded-full font-semibold transition-all duration-200 ${s.wrap} ${pad} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      <span className="whitespace-nowrap">{children}</span>
      <span
        className={`flex items-center justify-center rounded-full shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:rotate-6 ${s.iconBg} ${s.iconColor} ${badge}`}
      >
        <ArrowUpRight className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} strokeWidth={2.2} />
      </span>
    </Link>
  );
}
