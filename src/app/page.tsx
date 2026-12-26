"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe2,
  HeartHandshake,
  Sparkles,
  Users,
  GraduationCap,
  BookOpen,
} from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { QuickDonateCard } from "@/components/QuickDonateCard";
import { VisitorJourneyTabs } from "@/components/VisitorJourneyTabs";
import { ProgramsRail } from "@/components/ProgramsRail";
import { EventsCarousel } from "@/components/EventsCarousel";
import {
  Reveal,
  ParallaxImage,
  CountUpNumber,
} from "@/components/MotionPrimitives";

const EASE = [0.16, 1, 0.3, 1] as const;

const MARQUEE_ITEMS = [
  "No dream left behind",
  "Buddies Beyond Borders",
  "SuKalp Life Skills",
  "7 Learning Pillars",
  "Honesty & Respect",
  "Natural Farming",
  "Women’s Entrepreneurship",
  "Global Classrooms",
];

// Unique non-repeating photography for the Impact mosaic
const IMPACT_MOSAIC = [
  {
    category: "Student project",
    title: "Finding a voice on stage",
    subtitle: "Weekly acting & confidence sessions",
    image: "/images/theatre-workshop.jpg",
  },
  {
    category: "Life skills",
    title: "Learning beyond textbooks",
    subtitle: "SuKalp after-school workshops",
    image: "/images/life-skills.jpg",
  },
  {
    category: "Student art",
    title: "A wall full of new artists",
    subtitle: "Color, pattern & creative pride",
    image: "/images/students-artwork.jpg",
  },
  {
    category: "Community joy",
    title: "Friendships built to last",
    subtitle: "Everyday moments in Bengaluru",
    image: "/images/laughing.jpg",
  },
];

