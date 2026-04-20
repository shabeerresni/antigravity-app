// FILE: src/app/page.tsx
// PURPOSE: The AntiGravity homepage — product landing page for the app.
//          Visitors arrive from shabeer.online after clicking "Launch Deal War Room →"
// OWNER NOTE: This is the first page visitors see. It must convert them to try
//             the War Room. The proof numbers come from your actual career.

import Link from "next/link";
import { WaitlistForm } from "@/components/waitlist-form";

const modules = [
  {
    icon: "⚔️",
    name: "Deal War Room",
    description: "Describe your stuck or at-risk deal. Get back a battle-tested strategy from 30 years of enterprise sales.",
    status: "live" as const,
    href: "/war-room",
  },
  {
    icon: "📚",
    name: "Playbook Vault",
    description: "Downloadable frameworks for ELA structuring, annuity renewals, C-level engagement, and competitive displacement.",
    status: "soon" as const,
    href: "/vault",
  },
  {
    icon: "🎙️",
    name: "Shabeer Live",
    description: "8-week cohort sprints and live deal clinics. Bring your real, stuck deals. Leave with a plan.",
    status: "soon" as const,
    href: "/live",
  },
  {
    icon: "🤝",
    name: "Advisory Match",
    description: "Fractional CRO engagement for high-growth teams who need enterprise sales leadership without the full-time overhead.",
    status: "soon" as const,
    href: "/advisory",
  },
  {
    icon: "📊",
    name: "Gravity Score",
    description: "Your enterprise sales credibility, quantified. Know exactly where you stand and what to improve.",
    status: "soon" as const,
    href: "/gravity-score",
  },
];

const proofNumbers = [
  { number: "30", label: "Years in Enterprise Sales" },
  { number: "10×", label: "OCI Growth FY21–24" },
  { number: "5×", label: "JAPAC 100% Club" },
  { number: "₹100Cr+", label: "Deals Closed" },
];

