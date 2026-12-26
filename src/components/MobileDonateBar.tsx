"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

export function MobileDonateBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/donate")) return null;

  return (
    <div className="fixed left-3 right-3 bottom-3 z-30 sm:hidden">
      <Link
        href="/donate"
        className="w-full inline-flex items-center justify-between rounded-full btn-skeu-yellow text-navy font-bold pl-6 pr-2 py-2.5 transition-all"
      >
        <span>Donate today</span>
        <span className="w-9 h-9 rounded-full badge-skeu-dark text-sun-yellow flex items-center justify-center">
          <ArrowUpRight className="w-4 h-4" strokeWidth={2.3} />
        </span>
      </Link>
    </div>
  );
}
