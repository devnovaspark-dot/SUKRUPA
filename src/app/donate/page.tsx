import type { Metadata } from "next";
import React, { Suspense } from "react";
import { BookOpen, Sparkles, GraduationCap, Globe2 } from "lucide-react";
import { DonateFlow } from "@/components/DonateFlow";
import { Reveal, Stagger, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support SUKRUPA USA’s work across education, life skills, college mentoring, and Buddies Beyond Borders.",
};

const IMPACTS = [
  { icon: BookOpen, title: "Learning", desc: "Schooling, books, and well-trained teachers" },
  { icon: Sparkles, title: "Life skills", desc: "Art, theatre, and leadership after school" },
  { icon: GraduationCap, title: "College mentoring", desc: "Scholarships and guidance after high school" },
  { icon: Globe2, title: "Global friendships", desc: "Buddies Beyond Borders classroom exchanges" },
];

export default function DonatePage() {
  return (
    <div className="space-y-16 px-3 sm:px-5 pt-2 pb-12">
      <section className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Photo & Copy */}
        <div className="lg:col-span-6 space-y-6">
          <Reveal direction="right">
            <div className="relative rounded-[36px] overflow-hidden min-h-[340px] sm:min-h-[390px] bg-navy flex items-end p-7 sm:p-9 shadow-[0_24px_60px_rgba(7,38,61,0.16)] group">
              <img
                src="/images/scholars-group.jpg"
                alt="SUKRUPA scholars smiling together"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 scrim-card" />
              <div className="relative z-10 text-white space-y-3">
                <span className="inline-block rounded-full bg-sun-yellow text-navy text-xs font-bold px-3.5 py-1.5">
                  Donate
                </span>
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.04]">
                  Help a child take the next step
                </h1>
                <p className="text-base text-white/85 max-w-md leading-relaxed">
                  Your gift supports learning, life skills, and the move to college — building opportunity that lasts.
                </p>
              </div>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {IMPACTS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="rounded-[26px] bg-white border border-line p-5 space-y-2 h-full hover:border-brand-blue/35 hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-sky-mist text-brand-blue flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="font-display text-lg font-bold text-navy">{item.title}</h2>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">{item.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>

        {/* Right Interactive Donate Form */}
        <Reveal direction="left" delay={0.1} className="lg:col-span-6 space-y-6">
          <Suspense
            fallback={
              <div className="rounded-[36px] bg-white border border-line p-10 text-center text-muted">
                Loading donation options…
              </div>
            }
          >
            <DonateFlow />
          </Suspense>

          <div className="rounded-[30px] bg-sky-mist/75 border border-brand-blue/15 p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-navy">Other ways to give</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-bold text-navy">Check or bank transfer</p>
                <p className="text-xs text-muted mt-1">
                  Payee name and account details to be supplied.
                </p>
              </div>
              <div>
                <p className="font-bold text-navy">Employer matching</p>
                <p className="text-xs text-muted mt-1">
                  Ask your employer whether they will match your gift.
                </p>
              </div>
              <div>
                <p className="font-bold text-navy">Raise funds with us</p>
                <p className="text-xs text-muted mt-1">
                  Run a campaign with your school, team, or family.
                </p>
              </div>
            </div>
            <p className="text-xs text-muted pt-3 border-t border-brand-blue/15">
              Tax receipts: Tax-deductibility wording, EIN, and receipt details to be confirmed by SUKRUPA USA.
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
