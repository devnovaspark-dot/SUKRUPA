import type { Metadata } from "next";
import React from "react";
import { FileDown, Sparkles, BookOpen, FileText } from "lucide-react";
import { ResourcesList } from "@/components/ResourcesList";
import { DOWNLOADS } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "News, articles, educator guides, and useful downloads from SUKRUPA USA.",
};

export default function ResourcesPage() {
  return (
    <div className="pt-2">
      {/* 1. BRIGHT EDITORIAL HEADER */}
      <section className="px-3 sm:px-5 pt-4 pb-10 bg-cloud bg-dots-light">
        <div className="mx-auto max-w-[1440px] space-y-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="space-y-3 max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-white border border-line px-3.5 py-1.5 text-xs font-bold text-brand-blue shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-sun-yellow" />
                  <span>Sanity CMS–ready section</span>
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.04em] text-navy leading-[0.98]">
                  News, articles &amp;{" "}
                  <span className="relative inline-block">
                    <span className="relative z-10">resources</span>
                    <span
                      aria-hidden="true"
                      className="absolute -inset-x-1.5 bottom-1 h-[34%] rounded-lg bg-sun-yellow/80 -z-0 -rotate-[0.8deg]"
                    />
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-muted leading-relaxed">
                  Stories, educator guides, and practical downloads for students, schools, and families.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-line px-4 py-2 text-xs font-semibold text-navy shadow-sm self-start lg:self-auto">
                <BookOpen className="w-4 h-4 text-brand-blue" />
                <span>3 articles · 3 guides</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ResourcesList />
          </Reveal>
        </div>
      </section>

      {/* 2. USEFUL DOWNLOADS — Crisp White Band with Skeuomorphic Download Buttons */}
      <section className="bg-white border-t border-line/80 py-12 px-3 sm:px-5">
        <div className="mx-auto max-w-[1440px] space-y-7">
          <Reveal>
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                Ready to share
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
                Useful downloads
              </h2>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DOWNLOADS.map((d) => (
              <StaggerItem key={d.title}>
                <div className="rounded-[28px] bg-cloud/55 hover:bg-white border border-line hover:border-brand-blue/35 p-6 flex flex-col justify-between gap-6 h-full hover:shadow-[0_16px_38px_rgba(7,38,61,0.08)] hover:-translate-y-1 transition-all">
                  <div className="space-y-3">
                    <span className="w-11 h-11 rounded-2xl bg-sky-mist text-brand-blue flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-blue mb-1">
                        {d.audience}
                      </p>
                      <h3 className="font-display text-xl font-bold text-navy">
                        {d.title}
                      </h3>
                      <p className="text-xs text-muted mt-1">{d.format}</p>
                    </div>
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
