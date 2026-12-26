"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Globe2,
  Sparkles,
} from "lucide-react";
import { BBB_PILLARS } from "@/lib/data";

const EASE = [0.16, 1, 0.3, 1] as const;

export function BbbPillarsStepper() {
  const [active, setActive] = useState(0);
  const current = BBB_PILLARS[active];
  const progress = ((active + 1) / BBB_PILLARS.length) * 100;

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
            <BookOpen className="w-3.5 h-3.5" />
            Seven learning pillars
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
            Every activity follows seven guided steps
          </h2>
        </div>
        <span className="self-start md:self-auto rounded-full bg-white border border-line px-4 py-1.5 text-xs font-semibold text-muted">
          Official pillar names to be supplied
        </span>
      </div>

      {/* Interactive Horizontal Step Rail */}
      <div className="rounded-[28px] bg-white border border-line p-4 sm:p-5 shadow-[0_8px_28px_rgba(7,38,61,0.05)] space-y-4">
        {/* Progress bar */}
        <div className="relative h-1.5 rounded-full bg-cloud overflow-hidden">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.45, ease: EASE }}
            className="h-full rounded-full bg-gradient-to-r from-brand-blue via-sky-mist to-sun-yellow"
          />
        </div>

        {/* 7 Step Buttons */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
          {BBB_PILLARS.map((p, idx) => {
            const isActive = idx === active;
            const isDone = idx < active;
            return (
              <button
                key={p.num}
                type="button"
                onClick={() => setActive(idx)}
                aria-pressed={isActive}
                className={`group flex flex-col items-center gap-1.5 rounded-2xl py-2.5 px-1 sm:px-2 transition-all cursor-pointer border ${
                  isActive
                    ? "bg-navy border-navy text-white shadow-[0_10px_24px_rgba(7,38,61,0.2)]"
                    : isDone
                    ? "bg-sky-mist/70 border-brand-blue/25 text-navy hover:bg-sky-mist"
                    : "bg-cloud/60 border-transparent text-muted hover:bg-cloud hover:text-navy"
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-full font-display text-xs font-extrabold flex items-center justify-center transition-all ${
                    isActive
                      ? "bg-sun-yellow text-navy scale-110 shadow-sm"
                      : isDone
                      ? "bg-brand-blue text-white"
                      : "bg-white border border-line text-navy"
                  }`}
                >
                  {isDone ? <CheckCircle2 className="w-4 h-4" /> : `0${p.num}`}
                </span>
                <span className="hidden md:block text-[11px] font-bold truncate max-w-full">
                  Step {p.num}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Active Step Stage Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.num}
          initial={{ opacity: 0, y: 14, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.99 }}
          transition={{ duration: 0.32, ease: EASE }}
          className="relative rounded-[34px] bg-navy-deep text-white overflow-hidden p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_22px_56px_rgba(4,24,40,0.18)] border border-white/10"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-35" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full bg-brand-blue/30 blur-[100px]" />

          {/* Left Step Number Display */}
          <div className="relative z-10 lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-sun-yellow/15 border border-sun-yellow/35 px-3.5 py-1 text-xs font-bold text-sun-yellow">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Step 0{current.num} of 07</span>
            </div>
            <p className="font-display text-7xl sm:text-8xl font-extrabold tracking-[-0.05em] text-sun-yellow/90 leading-none">
              0{current.num}
            </p>
            <p className="text-xs text-sky-mist/70">
              Click any step above or use the controls to explore the full pathway.
            </p>
          </div>

          {/* Right Content & Controls */}
          <div className="relative z-10 lg:col-span-8 space-y-6">
            <div className="space-y-2.5">
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                {current.title}
              </h3>
              <p className="text-base sm:text-lg text-sky-mist/85 leading-relaxed max-w-2xl">
                {current.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/8 border border-white/12 p-4 flex items-start gap-3">
                <Globe2 className="w-5 h-5 text-sun-yellow shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white">Cross-border format</p>
                  <p className="text-xs text-sky-mist/75 mt-0.5">
                    Guided exchanges pairing students across India and the USA.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-white/8 border border-white/12 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-sun-yellow shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white">Classroom alignment</p>
                  <p className="text-xs text-sky-mist/75 mt-0.5">
                    Clear outcomes so educators can track growth across the term.
                  </p>
                </div>
              </div>
            </div>

            {/* Skeuomorphic Prev / Next Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/12">
              <button
                type="button"
                onClick={() => setActive((i) => Math.max(0, i - 1))}
                disabled={active === 0}
                className="inline-flex items-center gap-2 rounded-full btn-skeu-ghost text-white text-xs sm:text-sm font-bold px-5 py-2.5 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous step</span>
              </button>

              <button
                type="button"
                onClick={() => setActive((i) => (i + 1) % BBB_PILLARS.length)}
                className="inline-flex items-center gap-2 rounded-full btn-skeu-yellow text-navy text-xs sm:text-sm font-bold px-6 py-2.5 cursor-pointer transition-all"
              >
                <span>
                  {active === BBB_PILLARS.length - 1 ? "Back to Step 01" : `Next: Step 0${active + 2}`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
