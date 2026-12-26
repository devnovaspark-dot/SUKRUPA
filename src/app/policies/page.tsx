import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Policies",
  description:
    "Privacy policy, terms and conditions, donation policy, cookie notice, and accessibility commitment for SUKRUPA USA.",
};

const POLICIES = [
  {
    id: "privacy",
    title: "Privacy policy",
    updated: "DD Month YYYY",
    sections: [
      {
        h: "Information we collect",
        p: "Approved wording to be supplied. This section covers inquiry forms, event registration, donations, and newsletter sign-up.",
      },
      {
        h: "How we use it",
        p: "Approved wording to be supplied prior to public launch.",
      },
      {
        h: "Photographs of children",
        p: "Approved wording to be supplied, including consent and safeguarding practices for photos and stories.",
      },
      {
        h: "Your choices",
        p: "Approved wording to be supplied, including how to request correction or removal of your information.",
      },
    ],
  },
  {
    id: "terms",
    title: "Terms and conditions",
    updated: "DD Month YYYY",
    sections: [
      { h: "Using this website", p: "Approved wording to be supplied." },
      { h: "Content and images", p: "Approved wording to be supplied." },
    ],
  },
  {
    id: "donations",
    title: "Donation and refund policy",
    updated: "DD Month YYYY",
    sections: [
      { h: "Donations", p: "Approved wording to be supplied." },
      { h: "Refunds", p: "Approved wording to be supplied." },
    ],
  },
  {
    id: "cookies",
    title: "Cookie notice",
    updated: "DD Month YYYY",
    sections: [{ h: "Cookies on this website", p: "Approved wording to be supplied." }],
  },
  {
    id: "accessibility",
    title: "Accessibility",
    updated: "DD Month YYYY",
    sections: [
      {
        h: "Our commitment",
        p: "Approved wording to be supplied, including how to report an accessibility issue.",
      },
    ],
  },
];

export default function PoliciesPage() {
  return (
    <div className="px-3 sm:px-5 pt-2 pb-16">
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 lg:sticky lg:top-28 rounded-[32px] bg-white border border-line p-6 space-y-4">
          <h1 className="font-display text-2xl font-bold text-navy">Policies</h1>
          <p className="text-xs text-muted leading-relaxed">
            How we protect your information and run this website.
          </p>
          <nav className="flex flex-col gap-1 pt-2">
            {POLICIES.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-navy hover:bg-sky-mist/70 hover:text-brand-blue transition-colors"
              >
                {p.title}
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-9 space-y-6">
          {POLICIES.map((p) => (
            <section
              key={p.id}
              id={p.id}
              className="scroll-mt-28 rounded-[36px] bg-white border border-line p-8 sm:p-10 space-y-5"
            >
              <div className="border-b border-line pb-4">
                <h2 className="font-display text-3xl font-bold text-navy">{p.title}</h2>
                <p className="text-xs text-muted mt-1">Last updated {p.updated}</p>
              </div>
              <div className="space-y-4">
                {p.sections.map((s) => (
                  <div key={s.h} className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-navy">{s.h}</h3>
                    <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                      {s.p}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
