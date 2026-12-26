"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";

interface InquiryFormProps {
  formType: "BBB Inquiry" | "Program Interest" | "Event Registration" | "Community Inquiry" | "Contact Message";
  chipLabel?: string;
  chipOptions?: string[];
  defaultChip?: string;
  orgLabel?: string;
  orgOptional?: boolean;
  showMessage?: boolean;
  submitLabel: string;
  successTitle: string;
  successBody: string;
  theme?: "light" | "dark";
  contextSlug?: string;
}

export function InquiryForm({
  formType,
  chipLabel,
  chipOptions,
  defaultChip,
  orgLabel = "School or organization",
  orgOptional = false,
  showMessage = true,
  submitLabel,
  successTitle,
  successBody,
  theme = "light",
  contextSlug,
}: InquiryFormProps) {
  const [selectedChip, setSelectedChip] = useState(
    defaultChip || (chipOptions ? chipOptions[0] : "")
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  const isDark = theme === "dark";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!orgOptional && orgLabel && !org.trim()) {
      setError(`Please enter your ${orgLabel.toLowerCase()}.`);
      return;
    }
    setError("");
    setStatus("submitting");
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType,
          category: selectedChip,
          name: name.trim(),
          email: email.trim(),
          organization: org.trim(),
          message: message.trim(),
          contextSlug,
        }),
      });
    } catch {
      // Demo-safe fallback acknowledgement
    }
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div
        className={`rounded-[28px] p-8 text-center border ${
          isDark
            ? "bg-white/10 border-white/20 text-white"
            : "bg-sky-mist/60 border-line text-navy"
        }`}
      >
        <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-sun-yellow text-navy flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-2xl font-bold">{successTitle}</h3>
        <p className={`mt-2 text-sm max-w-sm mx-auto ${isDark ? "text-white/80" : "text-muted"}`}>
          {successBody}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setName("");
            setEmail("");
            setOrg("");
            setMessage("");
          }}
          className={`mt-6 text-sm font-semibold underline underline-offset-4 cursor-pointer ${
            isDark ? "text-sun-yellow" : "text-brand-blue"
          }`}
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputCls = isDark
    ? "w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:bg-white/15 focus:border-sun-yellow transition-colors"
    : "w-full rounded-2xl bg-cloud border border-line px-4 py-3 text-sm text-navy placeholder:text-muted/70 focus:bg-white focus:border-brand-blue transition-colors";

  const labelCls = isDark
    ? "block text-xs font-semibold text-white/85 mb-1.5"
    : "block text-xs font-semibold text-navy mb-1.5";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {chipOptions && chipOptions.length > 0 && (
        <div>
          {chipLabel && <p className={labelCls}>{chipLabel}</p>}
          <div className="flex flex-wrap gap-2">
            {chipOptions.map((opt) => {
              const active = selectedChip === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedChip(opt)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? isDark
                        ? "bg-sun-yellow text-navy border-sun-yellow"
                        : "bg-navy text-white border-navy"
                      : isDark
                      ? "bg-white/5 text-white/85 border-white/20 hover:bg-white/15"
                      : "bg-white text-navy border-line hover:bg-sky-mist/60"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${formType}-name`} className={labelCls}>
            Full name
          </label>
          <input
            id={`${formType}-name`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${formType}-email`} className={labelCls}>
            Email
          </label>
          <input
            id={`${formType}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.org"
            className={inputCls}
          />
        </div>
      </div>

      {orgLabel && (
        <div>
          <label htmlFor={`${formType}-org`} className={labelCls}>
            {orgLabel}{" "}
            {orgOptional && (
              <span className={isDark ? "text-white/55 font-normal" : "text-muted font-normal"}>
                (optional)
              </span>
            )}
          </label>
          <input
            id={`${formType}-org`}
            type="text"
            required={!orgOptional}
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            placeholder="School, college, or organization"
            className={inputCls}
          />
        </div>
      )}

      {showMessage && (
        <div>
          <label htmlFor={`${formType}-msg`} className={labelCls}>
            Message{" "}
            <span className={isDark ? "text-white/55 font-normal" : "text-muted font-normal"}>
              (optional)
            </span>
          </label>
          <textarea
            id={`${formType}-msg`}
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us a little about how you’d like to connect…"
            className={`${inputCls} resize-none`}
          />
        </div>
      )}

      {error && (
        <div
          role="alert"
          className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-medium ${
            isDark
              ? "bg-sun-yellow/15 text-sun-yellow border border-sun-yellow/30"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={`group w-full sm:w-auto inline-flex items-center justify-between gap-4 rounded-full font-bold text-sm pl-6 pr-2 py-2 transition-all cursor-pointer disabled:opacity-60 ${
          isDark ? "btn-skeu-yellow text-navy" : "btn-skeu-navy text-white"
        }`}
      >
        <span>{status === "submitting" ? "Sending…" : submitLabel}</span>
        <span
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform group-hover:rotate-6 ${
            isDark ? "badge-skeu-dark text-sun-yellow" : "badge-skeu-yellow text-navy"
          }`}
        >
          <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
        </span>
      </button>
    </form>
  );
}
