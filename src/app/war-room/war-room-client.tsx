"use client";
// FILE: src/app/war-room/war-room-client.tsx
// PURPOSE: The interactive War Room UI — intake form + AI response streaming panel.
// OWNER NOTE: The AI response streams from /api/war-room. This component handles
//             the stream display, usage counter, and session history.

import { useState, useRef } from "react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

// Types matching the intake form fields
interface IntakeFormData {
  dealName: string;
  industry: string;
  platform: string;
  dealSize: string;
  dealStage: string;
  challenge: string;
  competitor: string;
  champion: string;
}

interface RecentSession {
  id: string;
  dealName: string | null;
  industry: string;
  dealSize: string;
  dealStage: string;
  createdAt: Date | null;
  publicSlug: string | null;
}

interface WarRoomClientProps {
  userId: string;
  userName: string;
  plan: "free" | "pro" | "advisory";
  remaining: number;
  limit: number;
  recentSessions: RecentSession[];
}

const INDUSTRIES = [
  "BFSI",
  "Pharma & Life Sciences",
  "Manufacturing",
  "Retail & Consumer",
  "Public Sector",
  "Tech & SaaS",
  "Logistics & Supply Chain",
  "Energy",
  "Other",
];

const PLATFORMS = [
  "Oracle OCI",
  "AWS",
  "Microsoft Azure",
  "Google Cloud Platform",
  "Multi-cloud Strategy",
  "SaaS Platform",
  "On-prem to Cloud Migration",
  "Other",
];

const DEAL_SIZES = [
  "Under $100K",
  "$100K – $500K",
  "$500K – $2M",
  "$2M+",
  "Not disclosed",
];

const DEAL_STAGES = [
  "Prospecting",
  "Discovery",
  "Proposal Submitted",
  "Negotiation",
  "Stalled / No Response",
  "At-Risk Renewal",
  "Competitive Displacement",
  "Trying to Upsell / Expand",
];

const STARTER_CHIPS = [
  "AWS is undercutting my OCI deal by 35% — how do I respond?",
  "My champion just left the company. Deal is at $800K. What now?",
  "CFO has stalled the renewal. We've sent 4 emails. Nothing.",
];

const defaultForm: IntakeFormData = {
  dealName: "",
  industry: "",
  platform: "",
  dealSize: "",
  dealStage: "",
  challenge: "",
  competitor: "",
  champion: "",
};

// Parses and renders the markdown-like AI response
const AiResponseRenderer = ({ text }: { text: string }) => {
  const lines = text.split("\n");
  return (
    <div className="ai-response space-y-1">
      {lines.map((line, i) => {
        if (line.startsWith("## ")) {
          return (
            <h2
              key={i}
              className="text-[#c9a84c] font-semibold text-[1.05rem] mt-5 mb-2 pl-3 border-l-[3px] border-[#c9a84c]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {line.replace("## ", "")}
            </h2>
          );
        }
        if (line.startsWith("> ")) {
          return (
            <blockquote
              key={i}
              className="border-l-[3px] border-[rgba(201,168,76,0.4)] pl-4 py-2 my-2 bg-[rgba(201,168,76,0.05)] rounded-r-lg italic text-[rgba(255,255,255,0.88)]"
            >
              {line.replace("> ", "")}
            </blockquote>
          );
        }
        if (line.startsWith("**") && line.endsWith("**")) {
          return (
            <p key={i} className="font-semibold text-[#c9a84c] mt-3 mb-1">
              {line.replace(/\*\*/g, "")}
            </p>
          );
        }
        if (line.trim() === "") {
          return <div key={i} className="h-2" />;
        }
        // Handle inline bold
        const withBold = line.replace(/\*\*(.+?)\*\*/g, '<strong class="text-[#c9a84c]">$1</strong>');
        return (
          <p
            key={i}
            className="text-[rgba(255,255,255,0.85)] leading-relaxed"
            dangerouslySetInnerHTML={{ __html: withBold }}
          />
        );
      })}
    </div>
  );
};

