"use client";
// FILE: src/components/layout/navbar.tsx
// PURPOSE: The critical continuity piece between shabeer.online and app.shabeer.online.
//          Matches the profile site's navbar exactly so visitors feel on one unified site.
// OWNER NOTE: Profile site links open in the same tab so the visitor can navigate
//             between the app and the profile site without feeling they've left.

import { UserButton, SignInButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const PROFILE_URL = process.env.NEXT_PUBLIC_PROFILE_SITE_URL ?? "https://www.shabeer.online";

// Links back to the profile site sections — open in same tab for seamless navigation
const profileLinks = [
  { label: "About", href: `${PROFILE_URL}/#about` },
  { label: "Experience", href: `${PROFILE_URL}/#experience` },
  { label: "Advisory", href: `${PROFILE_URL}/#projects` },
];

// AntiGravity module links
const appLinks = [
  { label: "War Room", href: "/war-room", badge: null },
  { label: "Vault", href: "/vault", badge: "Soon" },
  { label: "Live", href: "/live", badge: "Soon" },
];

export const Navbar = () => {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu whenever the route changes
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? "bg-[rgba(10,22,40,0.92)] backdrop-blur-md border-b border-[rgba(201,168,76,0.12)] shadow-[0_14px_35px_rgba(0,0,0,0.28)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-[4vw] h-16 flex items-center justify-between gap-4">
        {/* ── WORDMARK ── */}
        <Link
          href="/"
          className="font-display font-bold text-[1.2rem] text-[#c9a84c] tracking-[0.02em] whitespace-nowrap shrink-0"
          style={{ fontFamily: "var(--font-display)" }}
        >
          AntiGravity
        </Link>

        {/* ── DESKTOP NAV ── */}
        <nav className="hidden lg:flex items-center gap-5 text-[0.95rem]">
          {/* Profile site links — feel like "home" */}
          <div className="flex items-center gap-4 pr-4 border-r border-[rgba(201,168,76,0.15)]">
            {profileLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[rgba(255,255,255,0.75)] hover:text-white transition-colors duration-150 relative group"
              >
                {link.label}
                <span className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-[#c9a84c] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            ))}
          </div>

          {/* App module links */}
          <div className="flex items-center gap-4">
            {appLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative group flex items-center gap-1.5 transition-colors duration-150 ${
                    isActive ? "text-[#c9a84c]" : "text-[rgba(255,255,255,0.75)] hover:text-white"
                  }`}
                >
                  {link.label}
                  {link.badge && (
                    <span className="text-[0.6rem] font-semibold uppercase tracking-wide bg-[rgba(201,168,76,0.15)] text-[#c9a84c] px-1.5 py-0.5 rounded-full border border-[rgba(201,168,76,0.25)]">
                      {link.badge}
                    </span>
                  )}
                  {!link.badge && (
                    <span
                      className={`absolute bottom-[-4px] left-0 right-0 h-[2px] bg-[#c9a84c] transition-transform duration-200 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* ── RIGHT: AUTH ── */}
        <div className="flex items-center gap-3 shrink-0">
          {!isSignedIn ? (
            <>
              <SignInButton mode="modal">
                <button className="text-[0.9rem] text-[rgba(255,255,255,0.75)] hover:text-white transition-colors">
                  Sign in
                </button>
              </SignInButton>
              <Link
                href="/sign-up"
                className="hidden sm:inline-flex items-center gap-1 text-[0.88rem] font-semibold bg-[#c9a84c] text-[rgba(10,22,40,0.98)] px-4 py-2 rounded-full hover:-translate-y-0.5 transition-transform duration-150 shadow-[0_8px_20px_rgba(201,168,76,0.25)]"
              >
                Launch War Room →
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/war-room"
                className={`hidden sm:inline-flex items-center text-[0.88rem] font-semibold transition-all duration-150 px-4 py-2 rounded-full ${
                  pathname === "/war-room"
                    ? "bg-[rgba(201,168,76,0.15)] text-[#c9a84c] border border-[rgba(201,168,76,0.3)]"
                    : "bg-[#c9a84c] text-[rgba(10,22,40,0.98)] hover:-translate-y-0.5 shadow-[0_8px_20px_rgba(201,168,76,0.25)]"
                }`}
              >
                War Room
              </Link>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-9 h-9",
                  },
                }}
              />
            </>
          )}

          {/* ── HAMBURGER (mobile) ── */}
          <button
            className="lg:hidden flex flex-col gap-[5px] p-2 -mr-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-[2px] bg-[rgba(255,255,255,0.8)] transition-transform duration-200 ${
                mobileOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block w-5 h-[2px] bg-[rgba(255,255,255,0.8)] transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-[2px] bg-[rgba(255,255,255,0.8)] transition-transform duration-200 ${
                mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      {mobileOpen && (
        <div className="lg:hidden bg-[rgba(10,22,40,0.97)] border-t border-[rgba(201,168,76,0.12)] backdrop-blur-md">
          <div className="max-w-[1160px] mx-auto px-6 py-4 flex flex-col gap-3">
            <p className="text-[0.65rem] uppercase tracking-widest text-[rgba(201,168,76,0.6)] mb-1">
              Profile Site
            </p>
            {profileLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[rgba(255,255,255,0.8)] hover:text-white py-1 text-[0.95rem]"
              >
                {link.label}
              </a>
            ))}
            <div className="h-px bg-[rgba(201,168,76,0.12)] my-1" />
            <p className="text-[0.65rem] uppercase tracking-widest text-[rgba(201,168,76,0.6)] mb-1">
              AntiGravity
            </p>
            {appLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 py-1 text-[0.95rem] ${
                  pathname === link.href ? "text-[#c9a84c]" : "text-[rgba(255,255,255,0.8)] hover:text-white"
                }`}
              >
                {link.label}
                {link.badge && (
                  <span className="text-[0.6rem] font-semibold uppercase tracking-wide bg-[rgba(201,168,76,0.15)] text-[#c9a84c] px-1.5 py-0.5 rounded-full">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
            <Link
              href="/war-room"
              className="mt-3 flex items-center justify-center gap-1 font-semibold bg-[#c9a84c] text-[rgba(10,22,40,0.98)] px-5 py-3 rounded-full text-[0.95rem]"
            >
              Launch War Room →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
