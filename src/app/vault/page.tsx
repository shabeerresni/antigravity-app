// FILE: src/app/vault/page.tsx
// PURPOSE: Playbook Vault — Phase 2 scaffold. Shows blurred placeholder cards
//          and an email waitlist form.
// ACTION (Phase 2): Upload real PDFs to Cloudflare R2 and toggle isPublished in DB

import { WaitlistForm } from "@/components/waitlist-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Playbook Vault",
  description:
    "Downloadable frameworks for ELA structuring, annuity renewals, C-level engagement, and competitive displacement. Coming soon.",
};

const playbookPlaceholders = [
  { title: "ELA Structuring Framework", category: "Contracts", price: "$199" },
  { title: "Annuity Renewal Playbook", category: "Renewals", price: "$149" },
  { title: "C-Level Engagement Guide", category: "Executive Sales", price: "$199" },
  { title: "Competitive Displacement Tactics", category: "Competition", price: "$179" },
  { title: "BFSI Cloud Sales Handbook", category: "Industry", price: "$249" },
  { title: "OCI vs AWS Battle Card", category: "Competition", price: "$99" },
];

export default function VaultPage() {
  return (
    <div className="max-w-[1160px] mx-auto px-[4vw] py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="eyebrow mb-3">Phase 2 · Coming Soon</p>
        <h1
          className="text-[clamp(2rem,5vw,3rem)] font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          The Playbook Vault
        </h1>
        <p className="text-[1.05rem] text-[rgba(255,255,255,0.6)] max-w-xl mx-auto">
          Frameworks for serious sellers. Every playbook distilled from real
          enterprise deals across Oracle, IBM, and APAC markets.
        </p>
      </div>

      {/* Blurred placeholder cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
        {playbookPlaceholders.map((book, i) => (
          <div
            key={i}
            className="relative rounded-[1.15rem] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] overflow-hidden group"
          >
            {/* Blurred preview area */}
            <div className="relative h-36 bg-gradient-to-br from-[rgba(201,168,76,0.08)] to-[rgba(255,255,255,0.02)] flex items-center justify-center">
              <div className="blur-sm opacity-40 text-center px-4">
                <div className="w-16 h-20 mx-auto bg-[rgba(201,168,76,0.2)] rounded-lg mb-2 flex items-center justify-center text-2xl">
                  📄
                </div>
              </div>
              {/* Lock overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-[rgba(10,22,40,0.8)] border border-[rgba(201,168,76,0.3)] flex items-center justify-center text-lg">
                  🔒
                </div>
              </div>
            </div>
            <div className="p-5">
              <span className="text-[0.65rem] uppercase tracking-widest text-[rgba(201,168,76,0.6)] font-semibold">
                {book.category}
              </span>
              <h3
                className="text-[0.95rem] font-semibold text-white mt-1 mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {book.title}
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-[#c9a84c] font-bold text-[1.1rem]">
                  {book.price}
                </span>
                <span className="text-[0.72rem] text-[rgba(255,255,255,0.3)] border border-[rgba(255,255,255,0.08)] px-2.5 py-1 rounded-full">
                  Coming Soon
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Waitlist CTA */}
      <div className="rounded-[1.5rem] border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] p-10 text-center">
        <p className="eyebrow mb-3">Be First to Know</p>
        <h2
          className="text-[clamp(1.5rem,3vw,1.9rem)] font-bold text-white mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Get notified when the Vault opens
        </h2>
        <p className="text-[0.9rem] text-[rgba(255,255,255,0.5)] max-w-md mx-auto mb-7">
          Early subscribers get 30% off their first playbook purchase.
        </p>
        <WaitlistForm
          source="vault"
          placeholder="your@email.com"
          buttonLabel="Notify Me →"
        />
      </div>
    </div>
  );
}
