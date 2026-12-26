import type { Metadata } from "next";
import React from "react";
import { Globe2, Users, Video, Palette, Lightbulb } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { InquiryForm } from "@/components/InquiryForm";
import { BbbPillarsStepper } from "@/components/BbbPillarsStepper";
import {
  Reveal,
  Stagger,
  StaggerItem,
  ParallaxImage,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Buddies Beyond Borders",
  description:
    "A classroom in Bengaluru. A classroom in the USA. Discover the seven learning pillars, student age groups, and how to launch a school chapter.",
};

const ACTIVITIES = [
  {
    icon: Video,
    accent: "bg-sun-yellow",
    title: "Online exchanges",
    desc: "Live facilitated sessions where students meet, talk, and solve real problems as a team.",
  },
  {
    icon: Palette,
    accent: "bg-brand-blue",
    title: "Culture and festivals",
    desc: "Music, food, art, stories, and celebrations shared warmly from home.",
  },
  {
    icon: Lightbulb,
    accent: "bg-navy",
    title: "Joint projects",
    desc: "Cross-border student teams create something meaningful and present it together.",
  },
];

const AGE_GROUPS = [
  {
    tag: "Grades to confirm",
    title: "Elementary school",
    desc: "Stories, art, drawing exchanges, and joyful games with a buddy class.",
    image: "/images/drawing-class.jpg",
  },
  {
    tag: "Grades to confirm",
    title: "Middle school",
    desc: "Guided conversations, cultural projects, and small-group collaboration.",
    image: "/images/two-girls-desk.jpg",
  },
  {
    tag: "Grades to confirm",
    title: "High school",
    desc: "Student-led projects, mentoring, community impact, and global leadership.",
    image: "/images/study.jpg",
  },
];

const CHAPTER_STEPS = [
  { n: "01", title: "Say hello", desc: "Tell us about your school, educators, and students." },
  { n: "02", title: "Meet the team", desc: "Walk through the pillars, age groups, and calendar." },
  { n: "03", title: "Choose a lead", desc: "Identify one educator and a small founding student group." },
  { n: "04", title: "Find your buddy school", desc: "We match your class and plan the very first session." },
];

