import type { Metadata } from "next";
import React from "react";
import { FileDown, Play, Sparkles, Users, GraduationCap, BookOpen } from "lucide-react";
import { REPORTS } from "@/lib/data";
import { StoriesGrid } from "@/components/StoriesGrid";
import { ButtonLink } from "@/components/ButtonLink";
import {
  Reveal,
  Stagger,
  StaggerItem,
  CountUpNumber,
  ParallaxImage,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Impact & Stories",
  description:
    "Community stories, student projects, testimonials, photography, and annual reports from SUKRUPA USA.",
};

const GALLERY = [
  { src: "/images/art-class.jpg", alt: "Students in an art class" },
  { src: "/images/crowns-assembly.jpg", alt: "School assembly celebration" },
  { src: "/images/number-hats.jpg", alt: "Young children learning numbers" },
  { src: "/images/roadside.jpg", alt: "Community outreach" },
];

export default function ImpactPage() {
  return (
    <div className="pt-2">
      {/* 1. VIVID EDITORIAL HERO — Replaces the boring plain dark box! */}
      <section className="relative px-3 sm:px-5 pt-4 pb-8 bg-cloud bg-dots-light overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[8%] w-[460px] h-[460px] rounded-full bg-sun-yellow/18 blur-[120px]"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <Reveal direction="right" className="lg:col-span-6 space-y-5 py-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-line px-3.5 py-1.5 text-xs font-bold text-brand-blue shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-sun-yellow" />
                <span>Impact &amp; Stories</span>
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.04em] text-navy leading-[0.98]">
                Small steps,{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">seen up close</span>
                  <span
                    aria-hidden="true"
                    className="absolute -inset-x-1.5 bottom-1 h-[34%] rounded-lg bg-sun-yellow/80 -z-0 -rotate-[0.8deg]"
                  />
                </span>
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-lg">
                Real journeys from classrooms, workshops, and communities across Bengaluru and the United States.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="#stories" variant="navy" size="lg">
                  Read stories
                </ButtonLink>
                <ButtonLink href="#reports" variant="white" size="lg">
                  Annual reports
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.08} className="lg:col-span-6 grid grid-cols-12 gap-3.5 h-[300px] sm:h-[360px]">
              <div className="col-span-7 relative rounded-[28px] overflow-hidden border-[5px] border-white shadow-[0_22px_54px_rgba(7,38,61,0.14)] bg-navy">
                <ParallaxImage
                  src="/images/arms-raised.jpg"
                  alt="Students celebrating together"
                  className="w-full h-full"
                  offset={18}
                />
              </div>
              <div className="col-span-5 relative rounded-[28px] overflow-hidden border-[5px] border-white shadow-[0_22px_54px_rgba(7,38,61,0.14)] bg-navy">
                <ParallaxImage
                  src="/images/two-girls-laughing.jpg"
                  alt="Two students smiling warmly"
                  className="w-full h-full"
                  offset={-18}
                />
              </div>
            </Reveal>
          </div>

          {/* Unified Architectural Metrics Strip */}
          <div className="rounded-[28px] bg-white border border-line shadow-[0_12px_36px_rgba(7,38,61,0.06)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line overflow-hidden">
            <div className="p-6 flex items-start gap-4">
              <span className="w-11 h-11 rounded-2xl bg-pale-sun text-navy flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </span>
              <div>
                <p className="font-display text-4xl font-extrabold text-navy tabular-nums leading-none">
                  <CountUpNumber target={235} />
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue mt-1.5">
                  SuKalp Program
                </p>
                <p className="text-xs text-muted mt-0.5">
                  Pre-teens and teenagers building life skills
                </p>
              </div>
            </div>
            <div className="p-6 flex items-start gap-4">
              <span className="w-11 h-11 rounded-2xl bg-sky-mist text-brand-blue flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <p className="font-display text-4xl font-extrabold text-navy tabular-nums leading-none">
                  <CountUpNumber target={80} />
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue mt-1.5">
                  Turning Point Initiative
                </p>
                <p className="text-xs text-muted mt-0.5">
                  Students mentored into college &amp; careers
                </p>
              </div>
            </div>
            <div className="p-6 flex items-start gap-4">
              <span className="w-11 h-11 rounded-2xl bg-navy text-sun-yellow flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <p className="font-display text-4xl font-extrabold text-navy tabular-nums leading-none">
                  5–9
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue mt-1.5">
                  After-School Reach
                </p>
                <p className="text-xs text-muted mt-0.5">
                  Grades served by daily SuKalp activities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STORIES — Symmetrical 3x2 Grid */}
      <section id="stories" className="px-3 sm:px-5 py-10 sm:py-12 bg-cloud scroll-mt-24">
        <div className="mx-auto max-w-[1440px] space-y-6">
          <Reveal>
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                Community voices
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
                Stories
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <StoriesGrid />
          </Reveal>
        </div>
      </section>

      {/* 3. FEATURED TESTIMONIAL — Bold Navy Editorial Quote */}
      <section className="px-3 sm:px-5 pb-12 bg-cloud">
        <div className="mx-auto max-w-[1440px]">
          <Reveal direction="scale">
            <div className="relative rounded-[36px] bg-navy-deep text-white p-8 sm:p-12 lg:p-14 overflow-hidden shadow-[0_24px_60px_rgba(4,24,40,0.2)] border border-white/10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-35" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-24 w-80 h-80 rounded-full bg-brand-blue/35 blur-[110px]" />
              <div className="relative z-10 max-w-4xl space-y-4">
                <span className="font-display text-7xl leading-none text-sun-yellow/80 select-none block -mb-7">
                  “
                </span>
                <blockquote className="font-display text-2xl sm:text-4xl font-bold leading-snug">
                  I was part of many extracurricular activities that were interesting and fun, which helped me to grow creatively.
                </blockquote>
                <p className="pt-2 text-sm sm:text-base font-bold text-sun-yellow">
                  Komathi <span className="font-normal text-sky-mist/80">— B.Com graduate</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. PHOTOS & VIDEOS — Crisp White Band */}
      <section className="bg-white border-t border-line/80 py-12 px-3 sm:px-5">
        <div className="mx-auto max-w-[1440px] space-y-6">
          <Reveal>
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                Gallery
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
                Photos and videos
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="col-span-2 row-span-2 relative min-h-[320px] rounded-[30px] overflow-hidden bg-navy flex items-center justify-center group shadow-lg">
                <img
                  src="/images/sunset.jpg"
                  alt="Approved video placeholder"
                  className="absolute inset-0 w-full h-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="relative z-10 text-center space-y-3 p-6">
                  <div className="mx-auto w-16 h-16 rounded-full btn-skeu-yellow text-navy flex items-center justify-center">
                    <Play className="w-6 h-6 fill-navy ml-0.5" />
                  </div>
                  <p className="text-xs font-bold bg-navy-deep/85 text-white rounded-full px-4 py-1.5 backdrop-blur-sm">
                    Approved video to be supplied
                  </p>
                </div>
              </div>
              {GALLERY.map((g) => (
                <div
                  key={g.src}
                  className="group relative h-[180px] sm:h-[210px] rounded-[24px] overflow-hidden border border-line shadow-sm"
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. REPORTS */}
      <section id="reports" className="px-3 sm:px-5 py-12 bg-cloud border-t border-line/80 scroll-mt-24">
        <div className="mx-auto max-w-[1440px] space-y-6">
          <Reveal>
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                Transparency
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
                Reports
              </h2>
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REPORTS.map((r) => (
              <StaggerItem key={r.title}>
                <div className="rounded-[28px] bg-white border border-line p-6 flex flex-col justify-between gap-6 h-full hover:border-brand-blue/40 hover:shadow-md hover:-translate-y-1 transition-all">
                  <div>
                    <h3 className="font-display text-xl font-bold text-navy">{r.title}</h3>
                    <p className="text-xs text-muted mt-1">{r.meta}</p>
                  </div>
                  <span className="self-start inline-flex items-center gap-2 rounded-full btn-skeu-white text-navy text-xs font-bold px-4 py-2">
                    <FileDown className="w-4 h-4 text-brand-blue" />
                    Download PDF
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  );
}
