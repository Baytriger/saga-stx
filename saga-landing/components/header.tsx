"use client";

import { useTheme } from "./theme-provider";

export function Header() {
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-hair bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-orange font-mono text-xs font-bold text-[#080B0D]">
            S
          </span>
          <span className="font-mono text-sm tracking-widest text-ink">
            SAGA
          </span>
        </a>

        <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-widest text-ink-muted md:flex">
          <a href="#ask-saga" className="transition-colors hover:text-ink focus-ring">
            Ask SAGA
          </a>
          <a href="/profiles" className="transition-colors hover:text-ink focus-ring">
            Profiles
          </a>
          <a href="#opportunities" className="transition-colors hover:text-ink focus-ring">
            Opportunities
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-ink focus-ring">
            How it works
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle dark and light mode"
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-md border border-hair text-ink transition-colors hover:border-orange"
          >
            {theme === "dark" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            )}
          </button>
          <a
            href="#early-access"
            className="focus-ring rounded-md bg-orange px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#080B0D] transition-transform hover:scale-[1.03]"
          >
            Get access
          </a>
        </div>
      </div>
    </header>
  );
}