export default function HomePage() {
  return (
    <div className="pt-1">
      {/* 1. UNFORGETTABLE EDITORIAL BENTO HERO — Bright, dynamic, architectural, zero dark-banner cliché */}
      <section className="relative px-3 sm:px-5 pt-2 pb-4 bg-cloud bg-dots-light overflow-hidden">
        {/* Soft atmospheric sun & sky washes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] w-[520px] h-[520px] rounded-full bg-sun-yellow/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-[460px] h-[460px] rounded-full bg-brand-blue/12 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[540px] lg:min-h-[575px]">
          {/* LEFT: Monumental Typography Stage + Clean Inline Donate Bar */}
          <div className="lg:col-span-6 space-y-6 py-4 lg:py-6">
            {/* Sculptural Headline with Custom Sun-Yellow Highlight */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
              className="font-display text-[clamp(3.1rem,6.4vw,5.3rem)] font-extrabold tracking-[-0.045em] text-navy leading-[0.95]"
            >
              No dream <br />
              <span className="relative inline-block mt-1">
                <span className="relative z-10">left behind</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.52, ease: EASE }}
                  aria-hidden="true"
                  className="origin-left absolute -inset-x-2 bottom-1 sm:bottom-2 h-[38%] rounded-xl bg-sun-yellow/85 -z-0 -rotate-[1deg]"
                />
              </span>
            </motion.h1>

            {/* Crisp Editorial Subcopy */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.26, ease: EASE }}
              className="text-base sm:text-lg text-muted max-w-lg leading-relaxed"
            >
              SUKRUPA USA bridges classrooms in Bengaluru and the United States — empowering children from every background to learn, lead, and rise together.
            </motion.p>

            {/* Primary Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: EASE }}
              className="flex flex-wrap items-center gap-3"
            >
              <ButtonLink href="/community" variant="navy" size="lg">
                Get involved
              </ButtonLink>
              <ButtonLink href="/about" variant="white" size="lg">
                Our story
              </ButtonLink>
            </motion.div>

            {/* Compact Dark Quick-Donate Dock */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.44, ease: EASE }}
              className="pt-2 max-w-[540px]"
            >
              <QuickDonateCard />
            </motion.div>
          </div>

          {/* RIGHT: Refined 3-Photo Overlapping Editorial Collage — NO floating card, crisp depth */}
          <div className="lg:col-span-6 relative h-[440px] sm:h-[500px] lg:h-[530px]">
            {/* Primary Tall Vivid Portrait Card */}
            <motion.div
              initial={{ opacity: 0, y: 26, rotate: -2.5, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, rotate: -1.5, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.14, ease: EASE }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              className="absolute left-0 top-3 bottom-3 w-[61%] rounded-[32px] overflow-hidden border-[6px] border-white shadow-[0_28px_68px_rgba(7,38,61,0.18)] bg-navy z-10 hover:z-30 transition-shadow duration-300"
            >
              <img
                src="/images/wave.jpg"
                alt="Smiling students waving together in Bengaluru"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/72 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <div>
                  <p className="font-display text-sm font-bold leading-tight">
                    Holistic Learning
                  </p>
                  <p className="text-[11px] text-white/80">
                    Education · Life skills · Joy
                  </p>
                </div>
                <span className="rounded-full bg-sun-yellow text-navy text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 shadow-sm">
                  India
                </span>
              </div>
            </motion.div>

            {/* Top-Right Angled US Classroom Card */}
            <motion.div
              initial={{ opacity: 0, x: 24, y: -12, rotate: 5 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 3 }}
              transition={{ duration: 0.78, delay: 0.26, ease: EASE }}
              whileHover={{ rotate: 0, scale: 1.04 }}
              className="absolute right-0 top-1 w-[46%] h-[46%] rounded-[28px] overflow-hidden border-[6px] border-white shadow-[0_24px_56px_rgba(7,38,61,0.18)] bg-navy z-20 hover:z-30 transition-shadow duration-300"
            >
              <img
                src="/images/us-class.jpg"
                alt="A partner classroom in the United States"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/65 via-transparent to-transparent" />
              <span className="absolute bottom-3 right-3 rounded-full bg-white text-navy text-[10px] font-extrabold px-3 py-1 shadow-sm">
                US Classroom
              </span>
            </motion.div>

            {/* Bottom-Right Angled Friends Card */}
            <motion.div
              initial={{ opacity: 0, x: 24, y: 18, rotate: -4 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: -2.5 }}
              transition={{ duration: 0.8, delay: 0.34, ease: EASE }}
              whileHover={{ rotate: 0, scale: 1.04 }}
              className="absolute right-1 bottom-1 w-[46%] h-[46%] rounded-[28px] overflow-hidden border-[6px] border-white shadow-[0_26px_60px_rgba(7,38,61,0.2)] bg-navy z-20 hover:z-30 transition-shadow duration-300"
            >
              <img
                src="/images/five-friends.jpg"
                alt="Five smiling friends in Bengaluru"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/65 via-transparent to-transparent" />
              <span className="absolute bottom-3 right-3 rounded-full bg-sun-yellow text-navy text-[10px] font-extrabold px-3 py-1 shadow-sm">
                Buddies Abroad
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. REAL ANGLED CROSS-RIBBON MARQUEE — kinetic, tactile, layered */}
      <div className="relative overflow-hidden py-7 sm:py-9 -mt-2">
        {/* Back accent ribbon (sun yellow, angled opposite) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-[-4%] top-1/2 -translate-y-1/2 h-11 sm:h-12 bg-sun-yellow rotate-[1.4deg] shadow-md opacity-95"
        />
        {/* Front live scrolling ribbon (deep navy, angled) */}
        <div className="relative -rotate-[1.1deg] mx-[-2%] shadow-[0_14px_34px_rgba(4,24,40,0.22)]">
          <div className="marquee-wrap overflow-hidden bg-navy-deep text-white py-3.5 sm:py-4 border-y border-white/15">
            <div className="animate-marquee flex items-center">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
                (label, i) => (
                  <div
                    key={`${label}-${i}`}
                    className="flex items-center gap-7 pr-7 whitespace-nowrap"
                  >
                    <span className="font-display text-sm sm:text-[15px] font-extrabold uppercase tracking-[0.06em] text-white">
                      {label}
                    </span>
                    <Sparkles className="w-4 h-4 text-sun-yellow shrink-0" />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. VISITOR JOURNEYS — on soft cloud canvas */}
      <section className="px-3 sm:px-5 py-10 sm:py-12 bg-cloud">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <VisitorJourneyTabs />
          </Reveal>
        </div>
      </section>

      {/* 4. BUDDIES BEYOND BORDERS — Signature Connected Classrooms Showcase */}
      <section className="px-3 sm:px-5 py-2 bg-cloud">
        <div className="mx-auto max-w-[1440px]">
          <Reveal direction="scale">
            <div className="relative rounded-[36px] bg-navy-deep text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_28px_72px_rgba(4,24,40,0.22)] border border-white/10">
              {/* Atmospheric background textures */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-40" />
              <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-brand-blue/30 blur-[120px]" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-sun-yellow/12 blur-[120px]" />

              {/* Left Editorial Copy + Unified Glass Metrics Bar */}
              <div className="relative z-10 lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-7">
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-sun-yellow/12 border border-sun-yellow/35 px-3.5 py-1.5 text-xs font-bold text-sun-yellow">
                    <Globe2 className="w-3.5 h-3.5" />
                    <span>Flagship global program</span>
                  </div>

                  <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.0]">
                    Buddies Beyond <br />
                    <span className="text-sun-yellow">Borders</span>
                  </h2>

                  <p className="text-sm sm:text-base text-sky-mist/80 leading-relaxed max-w-md">
                    A classroom in Bengaluru. A classroom in the USA. Students meet live, exchange cultures, and build real-world projects side by side.
                  </p>

                  {/* Unified single glass metrics strip (zero boxy clutter) */}
                  <div className="rounded-2xl bg-white/[0.06] border border-white/12 backdrop-blur-md grid grid-cols-3 divide-x divide-white/10 max-w-lg">
                    {[
                      { icon: BookOpen, k: "7", v: "Pillars" },
                      { icon: Users, k: "K–12", v: "Age groups" },
                      { icon: Globe2, k: "Global", v: "Chapters" },
                    ].map((stat) => {
                      const Icon = stat.icon;
                      return (
                        <div key={stat.v} className="p-3.5 sm:p-4 text-center sm:text-left">
                          <div className="inline-flex items-center gap-1.5 text-sun-yellow mb-1">
                            <Icon className="w-3.5 h-3.5" />
                            <span className="font-display text-xl sm:text-2xl font-extrabold text-white leading-none">
                              {stat.k}
                            </span>
                          </div>
                          <p className="text-[11px] font-medium text-sky-mist/65">
                            {stat.v}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <ButtonLink href="/buddies-beyond-borders" variant="yellow" size="lg">
                    Explore the program
                  </ButtonLink>
                  <ButtonLink href="/buddies-beyond-borders#chapter" variant="ghost" size="lg">
                    Start a chapter
                  </ButtonLink>
                </div>
              </div>

              {/* Right Connected Classrooms Bridge Visual — seamless canvas, zero harsh divider */}
              <div className="relative z-10 lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-center gap-5">
                {/* Connection Route Header */}
                <div className="flex items-center justify-between gap-3 px-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-white">
                    <span className="w-2 h-2 rounded-full bg-white" />
                    <span>United States</span>
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="h-[1px] flex-1 border-t border-dashed border-sun-yellow/55" />
                    <span className="inline-flex items-center gap-1 rounded-full bg-sun-yellow text-navy px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                      Paired Live
                    </span>
                    <div className="h-[1px] flex-1 border-t border-dashed border-sun-yellow/55" />
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-sun-yellow">
                    <span>Bengaluru</span>
                    <span className="w-2 h-2 rounded-full bg-sun-yellow animate-pulse" />
                  </div>
                </div>

                {/* Staggered Dual Classroom Frames with Clean Center Bridge Icon */}
                <div className="relative grid grid-cols-2 gap-4 items-center">
                  <div className="group relative h-[250px] sm:h-[285px] rounded-[26px] overflow-hidden border-2 border-white/20 bg-navy shadow-[0_24px_50px_rgba(4,24,40,0.45)] -translate-y-2">
                    <ParallaxImage
                      src="/images/us-class.jpg"
                      alt="A classroom in the USA"
                      className="w-full h-full"
                      offset={18}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/88 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5">
                      <span className="inline-block rounded-full bg-white text-navy text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 mb-1">
                        USA Chapter
                      </span>
                      <p className="text-xs font-semibold text-white/95 leading-snug">
                        Curiosity &amp; teamwork
                      </p>
                    </div>
                  </div>

                  {/* Clean Center Connection Badge */}
                  <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-navy-deep border-2 border-sun-yellow text-sun-yellow items-center justify-center shadow-[0_0_24px_rgba(245,193,35,0.35)]">
                    <Globe2 className="w-4 h-4" />
                  </div>

                  <div className="group relative h-[250px] sm:h-[285px] rounded-[26px] overflow-hidden border-2 border-sun-yellow/45 bg-navy shadow-[0_24px_50px_rgba(4,24,40,0.45)] translate-y-2">
                    <ParallaxImage
                      src="/images/five-friends.jpg"
                      alt="Students smiling together in Bengaluru"
                      className="w-full h-full"
                      offset={-18}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/88 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5">
                      <span className="inline-block rounded-full bg-sun-yellow text-navy text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 mb-1">
                        India Chapter
                      </span>
                      <p className="text-xs font-semibold text-white/95 leading-snug">
                        Stories &amp; friendship
                      </p>
                    </div>
                  </div>
                </div>

                {/* Clean 3-column mini-feature footer bar */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
                  {["Live exchanges", "Cultural festivals", "Joint projects"].map((tag) => (
                    <div key={tag} className="inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold text-sky-mist/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-sun-yellow shrink-0" />
                      <span>{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SEVEN PROGRAMS — FULL-BLEED CRISP WHITE BAND with clean inset cards */}
      <section className="bg-white border-y border-line/80 py-12 sm:py-14 px-3 sm:px-5 mt-8">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <ProgramsRail />
          </Reveal>
        </div>
      </section>

      {/* 6. IMPACT & STORIES — Editorial Magazine Spread */}
      <section className="px-3 sm:px-5 py-12 sm:py-14 bg-cloud">
        <div className="mx-auto max-w-[1440px] space-y-6">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                  Impact &amp; Stories
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy leading-[1.06]">
                  Small steps, seen up close
                </h2>
              </div>
              <ButtonLink href="/impact" variant="navy">
                All stories &amp; reports
              </ButtonLink>
            </div>
          </Reveal>

          {/* Unified Architectural Metrics Strip — crisp hairlines, zero boxy clutter */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="rounded-[28px] bg-white border border-line shadow-[0_10px_34px_rgba(7,38,61,0.05)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line overflow-hidden"
          >
            <div className="p-6 sm:p-7 flex items-start gap-4 hover:bg-cloud/60 transition-colors">
              <span className="w-11 h-11 rounded-2xl bg-pale-sun text-navy flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </span>
              <div>
                <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] text-navy tabular-nums leading-none">
                  <CountUpNumber target={235} />
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue mt-2">
                  SuKalp Program
                </p>
                <p className="text-xs sm:text-sm text-muted mt-0.5 leading-snug">
                  Pre-teens and teenagers building life skills after school
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex items-start gap-4 hover:bg-cloud/60 transition-colors">
              <span className="w-11 h-11 rounded-2xl bg-sky-mist text-brand-blue flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] text-navy tabular-nums leading-none">
                  <CountUpNumber target={80} />
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue mt-2">
                  Turning Point Initiative
                </p>
                <p className="text-xs sm:text-sm text-muted mt-0.5 leading-snug">
                  Students mentored from school into college and careers
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex items-start gap-4 hover:bg-cloud/60 transition-colors">
              <span className="w-11 h-11 rounded-2xl bg-navy text-sun-yellow flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] text-navy tabular-nums leading-none">
                  5–9
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue mt-2">
                  After-School Reach
                </p>
                <p className="text-xs sm:text-sm text-muted mt-0.5 leading-snug">
                  Grades served through holistic daily activities &amp; care
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bento Stories Grid — Guaranteed visible animations + rich craft */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Featured Testimonial (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: EASE }}
              className="lg:col-span-6"
            >
              <Link
                href="/impact"
                className="group relative block rounded-[32px] overflow-hidden min-h-[420px] lg:min-h-[480px] h-full bg-navy shadow-[0_18px_48px_rgba(7,38,61,0.14)]"
              >
                <img
                  src="/images/college.jpg"
                  alt="Komathi — From first grade to a business degree"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#041828]/96 via-[#07263D]/45 to-transparent"
                />
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                  <span className="rounded-full bg-sun-yellow text-navy text-xs font-bold px-3.5 py-1.5 shadow-sm">
                    Featured testimonial
                  </span>
                  <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center group-hover:bg-sun-yellow group-hover:text-navy group-hover:border-sun-yellow transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <div className="absolute bottom-7 left-7 right-7 text-white space-y-4">
                  <span className="font-display text-6xl leading-none text-sun-yellow/80 select-none block -mb-6">
                    “
                  </span>
                  <blockquote className="font-display text-2xl sm:text-[28px] font-bold leading-snug">
                    I was part of many extracurricular activities that were interesting and fun, which helped me to grow creatively.
                  </blockquote>
                  <div className="flex items-center justify-between pt-3 border-t border-white/20 text-sm">
                    <div>
                      <span className="font-bold text-white">Komathi</span>
                      <span className="text-sky-mist/80"> · B.Com graduate</span>
                    </div>
                    <span className="text-xs font-bold text-sun-yellow group-hover:underline">
                      Read journey →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Right 2x2 Story Mosaic (6 cols) — Direct whileInView so NEVER blank! */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {IMPACT_MOSAIC.map((story, idx) => (
                <motion.div
                  key={story.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                  className="h-full"
                >
                  <Link
                    href="/impact"
                    className="group relative flex flex-col rounded-[26px] bg-white border border-line p-2.5 h-full shadow-[0_8px_28px_rgba(7,38,61,0.05)] hover:shadow-[0_18px_44px_rgba(7,38,61,0.12)] hover:border-brand-blue/35 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative h-36 sm:h-40 rounded-[20px] overflow-hidden bg-navy">
                      <img
                        src={story.image}
                        alt={story.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-full bg-white/95 text-navy text-[10px] font-bold px-2.5 py-1 shadow-sm">
                        {story.category}
                      </span>
                    </div>
                    <div className="p-3 pt-3.5 flex-1 flex items-end justify-between gap-2">
                      <div className="space-y-0.5">
                        <h3 className="font-display text-base font-bold text-navy leading-snug group-hover:text-brand-blue transition-colors">
                          {story.title}
                        </h3>
                        <p className="text-[11px] text-muted leading-snug">
                          {story.subtitle}
                        </p>
                      </div>
                      <span className="shrink-0 w-7 h-7 rounded-full bg-cloud group-hover:bg-sun-yellow text-navy flex items-center justify-center transition-all group-hover:rotate-6">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. UPCOMING EVENTS — Auto-Sliding Carousel with Arrows */}
      <section className="bg-white border-t border-line/80 py-12 sm:py-14 px-3 sm:px-5">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <EventsCarousel />
          </Reveal>
        </div>
      </section>

      {/* 8. BOLD CLOSING CTA */}
      <section className="px-3 sm:px-5 pt-2 pb-4 bg-white">
        <div className="mx-auto max-w-[1440px]">
          <Reveal direction="scale">
            <div className="relative rounded-[36px] overflow-hidden bg-brand-blue text-white p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-[0_24px_60px_rgba(0,102,169,0.22)]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-35" />
              <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-sun-yellow/30 blur-[110px]" />
              <div className="relative z-10 lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3.5 py-1.5 text-xs font-bold text-white">
                  <HeartHandshake className="w-4 h-4 text-sun-yellow" />
                  <span>Join our community</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.05]">
                  Every classroom, volunteer, and gift moves a child forward
                </h2>
                <p className="text-base text-white/85 max-w-2xl leading-relaxed">
                  Start a school chapter, share your skills as a mentor, or support SUKRUPA USA directly.
                </p>
              </div>
              <div className="relative z-10 lg:col-span-4 flex flex-wrap lg:flex-col items-start lg:items-end gap-3">
                <ButtonLink href="/donate" variant="yellow" size="lg">
                  Donate today
                </ButtonLink>
                <ButtonLink href="/contact" variant="ghost" size="lg">
                  Talk to our team
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
