// FILE: src/app/layout.tsx
// PURPOSE: Root layout for the entire AntiGravity app — wraps every page with
//          auth provider, navbar, footer, and global styles.
// OWNER NOTE: The NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY must be set in .env.local
//             for authentication to work. Without it, sign-in/sign-up won't function.

import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

// ─── FONTS (match shabeer.online exactly) ─────────────────────────────────
// Fraunces is a variable font — axes can only be used without a fixed weight
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AntiGravity — Deal War Room",
    template: "%s | AntiGravity",
  },
  description:
    "AI-powered deal strategy from 30 years of enterprise sales expertise. Oracle President's Club · JAPAC 100% Club × 5.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "https://app.shabeer.online"),
  openGraph: {
    siteName: "AntiGravity by Shabeer Mohamed K",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
    >
      <html
        lang="en"
        className={`${fraunces.variable} ${plusJakartaSans.variable}`}
        suppressHydrationWarning
      >
        <body className="antialiased">
          <Navbar />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
