// FILE: src/app/share/[slug]/page.tsx
// PURPOSE: Public share page — shows an anonymised War Room strategy with a CTA
//          to try the War Room yourself. No auth required to view.
// OWNER NOTE: Shared strategies have deal name, champion, and competitor removed
//             to protect sensitive information.

import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getSessionBySlug } from "@/lib/db/queries/sessions";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  let session;
  try {
    session = await getSessionBySlug(slug);
  } catch {
    return { title: "Shared Strategy" };
  }

  if (!session) return { title: "Strategy Not Found" };

  return {
    title: `${session.industry} · ${session.dealStage} Strategy`,
    description: `An AntiGravity deal strategy for a ${session.dealSize} ${session.industry} deal at ${session.dealStage} stage.`,
  };
}

export default async function SharePage({ params }: PageProps) {
  const { slug } = await params;

  let session;
  try {
    session = await getSessionBySlug(slug);
  } catch {
    // DB not configured
    session = null;
  }

  if (!session || !session.isPublic) {
    notFound();
  }

  const lines = (session.aiResponse ?? "").split("\n");

  return (
    <div className="max-w-[800px] mx-auto px-[4vw] py-12">
      {/* Header */}
      <div className="mb-8">
        <p className="eyebrow mb-2">Shared Strategy · AntiGravity Deal War Room</p>
        <h1
          className="text-[clamp(1.6rem,4vw,2.2rem)] font-bold text-white mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {session.industry} · {session.dealStage}
        </h1>
        <div className="flex flex-wrap gap-3">
          <span className="text-[0.75rem] text-[rgba(255,255,255,0.45)] border border-[rgba(255,255,255,0.1)] px-3 py-1 rounded-full">
            {session.dealSize}
          </span>
          <span className="text-[0.75rem] text-[rgba(255,255,255,0.45)] border border-[rgba(255,255,255,0.1)] px-3 py-1 rounded-full">
            {session.platform}
          </span>
          <span className="text-[0.75rem] text-[rgba(255,255,255,0.3)] px-2">
            Deal details anonymised to protect the seller
          </span>
        </div>
      </div>

      {/* Strategy content */}
      <div className="rounded-[1.15rem] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] p-7 mb-8">
        <div className="ai-response">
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
            if (line.trim() === "") {
              return <div key={i} className="h-2" />;
            }
            const withBold = line.replace(
              /\*\*(.+?)\*\*/g,
              '<strong class="text-[#c9a84c]">$1</strong>'
            );
            return (
              <p
                key={i}
                className="text-[rgba(255,255,255,0.85)] leading-relaxed mb-1"
                dangerouslySetInnerHTML={{ __html: withBold }}
              />
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-[1.15rem] border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] p-7 text-center">
        <h2
          className="text-[1.2rem] font-semibold text-white mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Want a strategy for your deal?
        </h2>
        <p className="text-[0.88rem] text-[rgba(255,255,255,0.55)] mb-5">
          Try Deal War Room free — 3 queries per month, no credit card.
        </p>
        <Link
          href="/war-room"
          className="inline-flex items-center gap-2 bg-[#c9a84c] text-[rgba(10,22,40,0.98)] font-semibold px-7 py-3 rounded-full hover:-translate-y-0.5 transition-transform shadow-[0_10px_25px_rgba(201,168,76,0.25)] text-[0.95rem]"
        >
          Try Deal War Room — Free →
        </Link>
      </div>
    </div>
  );
}
