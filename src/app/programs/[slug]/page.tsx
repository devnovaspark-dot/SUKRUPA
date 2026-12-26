import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Calendar, Users, Clock } from "lucide-react";
import { PROGRAMS } from "@/lib/data";
import { ButtonLink } from "@/components/ButtonLink";
import { InquiryForm } from "@/components/InquiryForm";

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) return { title: "Program" };
  return { title: program.title, description: program.summary };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) notFound();

  return (
    <div className="space-y-12 px-3 sm:px-5 pt-2 pb-12">
      <div className="mx-auto max-w-[1440px]">
        <Link
          href="/programs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-brand-blue mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          All programs
        </Link>

        {/* Program Hero */}
        <div className="relative rounded-[40px] overflow-hidden min-h-[420px] sm:min-h-[480px] bg-navy flex items-end">
          <img
            src={program.image}
            alt={program.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 scrim-hero" />
          <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-3xl space-y-4 text-white">
            <span className="inline-block rounded-full bg-sun-yellow text-navy text-xs font-bold px-3.5 py-1.5">
              {program.audienceLabel}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.03em] leading-[1.04]">
              {program.title}
            </h1>
            <p className="text-base sm:text-xl text-white/90 leading-relaxed">
              {program.summary}
            </p>
          </div>
        </div>
      </div>

      {/* Details + Register Interest */}
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-[36px] bg-white border border-line p-8 sm:p-10 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
              About the program
            </h2>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              {program.body}
            </p>
            <ul className="space-y-3 pt-2">
              {program.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm sm:text-[15px] text-navy">
                  <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-[24px] bg-white border border-line p-5 space-y-1.5">
              <Users className="w-5 h-5 text-brand-blue" />
              <p className="text-xs font-semibold text-muted">Who can join</p>
              <p className="font-display font-bold text-navy">{program.audience}</p>
            </div>
            <div className="rounded-[24px] bg-white border border-line p-5 space-y-1.5">
              <Clock className="w-5 h-5 text-brand-blue" />
              <p className="text-xs font-semibold text-muted">Format</p>
              <p className="text-sm font-bold text-navy">{program.format}</p>
            </div>
            <div className="rounded-[24px] bg-white border border-line p-5 space-y-1.5">
              <Calendar className="w-5 h-5 text-brand-blue" />
              <p className="text-xs font-semibold text-muted">Next date</p>
              <Link href="/events" className="text-sm font-bold text-brand-blue hover:underline">
                See events
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/events" variant="white">
              See upcoming events
            </ButtonLink>
            <ButtonLink href="/programs" variant="white">
              Browse all programs
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[36px] bg-navy text-white p-7 sm:p-9 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold">
                Register your interest
              </h2>
              <p className="text-sm text-white/75 mt-1">
                Tell us who you are and we will share dates and next steps.
              </p>
            </div>
            <InquiryForm
              formType="Program Interest"
              chipLabel="I am a"
              chipOptions={["Student", "Parent", "School", "Other"]}
              orgLabel="School or organization"
              orgOptional
              submitLabel="Register interest"
              successTitle="You are on the list"
              successBody="We will email you with upcoming dates and next steps."
              theme="dark"
              contextSlug={program.slug}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
