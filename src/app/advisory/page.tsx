// FILE: src/app/advisory/page.tsx
// PURPOSE: Advisory Match — fractional CRO engagement for high-growth teams.
//          Phase 2 scaffold with application form.
// OWNER NOTE: ACTION REQUIRED: Replace the Calendly link below with your real booking URL.
//             Get your link from: https://calendly.com

import { WaitlistForm } from "@/components/waitlist-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advisory Match",
  description:
    "Fractional CRO and strategic sales advisory for high-growth enterprise teams. Apply to work directly with Shabeer Mohamed K.",
};

const capabilities = [
  "Enterprise sales strategy and GTM design",
  "Revenue team hiring, structure, and compensation",
  "Pipeline review and deal coaching",
  "Board-level sales reporting and forecasting",
  "OCI / cloud competitive displacement strategy",
  "ELA structuring and large deal architecture",
];

export default function AdvisoryPage() {
  return (
    <div className="max-w-[1160px] mx-auto px-[4vw] py-12">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="eyebrow mb-3">Fractional CRO · Strategic Advisory</p>
        <h1
          className="text-[clamp(2rem,5vw,3rem)] font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Advisory Match
        </h1>
        <p className="text-[1rem] text-[rgba(255,255,255,0.6)] max-w-xl mx-auto">
          Enterprise sales leadership without the full-time overhead.
          Work directly with Shabeer Mohamed K — Oracle President&apos;s Club,
          IBM APAC, 30 years of building revenue teams.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">
        {/* Left: What you get */}
        <div>
          <h2
            className="text-[1.3rem] font-semibold text-white mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Fractional CRO Engagement
          </h2>
          <p className="text-[0.9rem] text-[rgba(255,255,255,0.65)] mb-6 leading-relaxed">
            You get a Senior Sales Director who has built and led enterprise revenue
            teams at Oracle and IBM across India, APAC, and global markets — without
            hiring a full-time C-suite executive.
          </p>
          <p className="text-[0.9rem] text-[rgba(255,255,255,0.65)] mb-8 leading-relaxed">
            Engagements are selective. I work with 2–3 companies at a time to ensure
            each team gets genuine attention, not a checkbox.
          </p>

          <h3
            className="text-[1rem] font-semibold text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What I bring to your team:
          </h3>
          <ul className="flex flex-col gap-3">
            {capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-3 text-[0.88rem] text-[rgba(255,255,255,0.7)]">
                <span className="text-[#c9a84c] mt-0.5">→</span>
                {cap}
              </li>
            ))}
          </ul>

          {/* Calendly CTA */}
          {/* ACTION REQUIRED: Replace REPLACE_ME with your actual Calendly URL */}
          <a
            href="https://calendly.com/REPLACE_ME"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-8 bg-[#c9a84c] text-[rgba(10,22,40,0.98)] font-semibold px-7 py-3.5 rounded-full hover:-translate-y-1 transition-transform shadow-[0_14px_30px_rgba(201,168,76,0.3)] text-[0.95rem]"
          >
            Book Discovery Call →
          </a>
          <p className="text-[0.75rem] text-[rgba(255,255,255,0.3)] mt-2">
            30-minute call · No commitment
          </p>
        </div>

        {/* Right: Application form */}
        <div className="rounded-[1.15rem] border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.03)] p-7">
          <h3
            className="text-[1.1rem] font-semibold text-white mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tell Me About Your Team
          </h3>
          <p className="text-[0.82rem] text-[rgba(255,255,255,0.45)] mb-6">
            Share the basics and I&apos;ll reach out personally.
          </p>
          <AdvisoryForm />
        </div>
      </div>
    </div>
  );
}

// Inline client form component
function AdvisoryForm() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
          Your Name
        </label>
        <input
          type="text"
          placeholder="Full name"
          className="w-full px-4 py-2.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.25)] text-[0.88rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors"
        />
      </div>
      <div>
        <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
          Company
        </label>
        <input
          type="text"
          placeholder="Company name"
          className="w-full px-4 py-2.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.25)] text-[0.88rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors"
        />
      </div>
      <div>
        <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
          Funding Stage
        </label>
        <select
          className="w-full px-4 py-2.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white text-[0.88rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors appearance-none"
        >
          <option value="" className="bg-[#0a1628]">Select stage…</option>
          <option className="bg-[#0a1628]">Pre-seed / Bootstrapped</option>
          <option className="bg-[#0a1628]">Seed</option>
          <option className="bg-[#0a1628]">Series A</option>
          <option className="bg-[#0a1628]">Series B+</option>
          <option className="bg-[#0a1628]">Growth / Post-IPO</option>
        </select>
      </div>
      <div>
        <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
          Key Challenge
        </label>
        <textarea
          rows={4}
          placeholder="What's the core sales or revenue challenge you're trying to solve?"
          className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.25)] text-[0.88rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors resize-none"
        />
      </div>
      {/* Using waitlist endpoint as enquiry capture for now */}
      <WaitlistForm
        source="advisory"
        placeholder="your@email.com"
        buttonLabel="Submit Application →"
      />
    </div>
  );
}
