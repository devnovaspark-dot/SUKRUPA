import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, MapPin, Users } from "lucide-react";
import { EVENTS } from "@/lib/data";
import { InquiryForm } from "@/components/InquiryForm";

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = EVENTS.find((e) => e.slug === slug);
  if (!event) return { title: "Event" };
  return { title: event.title, description: event.summary };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = EVENTS.find((e) => e.slug === slug);
  if (!event) notFound();

  return (
    <div className="space-y-12 px-3 sm:px-5 pt-2 pb-12">
      <div className="mx-auto max-w-[1440px]">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-brand-blue mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          All events
        </Link>

        <div className="relative rounded-[40px] overflow-hidden min-h-[380px] sm:min-h-[440px] bg-navy flex items-end">
          <img
            src={event.image}
            alt={event.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 scrim-hero" />
          <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-3xl space-y-4 text-white">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-sun-yellow text-navy text-xs font-bold px-3.5 py-1.5">
                {event.format}
              </span>
              <span className="rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs font-semibold px-3.5 py-1.5">
                {event.dateDisplay}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.05]">
              {event.title}
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              {event.summary}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-[36px] bg-white border border-line p-8 sm:p-10 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
              About this event
            </h2>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              {event.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-[24px] bg-white border border-line p-5 flex items-start gap-3">
              <Calendar className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-muted">Date</p>
                <p className="font-display font-bold text-navy">{event.dateDisplay}</p>
              </div>
            </div>
            <div className="rounded-[24px] bg-white border border-line p-5 flex items-start gap-3">
              <Clock className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-muted">Time</p>
                <p className="font-display font-bold text-navy">{event.time}</p>
              </div>
            </div>
            <div className="rounded-[24px] bg-white border border-line p-5 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-muted">Where</p>
                <p className="font-display font-bold text-navy">{event.location}</p>
              </div>
            </div>
            <div className="rounded-[24px] bg-white border border-line p-5 flex items-start gap-3">
              <Users className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-muted">Who can participate</p>
                <p className="font-display font-bold text-navy">{event.audience}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[36px] bg-navy text-white p-7 sm:p-9 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold">Save your place</h2>
              <p className="text-sm text-white/75 mt-1">
                A confirmation with joining details will be sent by email.
              </p>
            </div>
            <InquiryForm
              formType="Event Registration"
              chipLabel="Registering as a"
              chipOptions={["Student", "Educator", "Parent"]}
              orgLabel="School or organization"
              orgOptional
              showMessage={false}
              submitLabel="Register"
              successTitle="Your place is saved"
              successBody="A confirmation with joining details is on its way to your email."
              theme="dark"
              contextSlug={event.slug}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
