// FILE: src/app/api/share/[slug]/route.ts
// PURPOSE: Returns an anonymised version of a shared session — no auth required.
//          Removes identifying deal details so strategies can be shared publicly.
// OWNER NOTE: Anyone with the link can view the strategy. Deal name, champion,
//             and competitor are removed to protect sensitive information.

import { NextResponse } from "next/server";
import { getSessionBySlug } from "@/lib/db/queries/sessions";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const { slug } = await params;

  try {
    const session = await getSessionBySlug(slug);
    if (!session || !session.isPublic) {
      return NextResponse.json({ error: "Strategy not found" }, { status: 404 });
    }

    // Return anonymised version — remove identifying details
    const anonymised = {
      id: session.id,
      industry: session.industry,
      platform: session.platform,
      dealSize: session.dealSize,
      dealStage: session.dealStage,
      aiResponse: session.aiResponse,
      createdAt: session.createdAt,
      // Deliberately omitted: dealName, champion, competitor, userId
    };

    return NextResponse.json({ session: anonymised });
  } catch {
    return NextResponse.json({ error: "Failed to fetch strategy" }, { status: 500 });
  }
}
