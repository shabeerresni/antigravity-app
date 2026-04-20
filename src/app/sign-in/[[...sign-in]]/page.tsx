// FILE: src/app/sign-in/[[...sign-in]]/page.tsx
// PURPOSE: Clerk sign-in page — centered on the dark background with AntiGravity branding.
// OWNER NOTE: The [[...sign-in]] folder name is required by Clerk for catch-all routing.

import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function SignInPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 py-16">
      <div className="flex flex-col items-center gap-6 w-full max-w-md">
        <div className="text-center">
          <h1
            className="text-[1.8rem] font-bold text-[#c9a84c] mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            AntiGravity
          </h1>
          <p className="text-[0.85rem] text-[rgba(255,255,255,0.45)]">
            Sign in to access the Deal War Room
          </p>
        </div>
        <SignIn
          forceRedirectUrl="/war-room"
          fallbackRedirectUrl="/war-room"
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "bg-[rgba(255,255,255,0.04)] border border-[rgba(201,168,76,0.15)] shadow-none rounded-[1.15rem]",
              headerTitle: "text-white font-display",
              headerSubtitle: "text-[rgba(255,255,255,0.5)]",
              formButtonPrimary: "bg-[#c9a84c] text-[#0a1628] hover:bg-[#e8c97a] rounded-full",
              footerActionLink: "text-[#c9a84c]",
              formFieldInput: "bg-[rgba(255,255,255,0.06)] border-[rgba(255,255,255,0.1)] text-white rounded-xl",
              formFieldLabel: "text-[rgba(255,255,255,0.6)]",
              dividerLine: "bg-[rgba(255,255,255,0.08)]",
              dividerText: "text-[rgba(255,255,255,0.35)]",
              socialButtonsBlockButton: "border-[rgba(255,255,255,0.1)] text-white hover:bg-[rgba(255,255,255,0.05)] rounded-xl",
              socialButtonsBlockButtonText: "text-white",
              identityPreviewText: "text-white",
              identityPreviewEditButtonIcon: "text-[#c9a84c]",
            },
          }}
        />
      </div>
    </div>
  );
}