export const WarRoomClient = ({
  userId,
  userName,
  plan,
  remaining,
  limit,
  recentSessions,
}: WarRoomClientProps) => {
  // userId available for future server action calls
  void userId;
  const [form, setForm] = useState<IntakeFormData>(defaultForm);
  const [isStreaming, setIsStreaming] = useState(false);
  const [response, setResponse] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied">("idle");
  const [shareStatus, setShareStatus] = useState<"idle" | "loading" | "copied">("idle");
  const [localRemaining, setLocalRemaining] = useState(remaining);
  const responseRef = useRef<HTMLDivElement>(null);

  const handleChipClick = (text: string) => {
    setForm((prev) => ({ ...prev, challenge: text }));
    // Scroll to form on mobile
    document.getElementById("intake-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isStreaming) return;
    if (localRemaining === 0 && plan === "free") return;

    setIsStreaming(true);
    setResponse("");
    setSessionId(null);

    try {
      const res = await fetch("/api/war-room", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (res.status === 429) {
          setResponse("## Limit Reached\n\nYou've used all your free queries for this month. Upgrade to Pro for unlimited access.");
        } else {
          setResponse(`## Error\n\n${data.error ?? "Something went wrong. Please try again."}`);
        }
        setIsStreaming(false);
        return;
      }

      // Get session ID from header
      const newSessionId = res.headers.get("x-session-id");
      if (newSessionId) setSessionId(newSessionId);

      // Decrement local counter for free users
      if (plan === "free") {
        setLocalRemaining((prev) => Math.max(0, prev - 1));
      }

      // Stream the response
      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error("No response body");

      let accumulated = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;
        setResponse(accumulated);
        // Auto-scroll response panel
        if (responseRef.current) {
          responseRef.current.scrollTop = responseRef.current.scrollHeight;
        }
      }
    } catch (err) {
      setResponse(`## Error\n\n${err instanceof Error ? err.message : "Something went wrong."}`);
    } finally {
      setIsStreaming(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(response);
    setCopyStatus("copied");
    setTimeout(() => setCopyStatus("idle"), 2000);
  };

  const handleShare = async () => {
    if (!sessionId) return;
    setShareStatus("loading");
    try {
      const res = await fetch(`/api/sessions/${sessionId}/share`, { method: "POST" });
      const data = await res.json();
      if (data.url) {
        navigator.clipboard.writeText(data.url);
        setShareStatus("copied");
        setTimeout(() => setShareStatus("idle"), 3000);
      }
    } catch {
      setShareStatus("idle");
    }
  };

  const isAtLimit = plan === "free" && localRemaining === 0;
  const hasResponse = response.length > 0;

  return (
    <div className="max-w-[1160px] mx-auto px-[4vw] py-8">
      {/* ── PAGE HEADER ── */}
      <div className="mb-8">
        <p className="eyebrow mb-2">
          {userName ? `Welcome back, ${userName}` : "Deal War Room"}
        </p>
        <h1
          className="text-[clamp(1.8rem,4vw,2.5rem)] font-bold text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Deal War Room
        </h1>
        <p className="text-[rgba(255,255,255,0.55)] mt-1">
          Describe your deal. Get a battle-tested strategy.
        </p>
      </div>

      {/* ── TWO-PANEL LAYOUT ── */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* ══════════════════════════════════════════════
            LEFT PANEL — Intake Form (40%)
        ══════════════════════════════════════════════ */}
        <div className="w-full lg:w-[42%] shrink-0">
          <div className="rounded-[1.15rem] border border-[rgba(201,168,76,0.2)] bg-[rgba(255,255,255,0.03)] p-6">
            <h2
              className="text-[1.1rem] font-semibold text-white mb-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Describe Your Deal
            </h2>
            <p className="text-[0.82rem] text-[rgba(255,255,255,0.45)] mb-5">
              The more specific you are, the sharper the strategy.
            </p>

            <form id="intake-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Deal Name */}
              <div>
                <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
                  Deal Name <span className="text-[rgba(255,255,255,0.3)]">(optional)</span>
                </label>
                <input
                  type="text"
                  value={form.dealName}
                  onChange={(e) => setForm((p) => ({ ...p, dealName: e.target.value }))}
                  placeholder="e.g. Infosys — OCI Migration"
                  className="w-full px-4 py-2.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.25)] text-[0.88rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors"
                />
              </div>

              {/* Industry */}
              <div>
                <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
                  Industry / Vertical <span className="text-[#c9a84c]">*</span>
                </label>
                <select
                  value={form.industry}
                  onChange={(e) => setForm((p) => ({ ...p, industry: e.target.value }))}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white text-[0.88rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors appearance-none"
                >
                  <option value="" disabled className="bg-[#0a1628]">Select industry…</option>
                  {INDUSTRIES.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#0a1628]">{opt}</option>
                  ))}
                </select>
              </div>

              {/* Platform */}
              <div>
                <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
                  Cloud Platform Being Sold <span className="text-[#c9a84c]">*</span>
                </label>
                <select
                  value={form.platform}
                  onChange={(e) => setForm((p) => ({ ...p, platform: e.target.value }))}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white text-[0.88rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors appearance-none"
                >
                  <option value="" disabled className="bg-[#0a1628]">Select platform…</option>
                  {PLATFORMS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#0a1628]">{opt}</option>
                  ))}
                </select>
              </div>

              {/* Deal Size + Stage (side by side) */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
                    Deal Size <span className="text-[#c9a84c]">*</span>
                  </label>
                  <select
                    value={form.dealSize}
                    onChange={(e) => setForm((p) => ({ ...p, dealSize: e.target.value }))}
                    required
                    className="w-full px-3 py-2.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white text-[0.82rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors appearance-none"
                  >
                    <option value="" disabled className="bg-[#0a1628]">Select…</option>
                    {DEAL_SIZES.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0a1628]">{opt}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
                    Deal Stage <span className="text-[#c9a84c]">*</span>
                  </label>
                  <select
                    value={form.dealStage}
                    onChange={(e) => setForm((p) => ({ ...p, dealStage: e.target.value }))}
                    required
                    className="w-full px-3 py-2.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white text-[0.82rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors appearance-none"
                  >
                    <option value="" disabled className="bg-[#0a1628]">Select…</option>
                    {DEAL_STAGES.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0a1628]">{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Challenge */}
              <div>
                <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
                  Your Challenge <span className="text-[#c9a84c]">*</span>
                </label>
                <textarea
                  value={form.challenge}
                  onChange={(e) => setForm((p) => ({ ...p, challenge: e.target.value }))}
                  required
                  rows={5}
                  placeholder="Describe what's happening. Who are the key stakeholders? What's blocking progress? What have you already tried? The more context, the sharper the advice you'll receive."
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.25)] text-[0.88rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors resize-none leading-relaxed"
                  style={{ minHeight: "140px" }}
                />
              </div>

              {/* Competitor */}
              <div>
                <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
                  Competitor Threat <span className="text-[rgba(255,255,255,0.3)]">(optional)</span>
                </label>
                <input
                  type="text"
                  value={form.competitor}
                  onChange={(e) => setForm((p) => ({ ...p, competitor: e.target.value }))}
                  placeholder="e.g. AWS with a 30% price discount, incumbent vendor relationship"
                  className="w-full px-4 py-2.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.25)] text-[0.88rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors"
                />
              </div>

              {/* Champion */}
              <div>
                <label className="block text-[0.8rem] text-[rgba(255,255,255,0.55)] mb-1.5">
                  Your Internal Champion <span className="text-[rgba(255,255,255,0.3)]">(optional)</span>
                </label>
                <input
                  type="text"
                  value={form.champion}
                  onChange={(e) => setForm((p) => ({ ...p, champion: e.target.value }))}
                  placeholder="e.g. CTO is supportive but CFO is the blocker — no budget signed"
                  className="w-full px-4 py-2.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.25)] text-[0.88rem] focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors"
                />
              </div>

              {/* Usage counter (free users) */}
              {plan === "free" && (
                <div className="py-3 px-4 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[0.78rem] text-[rgba(255,255,255,0.45)]">
                      {localRemaining > 0
                        ? `You have ${localRemaining} of ${limit} free ${localRemaining === 1 ? "query" : "queries"} remaining this month`
                        : `You've used all ${limit} free queries for this month`}
                    </span>
                    <span className="text-[0.78rem] font-semibold text-[rgba(255,255,255,0.6)]">
                      {limit - localRemaining}/{limit}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[rgba(255,255,255,0.08)]">
                    <div
                      className="h-1.5 rounded-full bg-[#c9a84c] transition-all duration-500"
                      style={{ width: `${((limit - localRemaining) / limit) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Submit or Upgrade */}
              {isAtLimit ? (
                <div className="flex flex-col gap-3 pt-1">
                  <div className="p-4 rounded-xl bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.2)] text-center">
                    <p className="text-[0.85rem] text-[rgba(255,255,255,0.7)] mb-3">
                      You&apos;ve used all {limit} free queries for this month.
                      Upgrade to Pro for unlimited access.
                    </p>
                    <a
                      href="#upgrade"
                      className="inline-flex items-center justify-center gap-2 w-full bg-[#c9a84c] text-[rgba(10,22,40,0.98)] font-semibold py-3 rounded-xl text-[0.95rem] hover:-translate-y-0.5 transition-transform shadow-[0_8px_20px_rgba(201,168,76,0.25)]"
                    >
                      Upgrade to Pro — $49/month
                    </a>
                    <p className="text-[0.75rem] text-[rgba(255,255,255,0.3)] mt-2.5">
                      Or wait until the 1st for your free queries to reset.
                    </p>
                  </div>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={isStreaming}
                  className="w-full py-3.5 rounded-xl bg-[#c9a84c] text-[rgba(10,22,40,0.98)] font-semibold text-[1rem] hover:-translate-y-0.5 transition-transform duration-150 shadow-[0_8px_20px_rgba(201,168,76,0.25)] disabled:opacity-70 disabled:translate-y-0"
                >
                  {isStreaming ? "Analysing your deal…" : "Get My Strategy →"}
                </button>
              )}
            </form>
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            RIGHT PANEL — AI Response (60%)
        ══════════════════════════════════════════════ */}
        <div className="flex-1 min-w-0">
          <div className="rounded-[1.15rem] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] overflow-hidden h-full flex flex-col" style={{ minHeight: "600px" }}>
            {/* Panel header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(255,255,255,0.06)]">
              <div>
                <h2
                  className="text-[0.95rem] font-semibold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Strategy Output
                </h2>
                <p className="text-[0.75rem] text-[rgba(255,255,255,0.35)]">
                  Powered by 30 years of enterprise sales expertise
                </p>
              </div>
              {hasResponse && !isStreaming && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="px-3 py-1.5 rounded-lg text-[0.78rem] font-medium border border-[rgba(255,255,255,0.12)] text-[rgba(255,255,255,0.6)] hover:text-white hover:border-[rgba(255,255,255,0.25)] transition-all"
                  >
                    {copyStatus === "copied" ? "✓ Copied!" : "Copy"}
                  </button>
                  <button
                    onClick={handleShare}
                    disabled={shareStatus === "loading"}
                    className="px-3 py-1.5 rounded-lg text-[0.78rem] font-medium border border-[rgba(201,168,76,0.25)] text-[#c9a84c] hover:bg-[rgba(201,168,76,0.08)] transition-all disabled:opacity-60"
                  >
                    {shareStatus === "loading" ? "..." : shareStatus === "copied" ? "✓ Link copied!" : "Share"}
                  </button>
                </div>
              )}
            </div>

            {/* Panel body */}
            <div
              ref={responseRef}
              className="flex-1 p-6 overflow-y-auto"
              style={{ minHeight: "500px" }}
            >
              {/* Default: no query yet — show starter chips */}
              {!isStreaming && !hasResponse && (
                <div className="flex flex-col items-center justify-center h-full gap-6 py-8">
                  <div className="text-center">
                    <div className="text-4xl mb-4">⚔️</div>
                    <h3
                      className="text-[1.1rem] font-semibold text-white mb-2"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      What deal can I help with?
                    </h3>
                    <p className="text-[0.85rem] text-[rgba(255,255,255,0.45)] max-w-xs">
                      Fill in the form or click a scenario below to see what good input looks like.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 w-full max-w-sm">
                    {STARTER_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        onClick={() => handleChipClick(chip)}
                        className="text-left px-4 py-3 rounded-xl border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] text-[0.85rem] text-[rgba(255,255,255,0.7)] hover:text-white hover:border-[rgba(201,168,76,0.4)] hover:bg-[rgba(201,168,76,0.08)] transition-all duration-150 leading-relaxed"
                      >
                        &quot;{chip}&quot;
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Loading: streaming in progress */}
              {isStreaming && !response && (
                <div className="flex flex-col items-center justify-center h-64 gap-4">
                  <div className="flex gap-2">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-2.5 h-2.5 rounded-full bg-[#c9a84c] animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                  <p className="text-[0.88rem] text-[rgba(255,255,255,0.45)]">
                    Reading your deal…
                  </p>
                </div>
              )}

              {/* Response content */}
              {(hasResponse || (isStreaming && response)) && (
                <div>
                  <AiResponseRenderer text={response} />
                  {isStreaming && (
                    <span className="inline-block w-2 h-4 bg-[#c9a84c] ml-1 animate-pulse rounded-sm" />
                  )}

                  {/* Action buttons — shown after streaming completes */}
                  {!isStreaming && (
                    <div className="mt-6 pt-4 border-t border-[rgba(255,255,255,0.06)] flex flex-wrap gap-3">
                      <button
                        onClick={handleCopy}
                        className="px-4 py-2 rounded-lg text-[0.82rem] font-medium border border-[rgba(255,255,255,0.12)] text-[rgba(255,255,255,0.6)] hover:text-white hover:border-[rgba(255,255,255,0.25)] transition-all"
                      >
                        {copyStatus === "copied" ? "✓ Copied!" : "Copy full response"}
                      </button>
                      <button className="px-4 py-2 rounded-lg text-[0.82rem] font-medium border border-[rgba(201,168,76,0.2)] text-[rgba(201,168,76,0.8)] bg-[rgba(201,168,76,0.04)] cursor-default">
                        ✓ Saved to history
                      </button>
                      <button
                        onClick={handleShare}
                        disabled={shareStatus === "loading" || !sessionId}
                        className="px-4 py-2 rounded-lg text-[0.82rem] font-medium border border-[rgba(201,168,76,0.25)] text-[#c9a84c] hover:bg-[rgba(201,168,76,0.08)] transition-all disabled:opacity-50"
                      >
                        {shareStatus === "copied" ? "✓ Link copied!" : "Share anonymised"}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── SESSION HISTORY ── */}
      {recentSessions.length > 0 && (
        <div className="mt-8">
          <h3
            className="text-[0.95rem] font-semibold text-[rgba(255,255,255,0.6)] mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Recent Sessions
          </h3>
          <div className="rounded-[1.15rem] border border-[rgba(255,255,255,0.06)] overflow-hidden">
            {recentSessions.map((session, i) => (
              <div
                key={session.id}
                className={`flex items-center gap-4 px-5 py-3.5 text-[0.85rem] ${
                  i > 0 ? "border-t border-[rgba(255,255,255,0.05)]" : ""
                } hover:bg-[rgba(255,255,255,0.02)] transition-colors`}
              >
                <span className="text-[rgba(255,255,255,0.3)] text-[0.75rem] whitespace-nowrap">
                  {session.createdAt
                    ? formatDistanceToNow(new Date(session.createdAt), { addSuffix: true })
                    : "—"}
                </span>
                <span className="text-[rgba(255,255,255,0.6)] flex-1 truncate">
                  {session.dealName ?? session.industry}
                </span>
                <span className="text-[rgba(255,255,255,0.35)] hidden sm:block">{session.dealSize}</span>
                <span className="text-[rgba(255,255,255,0.35)] hidden md:block truncate max-w-[140px]">
                  {session.dealStage}
                </span>
                <Link
                  href={`/api/sessions/${session.id}`}
                  className="text-[#c9a84c] hover:underline whitespace-nowrap"
                >
                  View →
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
