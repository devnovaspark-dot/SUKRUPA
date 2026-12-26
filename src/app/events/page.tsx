import type { Metadata } from "next";
import React from "react";
import { EventsList } from "@/components/EventsList";
import { PAST_EVENTS } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming online and in-person sessions, workshops, orientations, and community celebrations from SUKRUPA USA.",
};

export default function EventsPage() {
  return (
    <div className="pt-2">
      <section className="px-3 sm:px-5 pt-2 pb-12 bg-cloud">
        <div className="mx-auto max-w-[1440px] space-y-8">
          <Reveal>
            <div className="relative rounded-[36px] bg-navy-deep text-white overflow-hidden p-7 sm:p-10 lg:p-11 flex flex-col lg:flex-row lg:items-end justify-between gap-6 shadow-[0_22px_54px_rgba(4,24,40,0.18)] border border-white/10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-40" />
              <div aria-hidden="true" className="pointer-events-none absolute -left-24 -bottom-24 w-80 h-80 rounded-full bg-brand-blue/35 blur-[100px]" />
              <div className="relative z-10 space-y-3 max-w-2xl">
                <span className="inline-block rounded-full bg-sun-yellow/15 border border-sun-yellow/35 text-sun-yellow text-xs font-bold px-3.5 py-1.5">
                  Sanity CMS–ready section
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] leading-[1.02]">
                  Events
                </h1>
                <p className="text-base sm:text-lg text-sky-mist/80 leading-relaxed">
                  Sessions, workshops, orientations, and celebrations — online and in person.
                </p>
              </div>
              <p className="relative z-10 text-xs text-sky-mist/80 bg-white/10 border border-white/15 rounded-full px-4 py-2 self-start lg:self-auto">
                Dates and venues confirmed prior to launch
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <EventsList />
          </Reveal>
        </div>
      </section>

      <section className="bg-white border-t border-line/80 py-12 px-3 sm:px-5">
        <div className="mx-auto max-w-[1440px] space-y-7">
          <Reveal>
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                From the archive
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
                Past events
              </h2>
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PAST_EVENTS.map((ev) => (
              <StaggerItem key={ev.title}>
                <div className="group rounded-[28px] bg-cloud/55 hover:bg-white border border-line hover:border-brand-blue/35 p-2.5 h-full hover:shadow-[0_18px_40px_rgba(7,38,61,0.09)] hover:-translate-y-1 transition-all duration-300">
                  <div className="relative h-52 rounded-[22px] overflow-hidden bg-navy">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 text-navy text-[10px] font-bold px-3 py-1 shadow-sm">
                      {ev.date}
                    </span>
                  </div>
                  <div className="p-4 space-y-1">
                    <h3 className="font-display text-xl font-bold text-navy group-hover:text-brand-blue transition-colors">
                      {ev.title}
                    </h3>
                    <p className="text-sm text-muted">{ev.subtitle}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  );
}
