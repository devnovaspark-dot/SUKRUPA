"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, ShieldCheck, AlertCircle } from "lucide-react";

const AMOUNTS = [25, 50, 100, 250, 500];
const FUNDS = ["Where needed most", "Education", "Life skills", "Buddies Beyond Borders"];

export function DonateFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [amount, setAmount] = useState<number>(100);
  const [isOther, setIsOther] = useState(false);
  const [otherValue, setOtherValue] = useState("");
  const [fund, setFund] = useState(FUNDS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const prefill = Number(searchParams.get("amount"));
    if (prefill > 0 && AMOUNTS.includes(prefill)) {
      setAmount(prefill);
      setIsOther(false);
    }
  }, [searchParams]);

  const effectiveAmount = isOther ? Number(otherValue) : amount;
  const formatted =
    effectiveAmount > 0
      ? "$" +
        effectiveAmount.toLocaleString("en-US", {
          minimumFractionDigits: effectiveAmount % 1 ? 2 : 0,
          maximumFractionDigits: 2,
        })
      : "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!(effectiveAmount > 0)) {
      setError("Please choose or enter a valid donation amount.");
      return;
    }
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitting(true);
    let ref = "SUK-DEMO";
    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: effectiveAmount,
          frequency,
          fund,
          name: name.trim(),
          email: email.trim(),
        }),
      });
      const json = await res.json();
      if (json.reference) ref = json.reference;
    } catch {
      // Fallback reference
    }
    const qs = new URLSearchParams({
      amount: effectiveAmount.toFixed(2),
      frequency: frequency === "once" ? "One time" : "Monthly",
      fund,
      ref,
    });
    router.push(`/donate/thank-you?${qs.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[36px] bg-white border border-line p-6 sm:p-9 shadow-[0_14px_40px_rgba(7,38,61,0.06)] space-y-6"
    >
      {/* Frequency Toggle */}
      <div className="grid grid-cols-2 rounded-full bg-cloud p-1 border border-line">
        {(
          [
            { id: "once", label: "Give once" },
            { id: "monthly", label: "Give monthly" },
          ] as const
        ).map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={frequency === f.id}
            onClick={() => setFrequency(f.id)}
            className={`rounded-full py-2.5 text-sm font-bold transition-all cursor-pointer ${
              frequency === f.id
                ? "bg-navy text-white shadow-sm"
                : "text-navy hover:text-brand-blue"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Amounts */}
      <div className="space-y-3">
        <p className="text-xs font-bold text-navy uppercase tracking-wider">
          Choose amount (USD)
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {AMOUNTS.map((val) => {
            const active = !isOther && amount === val;
            return (
              <button
                key={val}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setIsOther(false);
                  setAmount(val);
                }}
                className={`rounded-2xl py-3.5 text-lg font-display font-bold border transition-all cursor-pointer ${
                  active
                    ? "bg-navy text-white border-navy"
                    : "bg-cloud text-navy border-line hover:bg-sky-mist/70"
                }`}
              >
                ${val}
              </button>
            );
          })}
          <button
            type="button"
            aria-pressed={isOther}
            onClick={() => setIsOther(true)}
            className={`rounded-2xl py-3.5 text-base font-display font-bold border transition-all cursor-pointer ${
              isOther
                ? "bg-navy text-white border-navy"
                : "bg-cloud text-navy border-line hover:bg-sky-mist/70"
            }`}
          >
            Other
          </button>
        </div>

        {isOther && (
          <div className="pt-1">
            <label htmlFor="donate-other" className="block text-xs font-semibold text-navy mb-1.5">
              Other amount in US dollars
            </label>
            <input
              id="donate-other"
              type="number"
              min="1"
              step="1"
              value={otherValue}
              onChange={(e) => setOtherValue(e.target.value)}
              placeholder="e.g. 75"
              className="w-full rounded-2xl bg-cloud border border-line px-4 py-3 text-base font-semibold text-navy focus:bg-white focus:border-brand-blue"
            />
          </div>
        )}
      </div>

      {/* Fund Allocation */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-navy uppercase tracking-wider">
          Direct my gift to
        </p>
        <div className="flex flex-wrap gap-2">
          {FUNDS.map((f) => {
            const active = fund === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFund(f)}
                className={`rounded-full px-4 py-2 text-xs font-semibold border transition-all cursor-pointer ${
                  active
                    ? "bg-sky-mist text-navy border-brand-blue/40"
                    : "bg-white text-muted border-line hover:text-navy"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {/* Donor info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="donor-name" className="block text-xs font-semibold text-navy mb-1.5">
            Full name
          </label>
          <input
            id="donor-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-2xl bg-cloud border border-line px-4 py-3 text-sm text-navy focus:bg-white focus:border-brand-blue"
          />
        </div>
        <div>
          <label htmlFor="donor-email" className="block text-xs font-semibold text-navy mb-1.5">
            Email
          </label>
          <input
            id="donor-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.org"
            className="w-full rounded-2xl bg-cloud border border-line px-4 py-3 text-sm text-navy focus:bg-white focus:border-brand-blue"
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-2xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="group w-full inline-flex items-center justify-between rounded-full btn-skeu-yellow text-navy font-bold text-base pl-6 pr-2 py-2.5 transition-all cursor-pointer disabled:opacity-60"
      >
        <span>
          {submitting
            ? "Preparing receipt…"
            : formatted
            ? `Donate ${formatted}${frequency === "monthly" ? " a month" : ""}`
            : "Choose an amount"}
        </span>
        <span className="w-10 h-10 rounded-full badge-skeu-dark text-sun-yellow flex items-center justify-center transition-transform group-hover:rotate-6">
          <ArrowUpRight className="w-4 h-4" strokeWidth={2.4} />
        </span>
      </button>

      <p className="flex items-center gap-2 text-xs text-muted">
        <ShieldCheck className="w-4 h-4 text-brand-blue shrink-0" />
        <span>
          Secure payment flow. Final provider to be confirmed with SUKRUPA USA (Stripe, PayPal, or equivalent).
        </span>
      </p>
    </form>
  );
}
