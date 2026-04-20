// FILE: src/app/gravity-score/page.tsx
// PURPOSE: Gravity Score teaser page — Phase 2 scaffold. Shows Shabeer's benchmark
//          score and captures waitlist emails.
// OWNER NOTE: The actual score algorithm is Phase 2. This is a teaser only.

import { WaitlistForm } from "@/components/waitlist-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gravity Score — Your Credibility, Quantified",
  description:
    "Your enterprise sales credibility, quantified. Know exactly where you stand and what to improve. Launching Q3 2026.",
};

export default function GravityScorePage() {
  return (
    <div className="max-w-[1160px] mx-auto px-[4vw] py-16">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        {/* Left: Score gauge */}
        <div className="shrink-0 flex flex-col items-center gap-6">
          {/* Circular score gauge */}
          <div className="relative w-64 h-64">
            <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
              {/* Background ring */}
              <circle
                cx="100" cy="100" r="80"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="16"
              />
              {/* Score ring — Shabeer's benchmark: 100 */}
              <circle
                cx="100" cy="100" r="80"
                fill="none"
                stroke="#c9a84c"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 80}`}
                strokeDashoffset={`${2 * Math.PI * 80 * (1 - 100 / 100)}`}
                style={{
                  filter: "drop-shadow(0 0 12px rgba(201,168,76,0.5))",
                }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="text-[3.5rem] font-bold text-[#c9a84c] leading-none"
                style={{ fontFamily: "var(--font-display)" }}
              >
                100
              </span>
              <span className="text-[0.75rem] text-[rgba(255,255,255,0.45)] uppercase tracking-wider mt-1">
                Benchmark Score
              </span>
            </div>
          </div>

          <div className="text-center">
            <p className="text-[0.85rem] text-[rgba(255,255,255,0.55)]">
              Shabeer Mohamed K · Oracle · IBM
            </p>
            <p className="text-[0.72rem] text-[rgba(201,168,76,0.5)] mt-1">
              President&apos;s Club · JAPAC 100% Club ×5
            </p>
          </div>
        </div>

        {/* Right: Content */}
        <div className="flex-1">
          <p className="eyebrow mb-3">Launching Q3 2026</p>
          <h1
            className="text-[clamp(2rem,5vw,3rem)] font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Gravity Score
          </h1>
          <p
            className="text-[1.3rem] text-[#c9a84c] mb-5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Your credibility, quantified.
          </p>
          <p className="text-[0.95rem] text-[rgba(255,255,255,0.65)] mb-5 leading-relaxed max-w-xl">
            Enterprise sales credibility isn&apos;t just about hitting quota.
            It&apos;s about the depth of your relationships, the complexity of the deals
            you&apos;ve navigated, the industries you understand, and the trust
            CIOs and CFOs place in you.
          </p>
          <p className="text-[0.95rem] text-[rgba(255,255,255,0.65)] mb-8 leading-relaxed max-w-xl">
            The Gravity Score quantifies all of it — so you know exactly where
            you stand and what to build next in your career.
          </p>

          <div className="flex flex-col gap-4 mb-8">
            {[
              "Track deal complexity, stakeholder depth, and win rates",
              "Benchmark against Shabeer&apos;s 30-year baseline",
              "Get a personalised improvement plan",
              "Share your score with employers and clients",
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-[0.9rem] text-[rgba(255,255,255,0.7)]">
                <span className="w-2 h-2 rounded-full bg-[#c9a84c] shrink-0" />
                {feature}
              </div>
            ))}
          </div>

          <WaitlistForm
            source="gravity-score"
            placeholder="your@email.com"
            buttonLabel="Notify Me When It Launches →"
          />
        </div>
      </div>
    </div>
  );
}