export default function BuddiesBeyondBordersPage() {
  return (
    <div className="pt-2">
      {/* 1. HERO — Connected Classrooms Showcase */}
      <section className="px-3 sm:px-5 pt-2 pb-10 bg-cloud">
        <div className="mx-auto max-w-[1440px]">
          <Reveal direction="scale">
            <div className="relative rounded-[38px] bg-navy-deep text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_28px_72px_rgba(4,24,40,0.22)] border border-white/10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-40" />
              <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-brand-blue/30 blur-[110px]" />

              <div className="relative z-10 lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-7">
                <div className="space-y-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-sun-yellow/15 border border-sun-yellow/35 px-3.5 py-1.5 text-xs font-bold text-sun-yellow">
                    <Globe2 className="w-3.5 h-3.5" />
                    <span>Buddies Beyond Borders</span>
                  </span>
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.035em] leading-[1.02]">
                    Friendship is how young people{" "}
                    <span className="text-sun-yellow">learn about the world.</span>
                  </h1>
                  <p className="text-base text-sky-mist/80 leading-relaxed max-w-lg">
                    A classroom in Bengaluru. A classroom in the USA. One lasting friendship, and a project they build together.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <ButtonLink href="#join" variant="yellow" size="lg">
                    Take part
                  </ButtonLink>
                  <ButtonLink href="#chapter" variant="ghost" size="lg">
                    Start a chapter
                  </ButtonLink>
                </div>
              </div>

              <div className="relative z-10 lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-center gap-4">
                <div className="flex items-center justify-between gap-3 px-1">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                    <span className="w-2 h-2 rounded-full bg-white" />
                    United States
                  </span>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="h-[1px] flex-1 border-t border-dashed border-sun-yellow/55" />
                    <span className="rounded-full bg-sun-yellow text-navy px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                      Paired Live
                    </span>
                    <div className="h-[1px] flex-1 border-t border-dashed border-sun-yellow/55" />
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-sun-yellow">
                    Bengaluru
                    <span className="w-2 h-2 rounded-full bg-sun-yellow animate-pulse" />
                  </span>
                </div>

                <div className="relative grid grid-cols-2 gap-4 items-center">
                  <div className="relative h-[240px] sm:h-[290px] rounded-[26px] overflow-hidden border-2 border-white/20 shadow-xl -translate-y-2">
                    <ParallaxImage src="/images/us-class.jpg" alt="A US classroom" className="w-full h-full" offset={18} />
                    <span className="absolute bottom-3 left-3 rounded-full bg-white text-navy text-[10px] font-extrabold px-2.5 py-1 shadow-sm">
                      US Classroom
                    </span>
                  </div>
                  <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-navy-deep border-2 border-sun-yellow text-sun-yellow items-center justify-center shadow-[0_0_24px_rgba(245,193,35,0.35)]">
                    <Globe2 className="w-4 h-4" />
                  </div>
                  <div className="relative h-[240px] sm:h-[290px] rounded-[26px] overflow-hidden border-2 border-sun-yellow/45 shadow-xl translate-y-2">
                    <ParallaxImage src="/images/laughing.jpg" alt="Friends in India" className="w-full h-full" offset={-18} />
                    <span className="absolute bottom-3 right-3 rounded-full bg-sun-yellow text-navy text-[10px] font-extrabold px-2.5 py-1 shadow-sm">
                      India Chapter
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. INTERACTIVE LEARNING IN STEPS — 7 Pillars Stepper */}
      <section id="pillars" className="px-3 sm:px-5 py-10 sm:py-12 bg-cloud scroll-mt-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <BbbPillarsStepper />
          </Reveal>
        </div>
      </section>

      {/* 3. ACTIVITIES — Crisp White Band with Top Accent Bars */}
      <section className="bg-white border-y border-line/80 py-12 px-3 sm:px-5">
        <div className="mx-auto max-w-[1440px]">
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ACTIVITIES.map((a) => {
              const Icon = a.icon;
              return (
                <StaggerItem key={a.title}>
                  <div className="rounded-[28px] bg-cloud/55 hover:bg-white border border-line overflow-hidden h-full hover:shadow-[0_16px_38px_rgba(7,38,61,0.08)] hover:-translate-y-1 transition-all">
                    <div className={`h-1.5 w-full ${a.accent}`} />
                    <div className="p-7 space-y-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-navy text-sun-yellow flex items-center justify-center shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-navy">{a.title}</h3>
                      <p className="text-sm text-muted leading-relaxed">{a.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* 4. AGE GROUPS — Inset Editorial Photo Cards */}
      <section id="ages" className="px-3 sm:px-5 py-12 bg-cloud scroll-mt-24">
        <div className="mx-auto max-w-[1440px] space-y-7">
          <Reveal>
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                <Users className="w-3.5 h-3.5" />
                Student age groups
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
                Built for every stage of school
              </h2>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {AGE_GROUPS.map((g) => (
              <StaggerItem key={g.title}>
                <div className="group rounded-[30px] bg-white border border-line p-2.5 flex flex-col h-full hover:border-brand-blue/35 hover:shadow-[0_18px_42px_rgba(7,38,61,0.1)] hover:-translate-y-1.5 transition-all">
                  <div className="relative h-56 rounded-[22px] overflow-hidden bg-navy">
                    <img
                      src={g.image}
                      alt={g.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 text-navy text-[10px] font-bold px-3 py-1 shadow-sm">
                      {g.tag}
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h3 className="font-display text-2xl font-bold text-navy group-hover:text-brand-blue transition-colors">
                      {g.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">{g.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 5. START A SCHOOL CHAPTER — Animated Connected 4-Step Timeline */}
      <section id="chapter" className="px-3 sm:px-5 pb-12 bg-cloud scroll-mt-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="rounded-[36px] bg-sky-mist/85 border border-brand-blue/15 p-7 sm:p-10 lg:p-12 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                    Simple 4-step launch
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
                    Start a school chapter
                  </h2>
                </div>
                <ButtonLink href="#join" variant="navy">
                  Send an inquiry
                </ButtonLink>
              </div>

              <div className="relative">
                {/* Connecting horizontal line on desktop */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-gradient-to-r from-brand-blue/30 via-brand-blue/60 to-sun-yellow"
                />
                <Stagger className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {CHAPTER_STEPS.map((st) => (
                    <StaggerItem key={st.n}>
                      <div className="rounded-[26px] bg-white border border-line p-6 space-y-3 h-full hover:border-brand-blue/40 hover:shadow-md hover:-translate-y-1 transition-all">
                        <span className="w-11 h-11 rounded-full bg-navy text-sun-yellow font-display text-sm font-extrabold flex items-center justify-center shadow-md ring-4 ring-sky-mist">
                          {st.n}
                        </span>
                        <h3 className="font-display text-xl font-bold text-navy pt-1">
                          {st.title}
                        </h3>
                        <p className="text-sm text-muted leading-relaxed">{st.desc}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. PARTICIPATION FORM */}
      <section id="join" className="px-3 sm:px-5 pb-12 bg-cloud scroll-mt-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal direction="scale">
            <div className="relative rounded-[38px] bg-navy-deep text-white p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 overflow-hidden shadow-[0_24px_60px_rgba(4,24,40,0.2)] border border-white/10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-35" />
              <div className="relative z-10 lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-sun-yellow">
                    Join the program
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                    How to take part
                  </h2>
                </div>
                <div className="space-y-3">
                  {[
                    { t: "Students", d: "Join through your school chapter, or ask us how to start one." },
                    { t: "Schools", d: "Host a chapter and connect with a buddy school abroad." },
                    { t: "Educators", d: "Lead sessions, share lesson ideas, or mentor a student team." },
                  ].map((item) => (
                    <div
                      key={item.t}
                      className="rounded-2xl bg-white/8 border border-white/12 p-4 hover:bg-white/12 transition-colors"
                    >
                      <p className="font-display font-bold text-sun-yellow">{item.t}</p>
                      <p className="text-sm text-sky-mist/80 mt-1">{item.d}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative z-10 lg:col-span-7">
                <InquiryForm
                  formType="BBB Inquiry"
                  chipLabel="I am joining as a"
                  chipOptions={["Student", "School", "Educator"]}
                  orgLabel="School or organization"
                  submitLabel="Send inquiry"
                  successTitle="Thank you, your inquiry is in"
                  successBody="The Buddies Beyond Borders team will reply by email with next steps."
                  theme="dark"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
