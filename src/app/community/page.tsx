import type { Metadata } from "next";
import React from "react";
import {
  GraduationCap,
  HeartHandshake,
  Briefcase,
  Building2,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { ButtonLink } from "@/components/ButtonLink";
import {
  Reveal,
  Stagger,
  StaggerItem,
  ParallaxImage,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Community & Get Involved",
  description:
    "Discover how schools, colleges, volunteers, interns, and partner communities can collaborate with SUKRUPA USA.",
};

const WAYS = [
  {
    num: "01",
    icon: GraduationCap,
    title: "Schools and colleges",
    desc: "Bring a program to your students, host a Buddies Beyond Borders exchange, or invite us to campus.",
    cta: "Bring your school",
    image: "/images/us-class.jpg",
  },
  {
    num: "02",
    icon: HeartHandshake,
    title: "Volunteer",
    desc: "Mentor, teach a subject, art, or music, or help with events — in person or remotely from home.",
    cta: "Volunteer",
    image: "/images/theatre-workshop.jpg",
  },
  {
    num: "03",
    icon: Briefcase,
    title: "Internships",
    desc: "Hands-on nonprofit experience across marketing, fundraising, events, and community operations.",
    cta: "Apply",
    image: "/images/team.jpg",
  },
  {
    num: "04",
    icon: Building2,
    title: "Partnerships",
    desc: "Sponsor a program, run a joint community event, or share skills, resources, and space.",
    cta: "Become a partner",
    image: "/images/parichaya.jpg",
  },
];

export default function CommunityPage() {
  return (
    <div className="pt-2">
      {/* 1. BRIGHT EDITORIAL HERO */}
      <section className="relative px-3 sm:px-5 pt-4 pb-8 bg-cloud bg-dots-light overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[8%] w-[460px] h-[460px] rounded-full bg-sun-yellow/18 blur-[120px]"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="right" className="lg:col-span-6 space-y-5 py-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-line px-3.5 py-1.5 text-xs font-bold text-brand-blue shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-sun-yellow" />
              <span>Community &amp; Get Involved</span>
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.04em] text-navy leading-[0.98]">
              There is a{" "}
              <span className="relative inline-block">
                <span className="relative z-10">place for you</span>
                <span
                  aria-hidden="true"
                  className="absolute -inset-x-1.5 bottom-1 h-[34%] rounded-lg bg-sun-yellow/80 -z-0 -rotate-[0.8deg]"
                />
              </span>{" "}
              here
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-lg">
              Schools, colleges, volunteers, interns, and partner communities turn big dreams into daily opportunity.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#inquiry" variant="navy" size="lg">
                Send an inquiry
              </ButtonLink>
              <ButtonLink href="#ways" variant="white" size="lg">
                Explore ways to help
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.08} className="lg:col-span-6 grid grid-cols-12 gap-3.5 h-[300px] sm:h-[360px]">
            <div className="col-span-7 relative rounded-[28px] overflow-hidden border-[5px] border-white shadow-[0_22px_54px_rgba(7,38,61,0.14)] bg-navy">
              <ParallaxImage
                src="/images/five-friends.jpg"
                alt="Community members and students together"
                className="w-full h-full"
                offset={18}
              />
            </div>
            <div className="col-span-5 relative rounded-[28px] overflow-hidden border-[5px] border-white shadow-[0_22px_54px_rgba(7,38,61,0.14)] bg-navy">
              <ParallaxImage
                src="/images/students-group-activity.jpg"
                alt="Students learning together"
                className="w-full h-full"
                offset={-18}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. WAYS TO GET INVOLVED — Inset-Framed 2x2 Editorial Grid */}
      <section id="ways" className="px-3 sm:px-5 py-10 sm:py-12 bg-cloud scroll-mt-24">
        <div className="mx-auto max-w-[1440px]">
          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WAYS.map((w) => {
              const Icon = w.icon;
              return (
                <StaggerItem key={w.title}>
                  <div className="group rounded-[32px] bg-white border border-line hover:border-brand-blue/40 p-2.5 flex flex-col h-full shadow-[0_6px_22px_rgba(7,38,61,0.04)] hover:shadow-[0_20px_48px_rgba(7,38,61,0.11)] hover:-translate-y-1.5 transition-all duration-300">
                    <div className="relative h-56 rounded-[24px] overflow-hidden bg-navy">
                      <img
                        src={w.image}
                        alt={w.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/55 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="w-10 h-10 rounded-xl bg-navy text-sun-yellow flex items-center justify-center shadow-md">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="rounded-full bg-white/95 text-navy font-display text-[11px] font-bold px-2.5 py-1 shadow-sm">
                          {w.num}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-1.5">
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy group-hover:text-brand-blue transition-colors">
                          {w.title}
                        </h2>
                        <p className="text-sm text-muted leading-relaxed">{w.desc}</p>
                      </div>
                      <div>
                        <ButtonLink href="#inquiry" variant="navy">
                          {w.cta}
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* 3. PARTNER COMMUNITIES — Clean White Banner */}
      <section id="partners" className="bg-white border-y border-line/80 py-12 px-3 sm:px-5 scroll-mt-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="rounded-[32px] bg-sky-mist/60 border border-brand-blue/15 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                  Partner communities
                </p>
                <h2 className="font-display text-3xl font-extrabold text-navy">
                  Growing alongside schools &amp; local organizations
                </h2>
                <p className="text-sm text-muted">
                  Approved partner logos and stories will be published here prior to launch.
                </p>
              </div>
              <ButtonLink href="#inquiry" variant="navy" size="lg">
                Partner with us
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. INQUIRY FORM */}
      <section id="inquiry" className="px-3 sm:px-5 py-12 bg-cloud scroll-mt-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal direction="scale">
            <div className="relative rounded-[38px] bg-navy-deep text-white p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 overflow-hidden shadow-[0_24px_60px_rgba(4,24,40,0.2)] border border-white/10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-35" />
              <div className="relative z-10 lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-sun-yellow">
                    Start a conversation
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                    Tell us how you would like to help
                  </h2>
                  <p className="text-sm sm:text-base text-sky-mist/80 leading-relaxed">
                    Share a few details and the right person on the SUKRUPA USA team will reply with next steps.
                  </p>
                </div>
                <ul className="space-y-2.5 text-sm text-sky-mist/85">
                  {[
                    "Quick reply by email from our team",
                    "Remote and in-person roles available",
                    "Tailored onboarding for schools & groups",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-sun-yellow shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative z-10 lg:col-span-7">
                <InquiryForm
                  formType="Community Inquiry"
                  chipLabel="I am interested in"
                  chipOptions={["School", "Volunteering", "Internship", "Partnership"]}
                  orgLabel="School, college or organization"
                  orgOptional
                  submitLabel="Send inquiry"
                  successTitle="Thank you for stepping forward"
                  successBody="We will reply by email with next steps."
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
