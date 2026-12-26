"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { RESOURCES } from "@/lib/data";

const CATS = ["All", "News", "Article", "Guide"] as const;
const EASE = [0.16, 1, 0.3, 1] as const;

export function ResourcesList() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const visible =
    cat === "All" ? RESOURCES : RESOURCES.filter((r) => r.category === cat);

  return (
    <div className="space-y-6">
      {/* Animated Sliding Filter Bar with Live Counts */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 bg-white border border-line rounded-full p-1.5 shadow-sm">
          {CATS.map((c) => {
            const active = cat === c;
            const count =
              c === "All"
                ? RESOURCES.length
                : RESOURCES.filter((r) => r.category === c).length;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCat(c)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active ? "text-white" : "text-navy/75 hover:text-navy"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="resources-filter-pill"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.38 }}
                    className="absolute inset-0 rounded-full bg-navy shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span>{c === "All" ? "All" : c === "News" ? "News" : `${c}s`}</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      active ? "bg-sun-yellow text-navy" : "bg-cloud text-muted"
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
          Showing {visible.length} {visible.length === 1 ? "resource" : "resources"}
        </p>
      </div>

      {/* Inset-Framed Editorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {visible.map((item, idx) => (
          <motion.div
            key={item.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
            className="h-full"
          >
            <Link
              href={`/resources/${item.slug}`}
              className="group rounded-[28px] bg-white border border-line hover:border-brand-blue/40 p-2.5 flex flex-col h-full shadow-[0_6px_22px_rgba(7,38,61,0.04)] hover:shadow-[0_20px_48px_rgba(7,38,61,0.11)] hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="relative h-52 rounded-[22px] overflow-hidden bg-navy">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/50 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="rounded-full bg-white/95 text-navy text-[10px] font-bold px-3 py-1 shadow-sm">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-navy/80 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-1">
                    <Clock className="w-3 h-3 text-sun-yellow" />
                    {item.readTime}
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                    {item.date}
                  </p>
                  <h3 className="font-display text-xl font-bold text-navy leading-snug group-hover:text-brand-blue transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed line-clamp-2">
                    {item.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-line/80">
                  <span className="text-xs font-bold text-navy group-hover:text-brand-blue transition-colors">
                    Read article
                  </span>
                  <span className="w-8 h-8 rounded-full bg-cloud group-hover:bg-sun-yellow border border-line group-hover:border-sun-yellow text-navy flex items-center justify-center transition-all group-hover:rotate-6">
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.3} />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
