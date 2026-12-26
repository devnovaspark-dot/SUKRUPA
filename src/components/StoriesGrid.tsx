"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";
import { STORIES } from "@/lib/data";

const FILTERS = ["All", "Community story", "Student project", "Testimonial"] as const;
const EASE = [0.16, 1, 0.3, 1] as const;

const labelFor = (f: (typeof FILTERS)[number]) => {
  if (f === "All") return "All";
  if (f === "Community story") return "Community stories";
  if (f === "Student project") return "Student projects";
  return "Testimonials";
};

export function StoriesGrid() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible =
    filter === "All" ? STORIES : STORIES.filter((s) => s.category === filter);

  return (
    <div className="space-y-6">
      {/* Animated Sliding Filter Bar with Live Counts */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 bg-white border border-line rounded-full p-1.5 shadow-sm">
          {FILTERS.map((f) => {
            const active = filter === f;
            const count =
              f === "All"
                ? STORIES.length
                : STORIES.filter((s) => s.category === f).length;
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
                    layoutId="stories-filter-pill"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.38 }}
                    className="absolute inset-0 rounded-full bg-navy shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span>{labelFor(f)}</span>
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
          Showing {visible.length} {visible.length === 1 ? "story" : "stories"}
        </p>
      </div>

      {/* Symmetrical 3-Column Editorial Inset-Photo Grid — ZERO orphan slots! */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((story, idx) => (
          <motion.article
            key={story.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE }}
            className="group rounded-[28px] bg-white border border-line hover:border-brand-blue/40 p-2.5 flex flex-col h-full shadow-[0_6px_22px_rgba(7,38,61,0.04)] hover:shadow-[0_20px_48px_rgba(7,38,61,0.11)] hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="relative h-52 rounded-[22px] overflow-hidden bg-navy">
              <img
                src={story.image}
                alt={story.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/55 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 rounded-full bg-white/95 text-navy text-[10px] font-bold px-3 py-1 shadow-sm">
                {story.category}
              </span>
              {story.category === "Testimonial" && (
                <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-sun-yellow text-navy flex items-center justify-center shadow-sm">
                  <Quote className="w-4 h-4 fill-navy" />
                </span>
              )}
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-bold text-navy leading-snug group-hover:text-brand-blue transition-colors">
                  {story.title}
                </h3>
                <p className="text-xs font-semibold text-brand-blue">{story.subtitle}</p>
                <p className="text-sm text-muted leading-relaxed pt-1 line-clamp-3">
                  {story.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-line/80">
                <span className="text-xs font-bold text-navy">Community highlight</span>
                <span className="w-7 h-7 rounded-full bg-cloud group-hover:bg-sun-yellow text-navy flex items-center justify-center transition-all">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
