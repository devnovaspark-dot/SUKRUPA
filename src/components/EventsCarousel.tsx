"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { EVENTS } from "@/lib/data";
import { ButtonLink } from "./ButtonLink";

const EVENT_IMAGES = [
  "/images/team.jpg",
  "/images/two-girls-desk.jpg",
  "/images/parichaya.jpg",
  "/images/drawing-class.jpg",
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function EventsCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = EVENTS.length;

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 4200);
    return () => clearInterval(timer);
  }, [paused, next]);

  // Build visible pair wrapping cleanly around EVENTS
  const pair = [EVENTS[index], EVENTS[(index + 1) % total]];
  const pairImgs = [
    EVENT_IMAGES[index % EVENT_IMAGES.length],
    EVENT_IMAGES[(index + 1) % EVENT_IMAGES.length],
  ];

  return (
    <div
      className="space-y-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Header with Arrows + View all button */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
            Events Calendar
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
            Coming up next
          </h2>
        </div>

        <ButtonLink href="/events" variant="navy">
          View all events
        </ButtonLink>
      </div>

      {/* Animated Auto-Sliding Pair */}
      <div className="overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ duration: 0.42, ease: EASE }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-4"
          >
            {pair.map((ev, i) => (
              <Link
                key={`${ev.slug}-${i}`}
                href={`/events/${ev.slug}`}
                className="group grid grid-cols-1 sm:grid-cols-12 items-stretch rounded-[28px] border border-line bg-cloud/45 hover:bg-white hover:border-brand-blue/40 hover:shadow-[0_18px_42px_rgba(7,38,61,0.09)] transition-all duration-300 overflow-hidden p-2.5 gap-3 min-h-[195px]"
              >
                <div className="sm:col-span-5 relative min-h-[165px] sm:min-h-full rounded-[22px] overflow-hidden bg-navy">
                  <img
                    src={pairImgs[i]}
                    alt={ev.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-white/95 text-navy text-[10px] font-bold px-2.5 py-1 shadow-sm">
                    {ev.format}
                  </span>
                </div>

                <div className="sm:col-span-7 p-2 sm:p-3 flex flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-blue flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        {ev.dateDisplay}
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-navy leading-snug group-hover:text-brand-blue transition-colors">
                        {ev.title}
                      </h3>
                      <p className="text-xs text-muted line-clamp-2 leading-relaxed pt-0.5">
                        {ev.summary}
                      </p>
                    </div>
                    <span className="shrink-0 w-9 h-9 rounded-full bg-white border border-line group-hover:bg-sun-yellow group-hover:border-sun-yellow text-navy flex items-center justify-center transition-all group-hover:rotate-6">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-line/70">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-navy/75">
                      <MapPin className="w-3 h-3 text-brand-blue" />
                      {ev.audience}
                    </span>
                    <span className="text-xs font-bold text-brand-blue group-hover:underline">
                      Save your place
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination Dots + Arrows Below Cards */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-2">
          {EVENTS.map((ev, i) => {
            const active = i === index;
            return (
              <button
                key={ev.slug}
                type="button"
                aria-label={`Show event ${i + 1}: ${ev.title}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? "w-8 bg-navy"
                    : "w-2 bg-line hover:bg-brand-blue/50"
                }`}
              />
            );
          })}
          <span className="ml-2 text-[11px] font-medium text-muted hidden sm:inline">
            {paused ? "Paused" : "Auto-sliding"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous event"
            className="w-10 h-10 rounded-full btn-skeu-white text-navy flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2.4} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next event"
            className="w-10 h-10 rounded-full btn-skeu-navy text-sun-yellow flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </div>
  );
}
