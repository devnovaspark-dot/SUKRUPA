"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { PROGRAMS } from "@/lib/data";

const FILTERS = ["All", "Students", "Families", "Adults", "Community"] as const;
const EASE = [0.16, 1, 0.3, 1] as const;

export function ProgramsGrid() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible =
    filter === "All" ? PROGRAMS : PROGRAMS.filter((p) => p.audience === filter);

  const featured = filter === "All" ? visible[0] : null;
  const gridItems = filter === "All" ? visible.slice(1) : visible;

  return (
    <div className="space-y-8">
      {/* Sleek Animated Filter Bar with Live Counts */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 bg-white border border-line rounded-full p-1.5 shadow-sm">
          {FILTERS.map((f) => {
            const active = filter === f;
            const count =
              f === "All"
                ? PROGRAMS.length
                : PROGRAMS.filter((p) => p.audience === f).length;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active ? "text-white" : "text-navy/75 hover:text-navy"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="programs-filter-pill"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.38 }}
                    className="absolute inset-0 rounded-full bg-navy shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span>{f}</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      active
                        ? "bg-sun-yellow text-navy"
                        : "bg-cloud text-muted"
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold text-muted">
          Showing {visible.length} {visible.length === 1 ? "program" : "programs"}
        </p>
      </div>

      {/* Featured Flagship Split Card (when All selected — leaves a spotless 3x2 grid below!) */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <Link
            href={`/programs/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 rounded-[32px] bg-white border border-line overflow-hidden p-2.5 sm:p-3 gap-4 shadow-[0_14px_40px_rgba(7,38,61,0.06)] hover:shadow-[0_24px_56px_rgba(7,38,61,0.12)] hover:border-brand-blue/35 transition-all duration-300"
          >
            <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[340px] rounded-[24px] overflow-hidden bg-navy">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/55 via-transparent to-transparent" />
              <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-sun-yellow text-navy text-[11px] font-extrabold px-3 py-1 shadow-sm">
                  <Sparkles className="w-3 h-3" />
                  Featured · 01
                </span>
                <span className="rounded-full bg-white/95 text-navy text-[11px] font-bold px-3 py-1 shadow-sm">
                  {featured.audienceLabel}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 p-4 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                  Flagship program
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy leading-tight group-hover:text-brand-blue transition-colors">
                  {featured.title}
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {featured.body}
                </p>
                <ul className="space-y-2 pt-1">
                  {featured.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-navy/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-line/80">
                <span className="text-xs font-semibold text-muted">
                  {featured.cadence}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full btn-skeu-navy text-white text-xs sm:text-sm font-bold pl-5 pr-1.5 py-1.5">
                  <span>View program</span>
                  <span className="w-7 h-7 rounded-full badge-skeu-yellow text-navy flex items-center justify-center group-hover:rotate-6 transition-transform">
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                  </span>
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      )}

      {/* Symmetrical 3x2 Editorial Card Grid — ZERO empty slots! */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {gridItems.map((program, i) => {
          const num = filter === "All" ? i + 2 : i + 1;
          return (
            <motion.div
              key={program.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
              className="h-full"
            >
              <Link
                href={`/programs/${program.slug}`}
                className="group flex flex-col justify-between h-full rounded-[28px] bg-white border border-line hover:border-brand-blue/40 p-2.5 shadow-[0_6px_24px_rgba(7,38,61,0.04)] hover:shadow-[0_20px_48px_rgba(7,38,61,0.11)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="relative h-52 rounded-[22px] overflow-hidden bg-navy">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/55 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="rounded-full bg-navy/85 backdrop-blur-md text-sun-yellow font-display text-[11px] font-bold px-2.5 py-1">
                      0{num}
                    </span>
                    <span className="rounded-full bg-white/95 text-navy text-[11px] font-bold px-3 py-1 shadow-sm">
                      {program.audienceLabel}
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <h2 className="font-display text-xl font-bold text-navy leading-snug group-hover:text-brand-blue transition-colors">
                      {program.title}
                    </h2>
                    <p className="text-sm text-muted leading-relaxed line-clamp-2">
                      {program.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-line/80">
                    <span className="text-xs font-bold text-navy group-hover:text-brand-blue transition-colors">
                      Explore program
                    </span>
                    <span className="w-8 h-8 rounded-full bg-cloud group-hover:bg-sun-yellow border border-line group-hover:border-sun-yellow text-navy flex items-center justify-center transition-all group-hover:rotate-6">
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.3} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
