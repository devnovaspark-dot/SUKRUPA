import type { Metadata } from "next";
import React from "react";
import { ProgramsGrid } from "@/components/ProgramsGrid";
import { ButtonLink } from "@/components/ButtonLink";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore SUKRUPA USA’s seven programs across SuKalp Global Connect, culture, natural farming, entrepreneurship, elderly connect, sustainability, and student projects.",
};

export default function ProgramsPage() {
  return (
    <div className="space-y-10 sm:space-y-12 px-3 sm:px-5 pt-1 pb-8">
      <section className="mx-auto max-w-[1440px] space-y-8">
        <Reveal>
          <div className="relative rounded-[36px] bg-navy text-white overflow-hidden p-7 sm:p-10 lg:p-11 flex flex-col lg:flex-row lg:items-end justify-between gap-6 shadow-[0_20px_50px_rgba(7,38,61,0.14)]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-40" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-brand-blue/35 blur-[100px]" />
            <div className="relative z-10 space-y-4 max-w-2xl">
              <span className="inline-block rounded-full bg-white/10 border border-white/15 text-sun-yellow text-xs font-bold px-3.5 py-1.5">
                Sanity CMS–ready section
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-[-0.035em] leading-[1.02]">
                Programs
              </h1>
              <p className="text-base sm:text-xl text-sky-mist/80 leading-relaxed">
                Seven ways to learn, share, and contribute — thoughtfully designed for students, families, adults, and communities.
              </p>
            </div>
            <p className="relative z-10 text-xs text-sky-mist/80 bg-white/10 border border-white/15 rounded-full px-4 py-2 self-start lg:self-auto">
              Final programme names confirmed prior to launch
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ProgramsGrid />
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1440px]">
        <Reveal direction="scale">
          <div className="rounded-[40px] bg-pale-sun/80 border border-sun-yellow/45 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy max-w-xl">
              Tell us about your group and we will suggest a starting point
            </h2>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="navy" size="lg">
                Ask us
              </ButtonLink>
              <ButtonLink href="/events" variant="white" size="lg">
                See events
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
