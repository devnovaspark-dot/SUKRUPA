import type { Metadata } from "next";
import React from "react";
import { Mail, Phone, MapPin, Sparkles, Clock } from "lucide-react";
import { SITE_META } from "@/lib/data";
import { InquiryForm } from "@/components/InquiryForm";
import { Reveal } from "@/components/MotionPrimitives";
import { SukrupaLogo } from "@/components/SukrupaLogo";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with SUKRUPA USA for general questions, school partnerships, events, or donations.",
};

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

export default function ContactPage() {
  return (
    <div className="pt-2 pb-12 bg-cloud bg-dots-light">
      <section className="px-3 sm:px-5 pt-4 mx-auto max-w-[1440px] space-y-8">
        {/* Bright Editorial Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-line px-3.5 py-1.5 text-xs font-bold text-brand-blue shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-sun-yellow" />
                <span>Contact</span>
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.04em] text-navy leading-[0.98]">
                Let’s{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">say hello</span>
                  <span
                    aria-hidden="true"
                    className="absolute -inset-x-1.5 bottom-1 h-[34%] rounded-lg bg-sun-yellow/80 -z-0 -rotate-[0.8deg]"
                  />
                </span>
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed">
                Questions about Buddies Beyond Borders, volunteering, events, or supporting SUKRUPA USA? Write to us anytime.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-line px-4 py-2 text-xs font-semibold text-navy shadow-sm self-start lg:self-auto">
              <Clock className="w-4 h-4 text-brand-blue" />
              <span>Replies by email from our team</span>
            </div>
          </div>
        </Reveal>

        {/* Equal-Height Balanced 2-Column Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Contact Hub Card */}
          <Reveal direction="right" className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-[34px] bg-white border border-line p-6 sm:p-8 space-y-6 shadow-[0_12px_36px_rgba(7,38,61,0.05)] flex-1 flex flex-col justify-between">
              <div className="space-y-5">
                {/* SUKRUPA USA Notice with Official Logo */}
                <div className="rounded-2xl bg-navy-deep text-white border border-white/10 p-4 flex items-center gap-4 shadow-sm">
                  <div className="shrink-0">
                    <SukrupaLogo className="w-[116px] h-auto" />
                  </div>
                  <div className="border-l border-white/15 pl-4">
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-sun-yellow">
                      USA Chapter
                    </p>
                    <p className="text-[11px] text-sky-mist/80 mt-0.5 leading-snug">
                      {SITE_META.usa.note}
                    </p>
                  </div>
                </div>

                {/* Bengaluru Contact Tiles */}
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                    SUKRUPA, Bengaluru
                  </p>

                  <a
                    href={`mailto:${SITE_META.bengaluru.email}`}
                    className="group flex items-center gap-3.5 rounded-2xl bg-cloud/70 hover:bg-sky-mist/70 border border-line p-3.5 transition-colors"
                  >
                    <span className="w-10 h-10 rounded-xl bg-white border border-line text-brand-blue flex items-center justify-center shrink-0 shadow-sm">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-muted">Email</p>
                      <p className="text-sm font-bold text-navy group-hover:text-brand-blue truncate">
                        {SITE_META.bengaluru.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-2xl bg-cloud/70 border border-line p-3.5">
                    <span className="w-10 h-10 rounded-xl bg-white border border-line text-brand-blue flex items-center justify-center shrink-0 shadow-sm">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold text-muted">Phone</p>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-bold text-navy">
                        {SITE_META.bengaluru.phones.map((ph, i) => (
                          <React.Fragment key={ph}>
                            <a href={`tel:${ph.replace(/\s+/g, "")}`} className="hover:text-brand-blue transition-colors">
                              {ph}
                            </a>
                            {i === 0 && <span className="text-muted/50">·</span>}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl bg-cloud/70 border border-line p-3.5">
                    <span className="w-10 h-10 rounded-xl bg-white border border-line text-brand-blue flex items-center justify-center shrink-0 shadow-sm">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold text-muted">Campus address</p>
                      <p className="text-xs sm:text-sm font-semibold text-navy leading-snug">
                        {SITE_META.bengaluru.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Official Circular Social Icon Logos */}
              <div className="pt-4 border-t border-line flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-navy">Follow us</span>
                <div className="flex items-center gap-2">
                  {SITE_META.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      title={s.name}
                      className="w-9 h-9 rounded-full btn-skeu-white text-navy hover:text-brand-blue flex items-center justify-center transition-all"
                    >
                      {SOCIAL_ICONS[s.name]}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Stylized Campus Pin Card with live Google Maps link */}
            <div className="relative rounded-[28px] bg-navy-deep text-white p-5 overflow-hidden border border-white/10 shadow-md flex flex-wrap items-center justify-between gap-4">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-45" />
              <div className="relative z-10 flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-2xl bg-sun-yellow text-navy flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    R.T. Nagar, Bengaluru
                  </p>
                  <p className="text-[11px] text-sky-mist/75">
                    SUKRUPA India campus location
                  </p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=15+G.R.+Layout+Cholanayakanahalli+R.T.+Nagar+Bangalore+560032"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-1.5 rounded-full btn-skeu-ghost text-white text-xs font-bold px-4 py-2 whitespace-nowrap"
              >
                Open map
              </a>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal direction="left" delay={0.08} className="lg:col-span-7">
            <div className="relative rounded-[36px] bg-navy-deep text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 overflow-hidden shadow-[0_24px_60px_rgba(4,24,40,0.2)] border border-white/10 h-full">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-35" />
              <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-0 w-72 h-72 rounded-full bg-brand-blue/30 blur-[100px]" />
              <div className="relative z-10 space-y-6">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-sun-yellow">
                    Write to us
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold">
                    Send a message
                  </h2>
                  <p className="text-sm text-sky-mist/75">
                    We use your details only to reply to your message.
                  </p>
                </div>
                <InquiryForm
                  formType="Contact Message"
                  chipLabel="What is this about?"
                  chipOptions={["General", "Partnership", "Events", "Donations"]}
                  orgLabel="School or organization"
                  orgOptional
                  submitLabel="Send message"
                  successTitle="Message sent"
                  successBody="Thank you for writing. We will reply by email."
                  theme="dark"
                />
              </div>

              {/* Balanced bottom trust bar */}
              <div className="relative z-10 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] font-semibold text-sky-mist/75">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sun-yellow shrink-0" />
                  <span>Direct reply from our team</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sun-yellow shrink-0" />
                  <span>Your details stay private</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sun-yellow shrink-0" />
                  <span>No spam, ever</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
