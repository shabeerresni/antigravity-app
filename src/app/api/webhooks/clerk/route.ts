// FILE: src/app/api/webhooks/clerk/route.ts
// PURPOSE: Receives Clerk webhook events to sync user data into the database.
//          When a user signs up or updates their profile, this keeps the DB in sync.
// OWNER NOTE: ACTION REQUIRED: Set up the webhook in Clerk dashboard:
//   1. Go to https://clerk.com → Configure → Webhooks
//   2. Create endpoint: https://app.shabeer.online/api/webhooks/clerk
//   3. Subscribe to: user.created, user.updated
//   4. Copy the Signing Secret to CLERK_WEBHOOK_SECRET in .env.local

import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { Webhook } from "svix";
import { upsertUser } from "@/lib/db/queries/users";

// Clerk webhook event types we care about
interface ClerkUserEvent {
  type: "user.created" | "user.updated" | "user.deleted";
  data: {
    id: string;
    email_addresses: Array<{
      email_address: string;
      id: string;
    }>;
    first_name: string | null;
    last_name: string | null;
    primary_email_address_id: string;
  };
}

export async function POST(request: Request) {
  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;

  if (!webhookSecret || webhookSecret === "whsec_REPLACE_ME") {
    console.warn(
      "CLERK_WEBHOOK_SECRET is not configured. " +
      "Webhook verification skipped. " +
      "Set CLERK_WEBHOOK_SECRET in .env.local for production use."
    );
    // In development without webhook secret, skip verification
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        { error: "Webhook secret not configured" },
        { status: 500 }
      );
    }
  }

  // Get the request body
  const payload = await request.text();
  const headerPayload = await headers();

  // Verify webhook signature (production only)
  let event: ClerkUserEvent;
  if (webhookSecret && webhookSecret !== "whsec_REPLACE_ME") {
    const svixId = headerPayload.get("svix-id");
    const svixTimestamp = headerPayload.get("svix-timestamp");
    const svixSignature = headerPayload.get("svix-signature");

    if (!svixId || !svixTimestamp || !svixSignature) {
      return NextResponse.json(
        { error: "Missing svix headers" },
        { status: 400 }
      );
    }

    try {
      const wh = new Webhook(webhookSecret);
      event = wh.verify(payload, {
        "svix-id": svixId,
        "svix-timestamp": svixTimestamp,
        "svix-signature": svixSignature,
      }) as ClerkUserEvent;
    } catch {
      return NextResponse.json(
        { error: "Invalid webhook signature" },
        { status: 400 }
      );
    }
  } else {
    // Dev mode — parse without verification
    try {
      event = JSON.parse(payload) as ClerkUserEvent;
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }
  }

  // Handle user.created and user.updated events
  if (event.type === "user.created" || event.type === "user.updated") {
    const { id, email_addresses, first_name, last_name, primary_email_address_id } =
      event.data;

    // Find the primary email
    const primaryEmail = email_addresses.find(
      (e) => e.id === primary_email_address_id
    );

    if (!primaryEmail) {
      return NextResponse.json({ error: "No primary email found" }, { status: 400 });
    }

    const fullName = [first_name, last_name].filter(Boolean).join(" ") || null;

    try {
      await upsertUser({
        id,
        email: primaryEmail.email_address,
        fullName,
        plan: "free",
        monthlyQueryCount: 0,
      });
    } catch (err) {
      console.error("Failed to upsert user:", err);
      return NextResponse.json(
        { error: "Failed to sync user to database" },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ success: true });
}
