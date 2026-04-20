"use client";
// FILE: src/components/waitlist-form.tsx
// PURPOSE: Reusable email capture form used on the homepage and Phase 2 pages.
// OWNER NOTE: This sends emails to /api/waitlist. Make sure RESEND_API_KEY is set
//             in .env.local for confirmation emails to be sent.

import { useState } from "react";

type WaitlistSource = "vault" | "live" | "advisory" | "gravity-score";

interface WaitlistFormProps {
  source: WaitlistSource;
  placeholder?: string;
  buttonLabel?: string;
}

export const WaitlistForm = ({
  source,
  placeholder = "your@email.com",
  buttonLabel = "Notify Me →",
}: WaitlistFormProps) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Failed to join waitlist");
      }

      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-full bg-[rgba(201,168,76,0.15)] border border-[rgba(201,168,76,0.3)] flex items-center justify-center text-xl">
          ✓
        </div>
        <p className="text-[#c9a84c] font-medium">You&apos;re on the list!</p>
        <p className="text-[0.82rem] text-[rgba(255,255,255,0.45)]">
          We&apos;ll email you as soon as it launches.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        required
        className="flex-1 px-5 py-3 rounded-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.12)] text-white placeholder-[rgba(255,255,255,0.35)] text-[0.9rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors"
        disabled={status === "loading"}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="px-6 py-3 rounded-full bg-[#c9a84c] text-[rgba(10,22,40,0.98)] font-semibold text-[0.9rem] hover:-translate-y-0.5 transition-transform duration-150 shadow-[0_8px_20px_rgba(201,168,76,0.25)] disabled:opacity-60 disabled:translate-y-0 whitespace-nowrap"
      >
        {status === "loading" ? "..." : buttonLabel}
      </button>
      {status === "error" && (
        <p className="text-red-400 text-[0.8rem] text-center sm:col-span-2 w-full">
          {errorMsg}
        </p>
      )}
    </form>
  );
};
