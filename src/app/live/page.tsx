// FILE: src/app/live/page.tsx
// PURPOSE: Shabeer Live — 8-week cohort program page. Phase 2 scaffold.
// OWNER NOTE: Update cohort dates when confirmed. Replace Calendly link.

import { WaitlistForm } from "@/components/waitlist-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shabeer Live — Deal Sprint Cohort",
  description:
    "8-week cohort sprints and live deal clinics with Shabeer Mohamed K. Bring your stuck deals. Leave with a plan.",
};

const included = [
  { icon: "🎙️", item: "Weekly live sessions (90 min each) with Shabeer" },
  { icon: "🔥", item: "Live Deal Clinic — bring your real stuck deals" },
  { icon: "💬", item: "Private community of enterprise sellers" },
  { icon: "🎥", item: "Session recordings for lifetime access" },
  { icon: "🎯", item: "1-on-1 hot seat session (one per cohort)" },
  { icon: "📚", item: "2 Playbook Vault frameworks included" },
];

export default function LivePage() {
  return (
    <div className="max-w-[1160px] mx-auto px-[4vw] py-12">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="eyebrow mb-3">Phase 2 · Coming Soon</p>
        <h1
          className="text-[clamp(2rem,5vw,3rem)] font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          The Deal Sprint
        </h1>
        <p
          className="text-[1.3rem] text-[#c9a84c] mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          8-Week Cohort Program
        </p>
        <p className="text-[1rem] text-[rgba(255,255,255,0.6)] max-w-xl mx-auto">
          Bring your real, stuck deals. Work them live with a President&apos;s Club winner
          who has sat across the table from CIOs and CFOs across APAC.
        </p>
      </div>

      {/* What's included + CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
        {/* Left: What's included */}
        <div className="rounded-[1.15rem] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] p-8">
          <h2
            className="text-[1.2rem] font-semibold text-white mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What&apos;s Included
          </h2>
          <ul className="flex flex-col gap-4">
            {included.map(({ icon, item }) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-xl shrink-0 mt-0.5">{icon}</span>
                <span className="text-[0.9rem] text-[rgba(255,255,255,0.75)]">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-[rgba(255,255,255,0.08)]">
            <div className="flex items-baseline gap-2 mb-1">
              <span
                className="text-[2rem] font-bold text-[#c9a84c]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                $1,200
              </span>
              <span className="text-[rgba(255,255,255,0.45)]">per seat</span>
            </div>
            <p className="text-[0.8rem] text-[rgba(255,255,255,0.35)]">
              Limited to 15 participants per cohort
            </p>
          </div>
        </div>

        {/* Right: Next cohort + waitlist */}
        <div className="flex flex-col gap-6">
          <div className="rounded-[1.15rem] border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] p-6">
            <p className="text-[0.75rem] font-semibold uppercase tracking-widest text-[rgba(201,168,76,0.6)] mb-2">
              Next Cohort
            </p>
            <p
              className="text-[1.5rem] font-bold text-white mb-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              TBA — Join the Waitlist
            </p>
            <p className="text-[0.85rem] text-[rgba(255,255,255,0.45)]">
              Cohort dates will be announced to waitlist members first.
            </p>
          </div>

          <div className="rounded-[1.15rem] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] p-6">
            <h3
              className="text-[1rem] font-semibold text-white mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Reserve Your Spot
            </h3>
            <p className="text-[0.85rem] text-[rgba(255,255,255,0.5)] mb-5">
              Be first to know when the cohort opens. Waitlist members get priority access.
            </p>
            <WaitlistForm
              source="live"
              placeholder="your@email.com"
              buttonLabel="Reserve My Spot →"
            />
          </div>
        </div>
      </div>

      {/* Who this is for */}
      <div className="rounded-[1.5rem] border border-[rgba(255,255,255,0.08)] p-10 text-center">
        <p className="eyebrow mb-3">Who This Is For</p>
        <h2
          className="text-[clamp(1.3rem,3vw,1.8rem)] font-bold text-white mb-6"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Enterprise sellers who are tired of generic training
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-left">
          {[
            {
              title: "You have real deals stuck",
              desc: "Not hypothetical case studies — your actual pipeline problems, worked live.",
            },
            {
              title: "You sell $100K+ deals",
              desc: "The tactics here are calibrated for complex, multi-stakeholder enterprise sales.",
            },
            {
              title: "You want direct mentorship",
              desc: "Not a recorded course — live sessions with someone who has closed ₹100Cr+ in enterprise.",
            },
          ].map((point) => (
            <div
              key={point.title}
              className="p-5 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
            >
              <h4 className="font-semibold text-white text-[0.95rem] mb-2">
                {point.title}
              </h4>
              <p className="text-[0.85rem] text-[rgba(255,255,255,0.5)]">{point.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
