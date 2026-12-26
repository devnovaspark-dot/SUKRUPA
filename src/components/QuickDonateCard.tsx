"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Heart } from "lucide-react";

const AMOUNTS = [
  { val: 25, hint: "Supports books & classroom supplies" },
  { val: 50, hint: "Funds after-school SuKalp workshops" },
  { val: 100, hint: "Backs mentoring & global exchanges" },
];

export function QuickDonateCard() {
  const [amount, setAmount] = useState(50);
  const current = AMOUNTS.find((a) => a.val === amount) ?? AMOUNTS[1];

  return (
    <div className="rounded-[24px] bg-white border border-line/90 p-3.5 sm:p-4 shadow-[0_14px_38px_rgba(7,38,61,0.08)] ring-1 ring-inset ring-black/[0.02] space-y-3">
      {/* Top row: Label + live impact hint */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-pale-sun text-navy flex items-center justify-center shrink-0">
            <Heart className="w-3.5 h-3.5 fill-sun-yellow text-navy" />
          </span>
          <p className="font-display text-sm font-bold text-navy leading-tight">
            Support a student today
          </p>
        </div>
        <motion.p
          key={current.val}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="text-[11px] font-semibold text-brand-blue"
        >
          {current.hint}
        </motion.p>
      </div>

      {/* Bottom row: Segmented sliding amount switcher + Donate button */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <div className="flex-1 grid grid-cols-3 rounded-full bg-cloud border border-line p-1">
          {AMOUNTS.map((item) => {
            const active = amount === item.val;
            return (
              <button
                key={item.val}
                type="button"
                aria-pressed={active}
                onClick={() => setAmount(item.val)}
                className={`relative rounded-full py-2 text-sm font-display font-bold transition-colors cursor-pointer ${
                  active ? "text-white" : "text-navy/75 hover:text-navy"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-donate-pill"
                    transition={{ type: "spring", bounce: 0.22, duration: 0.36 }}
                    className="absolute inset-0 rounded-full bg-navy shadow-sm"
                  />
                )}
                <span className="relative z-10">${item.val}</span>
              </button>
            );
          })}
        </div>

        <Link
          href={`/donate?amount=${amount}`}
          className="group inline-flex items-center justify-between sm:justify-center gap-3 rounded-full btn-skeu-yellow text-navy font-bold text-sm pl-5 pr-1.5 py-1.5 transition-all shrink-0"
        >
          <span className="whitespace-nowrap">Donate ${amount}</span>
          <span className="w-8 h-8 rounded-full badge-skeu-dark text-sun-yellow flex items-center justify-center transition-transform group-hover:rotate-6 group-hover:scale-105">
            <ArrowUpRight className="w-4 h-4" strokeWidth={2.4} />
          </span>
        </Link>
      </div>
    </div>
  );
}
