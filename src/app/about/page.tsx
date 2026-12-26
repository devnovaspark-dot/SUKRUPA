import type { Metadata } from "next";
import React from "react";
import {
  Compass,
  Eye,
  Heart,
  Sparkles,
  Award,
  Users,
  ShieldCheck,
  HandHeart,
  Trophy,
} from "lucide-react";
import { LEADERS } from "@/lib/data";
import { ButtonLink } from "@/components/ButtonLink";
import {
  Reveal,
  Stagger,
  StaggerItem,
  ParallaxImage,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SUKRUPA USA’s story, mission, vision, values, and leadership team connecting Bengaluru and communities across the USA.",
};

const APPROACH = [
  {
    num: "01",
    title: "Schooling",
    desc: "A well-rounded education from the early years, nurturing curiosity and strong foundations.",
    image: "/images/classroom-writing.jpg",
  },
  {
    num: "02",
    title: "Life skills",
    desc: "Confidence, clear communication, and creative thinking through art, theatre, and SuKalp.",
    image: "/images/theatre-workshop.jpg",
  },
  {
    num: "03",
    title: "College mentoring",
    desc: "Scholarships, career guidance, and steady encouragement after high school.",
    image: "/images/college.jpg",
  },
  {
    num: "04",
    title: "Livelihoods",
    desc: "Practical skills and support for women launching sustainable small enterprises.",
    image: "/images/sewing-women.jpg",
  },
];

const VALUES = [
  {
    icon: ShieldCheck,
    accent: "bg-sun-yellow",
    title: "Be honest",
    desc: "Speak with integrity and earn trust in every relationship.",
  },
  {
    icon: HandHeart,
    accent: "bg-brand-blue",
    title: "Be humble and respectful",
    desc: "Listen deeply and honor every person’s dignity and story.",
  },
  {
    icon: Trophy,
    accent: "bg-navy",
    title: "Work hard and excel",
    desc: "Show up with curiosity, care, and commitment to quality.",
  },
  {
    icon: Heart,
    accent: "bg-sun-yellow",
    title: "Have gratitude and give back",
    desc: "Celebrate support received and lift the next learner forward.",
  },
];

const VALUE_TICKER = [
  "Be honest",
  "Be humble and respectful",
  "Work hard and excel",
  "Have gratitude and give back",
  "Education with dignity",
  "Global peace",
];

