"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { PROGRAMS } from "@/lib/data";

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProgramsRail() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? PROGRAMS : PROGRAMS.slice(0, 3);
  const remaining = PROGRAMS.length - 3;

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
            Programs
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy leading-[1.06]">
            Seven ways to learn and share
          </h2>
        </div>

        <Link
          href="/programs"
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-sky-mist hover:bg-navy hover:text-white text-navy text-xs font-bold px-4 py-2.5 transition-colors"
        >
          <span>All programs page</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Vertical 3-Column Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence initial={false}>
          {visible.map((program, idx) => (
            <motion.div
              key={program.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.45, delay: idx >= 3 ? (idx - 3) * 0.06 : idx * 0.05, ease: EASE }}
              className="h-full"
            >
              <Link
                href={`/programs/${program.slug}`}
                className="group relative flex flex-col justify-between h-full rounded-[28px] bg-cloud/55 hover:bg-white border border-line hover:border-brand-blue/40 p-2.5 shadow-[0_6px_22px_rgba(7,38,61,0.04)] hover:shadow-[0_20px_48px_rgba(7,38,61,0.11)] transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Inset Photo Frame */}
                <div className="relative h-56 rounded-[22px] overflow-hidden bg-navy">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/58 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full bg-navy/85 backdrop-blur-md text-sun-yellow font-display text-[11px] font-bold px-2.5 py-1">
                        0{idx + 1}
                      </span>
                      <span className="rounded-full bg-white/95 text-navy text-[11px] font-bold px-3 py-1 shadow-sm">
                        {program.audienceLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Body */}
                <div className="p-4 pt-4 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-navy leading-snug group-hover:text-brand-blue transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed line-clamp-2">
                      {program.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-line/80">
                    <span className="text-xs font-bold text-navy group-hover:text-brand-blue transition-colors">
                      Explore program
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white border border-line group-hover:bg-sun-yellow group-hover:border-sun-yellow text-navy flex items-center justify-center transition-all group-hover:rotate-6">
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.3} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Centered View More / Show Less Toggle */}
      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="group inline-flex items-center gap-2.5 rounded-full btn-skeu-navy text-white font-bold text-sm pl-6 pr-2 py-2 transition-all cursor-pointer"
        >
          <span>
            {expanded ? "Show fewer programs" : `View ${remaining} more programs`}
          </span>
          <span className="w-8 h-8 rounded-full badge-skeu-yellow text-navy flex items-center justify-center transition-transform group-hover:scale-105">
            {expanded ? (
              <ChevronUp className="w-4 h-4" strokeWidth={2.4} />
            ) : (
              <ChevronDown className="w-4 h-4" strokeWidth={2.4} />
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
