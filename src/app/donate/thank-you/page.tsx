import type { Metadata } from "next";
import React from "react";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";

export const metadata: Metadata = {
  title: "Thank you for your gift",
};

export default async function DonateThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{
    amount?: string;
    frequency?: string;
    fund?: string;
    ref?: string;
  }>;
}) {
  const sp = await searchParams;
  const amount = sp.amount ? `$${sp.amount}` : "$100.00";
  const frequency = sp.frequency || "One time";
  const fund = sp.fund || "Where needed most";
  const ref = sp.ref || "From payment provider";

  return (
    <div className="px-3 sm:px-5 pt-6 pb-16">
      <div className="mx-auto max-w-2xl rounded-[40px] bg-white border border-line p-8 sm:p-14 text-center space-y-6 shadow-[0_16px_48px_rgba(7,38,61,0.06)]">
        <div className="mx-auto w-16 h-16 rounded-full bg-sun-yellow text-navy flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-navy">
          Thank you
        </h1>
        <p className="text-base sm:text-lg text-muted leading-relaxed">
          Your donation request has been received. An acknowledgement is on its way to your email once payment processing is connected.
        </p>

        <div className="rounded-[28px] bg-cloud border border-line p-6 text-left divide-y divide-line text-sm">
          {[
            { k: "Amount", v: amount },
            { k: "Frequency", v: frequency },
            { k: "Supporting", v: fund },
            { k: "Reference", v: ref },
          ].map((row) => (
            <div key={row.k} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
              <span className="text-muted">{row.k}</span>
              <span className="font-display font-bold text-navy">{row.v}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <ButtonLink href="/impact" variant="navy">
            Read community stories
          </ButtonLink>
          <ButtonLink href="/" variant="white">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