export default function AboutPage() {
  return (
    <div className="pt-2">
      {/* 1. BRIGHT EDITORIAL HERO — borderless architectural split matching Home */}
      <section className="relative px-3 sm:px-5 pt-4 pb-6 bg-cloud bg-dots-light overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[8%] w-[480px] h-[480px] rounded-full bg-sun-yellow/18 blur-[120px]"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <Reveal direction="right" className="lg:col-span-6 space-y-5 py-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-line px-3.5 py-1.5 text-xs font-bold text-brand-blue shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-sun-yellow" />
              <span>About SUKRUPA USA</span>
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.04em] text-navy leading-[0.98]">
              Every child deserves the chance to{" "}
              <span className="relative inline-block">
                <span className="relative z-10">follow a dream</span>
                <span
                  aria-hidden="true"
                  className="absolute -inset-x-1.5 bottom-1 h-[34%] rounded-lg bg-sun-yellow/80 -z-0 -rotate-[0.8deg]"
                />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
              From Bengaluru to communities across the United States — connecting classrooms, families, and mentors around lasting opportunity.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <ButtonLink href="/programs" variant="navy" size="lg">
                Explore our programs
              </ButtonLink>
              <ButtonLink href="/community" variant="white" size="lg">
                Meet our partners
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1} className="lg:col-span-6 grid grid-cols-12 gap-3.5 h-[360px] sm:h-[420px]">
            <div className="col-span-7 relative rounded-[30px] overflow-hidden border-[5px] border-white shadow-[0_22px_54px_rgba(7,38,61,0.14)] bg-navy h-full">
              <ParallaxImage
                src="/images/scholars-group.jpg"
                alt="SUKRUPA scholars together"
                className="w-full h-full"
                offset={20}
              />
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-3.5 h-full">
              <div className="relative rounded-[24px] overflow-hidden border-[5px] border-white shadow-[0_16px_40px_rgba(7,38,61,0.12)] group">
                <img
                  src="/images/two-girls-laughing.jpg"
                  alt="Students laughing together"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="relative rounded-[24px] overflow-hidden border-[5px] border-white shadow-[0_16px_40px_rgba(7,38,61,0.12)] group">
                <img
                  src="/images/preschool-boys.jpg"
                  alt="Young learners in class"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. ANGLED CROSS-RIBBON */}
      <div className="relative overflow-hidden py-6 sm:py-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-[-4%] top-1/2 -translate-y-1/2 h-11 bg-sun-yellow rotate-[1.2deg] shadow-md opacity-95"
        />
        <div className="relative -rotate-[0.9deg] mx-[-2%] shadow-[0_14px_34px_rgba(4,24,40,0.2)]">
          <div className="marquee-wrap overflow-hidden bg-navy-deep text-white py-3.5 border-y border-white/15">
            <div className="animate-marquee flex items-center">
              {[...VALUE_TICKER, ...VALUE_TICKER, ...VALUE_TICKER, ...VALUE_TICKER].map(
                (label, i) => (
                  <div
                    key={`${label}-${i}`}
                    className="flex items-center gap-7 pr-7 whitespace-nowrap"
                  >
                    <span className="font-display text-sm font-extrabold uppercase tracking-[0.06em]">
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

      {/* 3. OUR STORY — Dark Navy Centerpiece */}
      <section id="story" className="px-3 sm:px-5 py-8 sm:py-10 bg-cloud scroll-mt-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal direction="scale">
            <div className="relative rounded-[36px] bg-navy-deep text-white p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden shadow-[0_24px_64px_rgba(4,24,40,0.2)] border border-white/10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-40" />
              <div aria-hidden="true" className="pointer-events-none absolute -left-24 -bottom-24 w-80 h-80 rounded-full bg-brand-blue/30 blur-[100px]" />

              <div className="relative z-10 lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-yellow text-navy text-xs font-extrabold uppercase tracking-wider px-3.5 py-1">
                  Our story
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.08]">
                  Rooted in Bengaluru. Growing across borders.
                </h2>
                <p className="text-base text-sky-mist/85 leading-relaxed">
                  SUKRUPA began in Bengaluru, India, with schooling for children from less privileged families. Today it spans life skills, college mentoring, and support for women launching small businesses — and SUKRUPA USA extends that mission to schools and communities across the United States.
                </p>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/8 border border-white/15 px-4 py-2 text-xs text-sky-mist/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-sun-yellow" />
                  Founding year and USA milestones to be supplied
                </div>
              </div>

              <div className="relative z-10 lg:col-span-6 h-[300px] sm:h-[360px] rounded-[28px] overflow-hidden border-2 border-white/15 shadow-2xl">
                <ParallaxImage
                  src="/images/arms-raised.jpg"
                  alt="Students celebrating with arms raised"
                  className="w-full h-full"
                  offset={22}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. MISSION & VISION — Unified Architectural Split Card */}
      <section id="mission" className="px-3 sm:px-5 pb-12 bg-cloud scroll-mt-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="rounded-[34px] bg-white border border-line shadow-[0_14px_40px_rgba(7,38,61,0.06)] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-line overflow-hidden">
              <div className="relative p-8 sm:p-11 overflow-hidden hover:bg-pale-sun/25 transition-colors">
                <Compass className="absolute -right-6 -bottom-6 w-36 h-36 text-sun-yellow/25" strokeWidth={1.2} />
                <div className="relative z-10 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-pale-sun border border-sun-yellow/40 text-navy flex items-center justify-center shadow-sm">
                    <Compass className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                    Why we exist
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
                    Our mission
                  </h2>
                  <p className="text-base sm:text-lg text-navy/80 leading-relaxed max-w-md">
                    Give every child a good education and life skills, bridge the gap between school and college, and help women become socially and economically independent.
                  </p>
                </div>
              </div>

              <div className="relative p-8 sm:p-11 overflow-hidden hover:bg-sky-mist/35 transition-colors">
                <Eye className="absolute -right-6 -bottom-6 w-36 h-36 text-brand-blue/12" strokeWidth={1.2} />
                <div className="relative z-10 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-mist border border-brand-blue/20 text-brand-blue flex items-center justify-center shadow-sm">
                    <Eye className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                    Where we are headed
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
                    Our vision
                  </h2>
                  <p className="text-base sm:text-lg text-navy/80 leading-relaxed max-w-md">
                    A world where children and young people, especially the underprivileged, take part fully in society and contribute to global peace.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. APPROACH — Crisp White Band with Inset Photo Cards */}
      <section className="bg-white border-y border-line/80 py-12 sm:py-14 px-3 sm:px-5">
        <div className="mx-auto max-w-[1440px] space-y-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                  Our approach
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
                  How we support the whole journey
                </h2>
              </div>
              <ButtonLink href="/programs" variant="navy">
                See all programs
              </ButtonLink>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPROACH.map((item) => (
              <StaggerItem key={item.title}>
                <div className="group rounded-[28px] bg-cloud/55 hover:bg-white border border-line hover:border-brand-blue/40 p-2.5 flex flex-col h-full hover:shadow-[0_18px_42px_rgba(7,38,61,0.1)] hover:-translate-y-1.5 transition-all duration-300">
                  <div className="relative h-44 rounded-[22px] overflow-hidden bg-navy">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-navy/85 backdrop-blur-md text-sun-yellow font-display text-[11px] font-bold px-2.5 py-0.5">
                      {item.num}
                    </span>
                  </div>
                  <div className="p-4 space-y-1.5 flex-1">
                    <h3 className="font-display text-xl font-bold text-navy group-hover:text-brand-blue transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 6. VALUES — Crisp Top-Accented Cards */}
      <section className="px-3 sm:px-5 py-12 bg-cloud">
        <div className="mx-auto max-w-[1440px] space-y-7">
          <Reveal>
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                Our foundation
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
                What we value
              </h2>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <StaggerItem key={v.title}>
                  <div className="rounded-[26px] bg-white border border-line overflow-hidden h-full hover:shadow-[0_14px_34px_rgba(7,38,61,0.08)] hover:-translate-y-1 transition-all">
                    <div className={`h-1.5 w-full ${v.accent}`} />
                    <div className="p-6 space-y-3">
                      <span className="w-10 h-10 rounded-xl bg-cloud border border-line text-navy flex items-center justify-center">
                        <Icon className="w-5 h-5 text-brand-blue" />
                      </span>
                      <h3 className="font-display text-xl font-bold text-navy">
                        {v.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* 7. LEADERSHIP & TEAM — Inset Editorial Portraits */}
      <section id="leadership" className="bg-white border-t border-line/80 py-12 sm:py-14 px-3 sm:px-5 scroll-mt-24">
        <div className="mx-auto max-w-[1440px] space-y-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                  <Award className="w-3.5 h-3.5" />
                  Leadership and team
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy">
                  Guided by heart and experience
                </h2>
              </div>
              <ButtonLink href="/contact" variant="white">
                Connect with our team
              </ButtonLink>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {LEADERS.map((leader) => (
              <StaggerItem key={leader.name}>
                <div className="group rounded-[30px] bg-cloud/50 hover:bg-white border border-line hover:border-brand-blue/35 p-2.5 flex flex-col h-full hover:shadow-[0_20px_48px_rgba(7,38,61,0.1)] hover:-translate-y-1.5 transition-all duration-300">
                  <div className="relative h-[300px] rounded-[24px] overflow-hidden bg-cloud">
                    {leader.image && (
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/55 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/95 text-navy text-[11px] font-bold px-3 py-1 shadow-sm">
                      {leader.role}
                    </span>
                  </div>
                  <div className="p-5 space-y-2 flex-1">
                    <h3 className="font-display text-2xl font-bold text-navy">
                      {leader.name}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {leader.bio}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {/* Clean single summary card for upcoming USA board slots */}
          <div className="rounded-[26px] bg-sky-mist/60 border border-brand-blue/15 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-navy text-sun-yellow flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-navy">
                  SUKRUPA USA Board &amp; Advisors
                </h3>
                <p className="text-xs sm:text-sm text-muted">
                  Additional team biographies and portraits will be published once confirmed.
                </p>
              </div>
            </div>
            <ButtonLink href="/community" variant="navy" size="sm">
              Join our mission
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
