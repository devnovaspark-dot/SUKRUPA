"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Users, Video, Building2 } from "lucide-react";
import { EVENTS } from "@/lib/data";

const FORMATS = ["All", "Online", "In person"] as const;
const EASE = [0.16, 1, 0.3, 1] as const;

export function EventsList() {
  const [format, setFormat] = useState<(typeof FORMATS)[number]>("All");
  const visible =
    format === "All" ? EVENTS : EVENTS.filter((e) => e.format === format);

  return (
    <div className="space-y-6">
      {/* Animated Sliding Filter Bar with Live Counts */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 bg-white border border-line rounded-full p-1.5 shadow-sm">
          {FORMATS.map((f) => {
            const active = format === f;
            const count =
              f === "All"
                ? EVENTS.length
                : EVENTS.filter((e) => e.format === f).length;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFormat(f)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active ? "text-white" : "text-navy/75 hover:text-navy"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="events-filter-pill"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.38 }}
                    className="absolute inset-0 rounded-full bg-navy shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span>{f}</span>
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
          Showing {visible.length} upcoming {visible.length === 1 ? "event" : "events"}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-[28px] bg-white border border-line p-10 text-center text-muted">
          No events in this format right now.
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((ev, idx) => {
            const isOnline = ev.format === "Online";
            return (
              <motion.div
                key={ev.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.48, delay: idx * 0.05, ease: EASE }}
              >
                <Link
                  href={`/events/${ev.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 rounded-[30px] bg-white border border-line hover:border-brand-blue/40 p-2.5 sm:p-3 gap-4 items-center shadow-[0_6px_24px_rgba(7,38,61,0.04)] hover:shadow-[0_18px_46px_rgba(7,38,61,0.1)] hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Inset Photo */}
                  <div className="lg:col-span-4 relative h-52 lg:h-48 rounded-[22px] overflow-hidden bg-navy">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 text-navy text-[11px] font-bold px-3 py-1 shadow-sm">
                      {isOnline ? (
                        <Video className="w-3 h-3 text-brand-blue" />
                      ) : (
                        <Building2 className="w-3 h-3 text-brand-blue" />
                      )}
                      {ev.format}
                    </span>
                  </div>

                  {/* Content + Date Ticket */}
                  <div className="lg:col-span-6 px-3 sm:px-4 py-1 flex items-start gap-4 sm:gap-5">
                    {/* Calendar Date Badge */}
                    <div className="shrink-0 w-16 rounded-2xl overflow-hidden border border-line bg-cloud text-center shadow-sm">
                      <div className="bg-sun-yellow text-navy text-[10px] font-extrabold uppercase tracking-wider py-1">
                        {ev.month.slice(0, 3)}
                      </div>
                      <div className="py-2 font-display text-2xl font-extrabold text-navy leading-none">
                        {ev.day}
                      </div>
                    </div>

                    <div className="space-y-2 min-w-0">
                      <h3 className="font-display text-2xl font-bold text-navy leading-snug group-hover:text-brand-blue transition-colors">
                        {ev.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {ev.summary}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-semibold text-navy/80">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-mist/80 text-brand-blue px-3 py-1">
                          <Users className="w-3 h-3" />
                          {ev.audience}
                        </span>
                        <span className="inline-flex items-center gap-1 text-muted">
                          <MapPin className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                          {ev.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Skeuomorphic Action */}
                  <div className="lg:col-span-2 px-3 sm:px-4 pb-3 lg:pb-0 flex lg:justify-end">
                    <span className="inline-flex items-center gap-2 rounded-full btn-skeu-navy text-white text-xs font-bold pl-4 pr-1.5 py-1.5 whitespace-nowrap">
                      <span>Register</span>
                      <span className="w-7 h-7 rounded-full badge-skeu-yellow text-navy flex items-center justify-center group-hover:rotate-6 transition-transform">
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                      </span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
