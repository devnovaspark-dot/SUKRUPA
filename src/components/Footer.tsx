"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  HeartHandshake,
  GraduationCap,
  Sprout,
  Sparkles,
} from "lucide-react";
import { SukrupaLogo } from "./SukrupaLogo";
import { SITE_META } from "@/lib/data";

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  Facebook: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M13.5 21v-8.1h2.7l.4-3.15h-3.1V7.73c0-.91.26-1.53 1.56-1.53h1.67V3.38A22.2 22.2 0 0 0 14.3 3.25c-2.41 0-4.05 1.47-4.05 4.17v2.33H7.5v3.15h2.75V21h3.25Z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07Zm0-2.16C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 0 0-2.12 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.86 5.86 0 0 0 1.38 2.12 5.86 5.86 0 0 0 2.12 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.12-1.38 5.86 5.86 0 0 0 1.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.12A5.86 5.86 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.84a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  ),
};

const TRUST_BADGES = [
  { icon: Globe2, label: "Buddies Beyond Borders" },
  { icon: GraduationCap, label: "SuKalp Global Connect" },
  { icon: Sprout, label: "Natural Farming" },
  { icon: HeartHandshake, label: "Community Chapters" },
  { icon: Sparkles, label: "Student Projects" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("done");
    }
  }

  return (
    <footer className="relative bg-navy-deep text-white mt-0 overflow-hidden pb-20 sm:pb-0">
      {/* Atmospheric brand blue & sun yellow radial lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-brand-blue/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-[-120px] w-[420px] h-[420px] rounded-full bg-sun-yellow/10 blur-[120px]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-40" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-11 sm:pt-12">
        {/* 1. Centered Hero CTA Block (compact to fit single desktop viewport) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-2.5"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/8 border border-white/15 px-3 py-1 text-[11px] font-semibold text-sun-yellow">
            <Sparkles className="w-3 h-3" />
            <span>Creating Opportunities · USA &amp; India</span>
          </span>

          <h2 className="font-display text-2xl sm:text-4xl lg:text-[40px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
            Join schools, mentors &amp; donors lifting young dreams
          </h2>

          <p className="text-xs sm:text-sm text-sky-mist/75 leading-relaxed max-w-lg mx-auto">
            Stay close to student projects, upcoming global exchanges, and community stories.
          </p>

          {/* Compact centered newsletter pill */}
          <div className="pt-1.5 flex items-center justify-center max-w-md mx-auto">
            {status === "done" ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-4 py-2 text-xs text-emerald-100">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you. You are signed up.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="w-full flex items-center rounded-full bg-white/8 border border-white/15 p-1 backdrop-blur-md focus-within:border-sun-yellow/60 transition-colors"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="Enter your email"
                  required
                  className="flex-1 bg-transparent px-4 py-1.5 text-xs sm:text-sm text-white placeholder:text-white/45 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-full btn-skeu-yellow text-navy font-bold text-xs px-4 py-2 transition-all cursor-pointer disabled:opacity-60"
                >
                  <span>{status === "submitting" ? "Joining…" : "Subscribe"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
          {status === "error" && (
            <p className="text-xs text-sun-yellow">Please enter a valid email address.</p>
          )}
        </motion.div>

        {/* 2. Subtle Monochrome Trust / Pillar Strip (faded edges like reference) */}
        <div className="mt-5 sm:mt-6 marquee-wrap marquee-mask overflow-hidden py-1.5 pb-5">
          <div className="animate-marquee-slow flex items-center gap-12 sm:gap-16">
            {[...TRUST_BADGES, ...TRUST_BADGES, ...TRUST_BADGES, ...TRUST_BADGES].map(
              (b, idx) => {
                const Icon = b.icon;
                return (
                  <div
                    key={`${b.label}-${idx}`}
                    className="flex items-center gap-2.5 text-sky-mist/55 hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Icon className="w-4 h-4 text-sun-yellow/75" />
                    <span className="font-display text-sm sm:text-base font-semibold tracking-tight">
                      {b.label}
                    </span>
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* 3. Crisp 5-Column Navigation */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-6 pb-5">
          {/* Left brand blurb + Official Social Icon Logos */}
          <div className="lg:col-span-4 space-y-3.5">
            <Link href="/" className="inline-block">
              <SukrupaLogo className="w-[152px] h-auto" />
            </Link>
            <p className="text-xs sm:text-sm text-sky-mist/70 leading-relaxed max-w-xs">
              SUKRUPA USA connects students, schools, and communities across borders so that children from every background can learn, lead, and rise.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {SITE_META.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className="w-9 h-9 rounded-full bg-white/8 hover:bg-sun-yellow hover:text-navy border border-white/15 hover:border-sun-yellow flex items-center justify-center text-sky-mist/85 transition-all duration-200 hover:-translate-y-0.5"
                >
                  {SOCIAL_ICONS[s.name]}
                </a>
              ))}
            </div>
          </div>

          {/* 4 Structured Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <h3 className="font-display text-sm font-bold text-white mb-2.5">
                Programs
              </h3>
              <ul className="space-y-1.5 text-sm text-sky-mist/65">
                <li>
                  <Link href="/programs/sukalp" className="hover:text-sun-yellow transition-colors">
                    SuKalp Connect
                  </Link>
                </li>
                <li>
                  <Link href="/programs/culture" className="hover:text-sun-yellow transition-colors">
                    Learning &amp; Culture
                  </Link>
                </li>
                <li>
                  <Link href="/programs/farming" className="hover:text-sun-yellow transition-colors">
                    Natural Farming
                  </Link>
                </li>
                <li>
                  <Link href="/programs/enterprise" className="hover:text-sun-yellow transition-colors">
                    Entrepreneurship
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white mb-2.5">
                Initiatives
              </h3>
              <ul className="space-y-1.5 text-sm text-sky-mist/65">
                <li>
                  <Link href="/buddies-beyond-borders" className="hover:text-sun-yellow transition-colors">
                    Buddies Beyond Borders
                  </Link>
                </li>
                <li>
                  <Link href="/programs/elders" className="hover:text-sun-yellow transition-colors">
                    Elderly Connect
                  </Link>
                </li>
                <li>
                  <Link href="/programs/sustain" className="hover:text-sun-yellow transition-colors">
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link href="/programs/projects" className="hover:text-sun-yellow transition-colors">
                    Student Projects
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white mb-2.5">
                Pages
              </h3>
              <ul className="space-y-1.5 text-sm text-sky-mist/65">
                <li>
                  <Link href="/" className="hover:text-sun-yellow transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-sun-yellow transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="hover:text-sun-yellow transition-colors">
                    Events
                  </Link>
                </li>
                <li>
                  <Link href="/impact" className="hover:text-sun-yellow transition-colors">
                    Impact &amp; Stories
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white mb-2.5">
                Quick Links
              </h3>
              <ul className="space-y-1.5 text-sm text-sky-mist/65">
                <li>
                  <Link href="/community" className="hover:text-sun-yellow transition-colors">
                    Get Involved
                  </Link>
                </li>
                <li>
                  <Link href="/donate" className="hover:text-sun-yellow transition-colors">
                    Donate
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="hover:text-sun-yellow transition-colors">
                    Resources
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-sun-yellow transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4. GIANT GRADIENT WATERMARK WORDMARK — letters glide in one by one */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.05,
              },
            },
          }}
          className="mt-1 -mb-3 sm:-mb-5 lg:-mb-6 text-center overflow-hidden select-none"
          aria-hidden="true"
        >
          <span className="inline-flex items-baseline justify-center font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.86] text-[clamp(2.9rem,9.6vw,7.8rem)] whitespace-nowrap">
            {"SUKRUPA USA".split("").map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                variants={{
                  hidden: { opacity: 0, y: 42, filter: "blur(6px)" },
                  show: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.65,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
                className={
                  char === " "
                    ? "inline-block w-[0.28em]"
                    : "footer-watermark inline-block will-change-transform"
                }
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        </motion.div>

        {/* 5. Legal Bottom Bar */}
        <div className="py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-sky-mist/50">
          <p>© {new Date().getFullYear()} SUKRUPA USA. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/policies#privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/policies#terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/policies#accessibility" className="hover:text-white transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