const howItWorks = [
  {
    step: "01",
    icon: "📝",
    title: "Describe your deal in 60 seconds",
    description: "Tell us the industry, deal size, what platform you're selling, what stage you're at, and what's blocking you. The more context, the sharper the advice.",
  },
  {
    step: "02",
    icon: "🧠",
    title: "AI reads the room",
    description: "The AntiGravity advisor — trained on 30 years of enterprise sales patterns — analyses your deal and streams back a real-time strategy.",
  },
  {
    step: "03",
    icon: "🏆",
    title: "Walk in with a plan",
    description: "Get a situation read, the real obstacle, your specific play, exact language for the next CxO email, risks to watch, and a principle that will stick.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="max-w-[1160px] mx-auto px-[4vw] pt-16 pb-12 text-center">
        <p className="eyebrow mb-4">Powered by 30 years of Oracle & IBM enterprise expertise</p>
        <h1
          className="text-[clamp(2.4rem,6vw,4rem)] font-bold text-white mb-5 leading-[1.1]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Your Deal{" "}
          <span className="text-[#c9a84c]">Co-Pilot</span>
        </h1>
        <p className="text-[1.1rem] text-[rgba(255,255,255,0.7)] max-w-xl mx-auto mb-8 leading-relaxed">
          AI-powered strategy, battle-tested frameworks, and mentorship forged
          across Oracle, IBM, and APAC&apos;s most competitive enterprise markets.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          <Link
            href="/war-room"
            className="flex items-center gap-2 bg-[#c9a84c] text-[rgba(10,22,40,0.98)] font-semibold px-7 py-3.5 rounded-full hover:-translate-y-1 transition-transform duration-150 shadow-[0_14px_30px_rgba(201,168,76,0.3)] text-[1rem]"
          >
            Try Deal War Room — Free →
          </Link>
          <Link
            href="/sign-in"
            className="flex items-center gap-2 text-[rgba(255,255,255,0.8)] border border-[rgba(201,168,76,0.35)] px-7 py-3.5 rounded-full hover:border-[rgba(201,168,76,0.6)] hover:text-white transition-all duration-150 text-[1rem]"
          >
            Sign in
          </Link>
        </div>

        {/* Credential bar */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.78rem] text-[rgba(201,168,76,0.75)] tracking-wide">
          {["Oracle President's Club", "JAPAC 100% Club ×5", "30 Years", "IBM APAC"].map((cred) => (
            <span key={cred} className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-[rgba(201,168,76,0.5)]" />
              {cred}
            </span>
          ))}
        </div>
      </section>

      {/* ─── PROOF NUMBERS ─────────────────────────────────────── */}
      <section className="max-w-[1160px] mx-auto px-[4vw] py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {proofNumbers.map(({ number, label }) => (
            <div
              key={label}
              className="text-center p-6 rounded-[1.15rem] bg-[rgba(255,255,255,0.03)] border border-[rgba(201,168,76,0.12)]"
            >
              <div
                className="text-[2.5rem] font-bold text-[#c9a84c] leading-none mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {number}
              </div>
              <div className="text-[0.8rem] text-[rgba(255,255,255,0.55)] leading-tight">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── MODULE CARDS ──────────────────────────────────────── */}
      <section className="max-w-[1160px] mx-auto px-[4vw] py-12">
        <p className="eyebrow text-center mb-3">The Platform</p>
        <h2
          className="text-[clamp(1.7rem,4vw,2.4rem)] font-bold text-white text-center mb-10"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Five modules. One operating system for serious sellers.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((mod) => (
            <Link
              key={mod.name}
              href={mod.href}
              className={`group relative flex flex-col gap-3 p-6 rounded-[1.15rem] border transition-all duration-200 hover:-translate-y-1 ${
                mod.status === "live"
                  ? "bg-[rgba(201,168,76,0.06)] border-[rgba(201,168,76,0.35)] shadow-[0_0_30px_rgba(201,168,76,0.08)]"
                  : "bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.08)] hover:border-[rgba(201,168,76,0.2)]"
              }`}
            >
              {/* Status badge */}
              <div className="flex items-center justify-between">
                <span className="text-2xl">{mod.icon}</span>
                {mod.status === "live" ? (
                  <span className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-[#c9a84c] bg-[rgba(201,168,76,0.12)] px-2.5 py-1 rounded-full border border-[rgba(201,168,76,0.25)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
                    Live Now
                  </span>
                ) : (
                  <span className="text-[0.65rem] font-semibold uppercase tracking-wider text-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.05)] px-2.5 py-1 rounded-full border border-[rgba(255,255,255,0.08)]">
                    Coming Soon
                  </span>
                )}
              </div>
              <h3
                className="text-[1.05rem] font-semibold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {mod.name}
              </h3>
              <p className="text-[0.85rem] text-[rgba(255,255,255,0.55)] leading-relaxed flex-1">
                {mod.description}
              </p>
              <span
                className={`text-[0.85rem] font-medium mt-auto ${
                  mod.status === "live" ? "text-[#c9a84c]" : "text-[rgba(255,255,255,0.3)]"
                } group-hover:underline`}
              >
                {mod.status === "live" ? "Try it free →" : "Join waitlist →"}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── HOW IT WORKS ──────────────────────────────────────── */}
      <section className="max-w-[1160px] mx-auto px-[4vw] py-12">
        <p className="eyebrow text-center mb-3">How It Works</p>
        <h2
          className="text-[clamp(1.7rem,4vw,2.2rem)] font-bold text-white text-center mb-12"
          style={{ fontFamily: "var(--font-display)" }}
        >
          From stuck deal to clear strategy in 3 steps
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Connector lines between steps (desktop) */}
          <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.3)] to-transparent" />
          {howItWorks.map((step, i) => (
            <div key={step.step} className="relative flex flex-col gap-3 text-center">
              <div className="flex flex-col items-center gap-3 mb-2">
                <div className="w-14 h-14 rounded-full bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.25)] flex items-center justify-center text-2xl">
                  {step.icon}
                </div>
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[rgba(201,168,76,0.6)]">
                  Step {step.step}
                </span>
              </div>
              <h3
                className="text-[1rem] font-semibold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {step.title}
              </h3>
              <p className="text-[0.85rem] text-[rgba(255,255,255,0.55)] leading-relaxed">
                {step.description}
              </p>
              {/* Vertical connector (mobile) */}
              {i < howItWorks.length - 1 && (
                <div className="md:hidden mx-auto mt-4 w-px h-6 bg-[rgba(201,168,76,0.25)]" />
              )}
            </div>
          ))}
        </div>

        {/* CTA below steps */}
        <div className="text-center mt-10">
          <Link
            href="/war-room"
            className="inline-flex items-center gap-2 bg-[#c9a84c] text-[rgba(10,22,40,0.98)] font-semibold px-8 py-3.5 rounded-full hover:-translate-y-1 transition-transform duration-150 shadow-[0_14px_30px_rgba(201,168,76,0.3)] text-[1rem]"
          >
            Start Your First Analysis — Free →
          </Link>
          <p className="mt-3 text-[0.78rem] text-[rgba(255,255,255,0.35)]">
            No credit card · 3 free queries per month · Takes 60 seconds to start
          </p>
        </div>
      </section>

      {/* ─── WAITLIST ──────────────────────────────────────────── */}
      <section className="max-w-[1160px] mx-auto px-[4vw] py-12">
        <div className="rounded-[1.5rem] border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] p-10 text-center">
          <p className="eyebrow mb-3">Playbook Vault · Coming Soon</p>
          <h2
            className="text-[clamp(1.5rem,3.5vw,2rem)] font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Playbook Vault launches soon — be first to know
          </h2>
          <p className="text-[0.9rem] text-[rgba(255,255,255,0.55)] max-w-md mx-auto mb-7">
            Downloadable frameworks for ELA structuring, annuity renewals, C-level engagement,
            and competitive displacement. Built from 30 years of real deals.
          </p>
          <WaitlistForm source="vault" />
        </div>
      </section>
    </>
  );
}
