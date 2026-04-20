// FILE: src/components/layout/footer.tsx
// PURPOSE: Minimal footer matching the profile site's footer style.
// OWNER NOTE: The copyright year and links are hardcoded — update annually if desired.

import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="border-t border-[rgba(201,168,76,0.12)] mt-16">
      <div className="max-w-[1160px] mx-auto px-[4vw] py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left */}
          <p className="text-[0.82rem] text-[rgba(255,255,255,0.45)] text-center sm:text-left">
            © 2026 Shabeer Mohamed K ·{" "}
            <a
              href="https://www.shabeer.online"
              className="hover:text-[#c9a84c] transition-colors"
            >
              shabeer.online
            </a>
          </p>

          {/* Right */}
          <div className="flex items-center gap-5 text-[0.82rem] text-[rgba(255,255,255,0.45)]">
            <a
              href="https://www.linkedin.com/in/shabeermohamed/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#c9a84c] transition-colors"
            >
              LinkedIn
            </a>
            <Link href="#" className="hover:text-[#c9a84c] transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-[#c9a84c] transition-colors">
              Terms
            </Link>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-center text-[0.75rem] text-[rgba(201,168,76,0.4)] mt-4 tracking-wide">
          AntiGravity — the operating system for enterprise sales leaders
        </p>
      </div>
    </footer>
  );
};
