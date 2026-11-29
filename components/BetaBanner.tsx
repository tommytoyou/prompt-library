"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "betaBannerDismissed";

const PILLS = [
  { label: "Claude", key: "claude" },
  { label: "Gemini", key: "gemini" },
  { label: "ChatGPT", key: "chatgpt" },
  { label: "Manus", key: "manus" },
  { label: "Grok", key: "grok" },
];

export default function BetaBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {}
    if (!dismissed) setOpen(true);
  }, []);

  const close = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setOpen(false);
  };

  const startNow = () => {
    close();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Beta access is open"
      data-testid="beta-banner"
      className="fixed inset-x-0 bottom-0 z-50 max-h-[100dvh] overflow-y-auto sm:min-h-[50vh] flex flex-col border-t-[3px] border-orange-500 bg-gradient-to-br from-[#0F1B3D] to-[#1E3A8A] text-white shadow-[0_-12px_40px_rgba(15,27,61,0.35)]"
    >
      {/* Decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 top-1/2 -translate-y-1/2 h-[560px] w-[560px] rounded-full border border-white/[0.07]" />
        <div className="absolute -right-4 top-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full border border-white/[0.07]" />
        <div className="absolute right-20 top-1/2 -translate-y-1/2 h-[240px] w-[240px] rounded-full border border-white/[0.06]" />
        <span className="absolute right-[8%] top-1/2 -translate-y-1/2 select-none text-[22rem] font-extrabold leading-none text-white/[0.04]">
          5
        </span>
      </div>

      <button
        type="button"
        onClick={close}
        aria-label="Close banner"
        className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white transition-colors"
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
          <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
        </svg>
      </button>

      <div className="relative flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
          {/* Left column */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                Beta access is open
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
              <span className="block text-white">One prompt library.</span>
              <span className="block text-[#7EA6F7]">Five powerful AIs.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-white leading-relaxed">
              Connect Claude, Gemini, ChatGPT, Manus, and Grok, then bring production-ready prompts
              into the AI workflow you already use.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7EA6F7]">
                Connect
              </span>
              <div className="flex flex-wrap gap-2">
                {PILLS.map((p) => (
                  <Link
                    key={p.key}
                    href={`/connect#${p.key}`}
                    data-testid={`pill-${p.key}`}
                    className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/50 transition-colors"
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="w-full lg:w-auto lg:min-w-[300px] flex flex-col items-stretch lg:items-center text-center">
            <button
              type="button"
              onClick={startNow}
              className="w-full lg:w-auto rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-12 py-5 text-xl sm:text-2xl font-extrabold tracking-wide text-white shadow-lg shadow-orange-500/30 hover:from-orange-600 hover:to-amber-600 hover:shadow-orange-500/50 transition-all"
            >
              START NOW
            </button>
            <p className="mt-4 text-sm sm:text-base font-semibold">
              <span className="text-white">Free during beta.</span>{" "}
              <span className="text-orange-500">Paywall coming soon.</span>
            </p>
            <p className="mt-1 text-sm text-[#7EA6F7]">aipromptlibrary.us</p>
          </div>
        </div>
      </div>
    </div>
  );
}
