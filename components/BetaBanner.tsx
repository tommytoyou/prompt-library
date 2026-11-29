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
      className="fixed inset-x-0 bottom-0 z-50 max-h-[100dvh] overflow-y-auto sm:min-h-[46vh] flex flex-col bg-gradient-to-r from-[#0F1B3D] to-[#1E3A8A] sm:from-[#0F1B3D]/[0.96] sm:to-[#1E3A8A]/[0.92] text-white shadow-[0_-16px_40px_rgba(15,27,61,0.25)]"
    >
      {/* Top border: orange fading to blue */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-orange-500 via-orange-400/70 to-[#3B82F6]"
      />

      {/* Decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-24 h-[640px] w-[640px] rounded-full border-[3px] border-white/[0.06]" />
        <div className="absolute -right-10 top-10 h-[420px] w-[420px] rounded-full border border-white/[0.05]" />
        <span className="absolute right-4 -bottom-16 sm:-bottom-20 select-none text-[12rem] sm:text-[18rem] font-extrabold leading-none text-white/[0.07]">
          5
        </span>
      </div>

      <button
        type="button"
        onClick={close}
        aria-label="Close banner"
        className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white transition-colors"
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
          <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
        </svg>
      </button>

      <div className="relative flex-1 flex">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-[60px] pt-8 pb-8 sm:pt-7 sm:pb-9 flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left column */}
          <div className="flex-1 min-w-0 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-orange-500/25 ring-1 ring-orange-400/40">
                <span className="h-2 w-2 rounded-full bg-orange-400" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-orange-400">
                Beta access is open
              </span>
            </div>
            <h2 className="text-[2rem] sm:text-5xl font-extrabold leading-[1.05] tracking-[-0.03em]">
              <span className="block text-white">One prompt library.</span>
              <span className="block text-[#7EA6F7]">Five powerful AIs.</span>
            </h2>
            <p className="mt-5 sm:mt-7 max-w-[540px] text-base text-white/95 leading-relaxed">
              Connect Claude, Gemini, ChatGPT, Manus, and Grok, then bring production-ready prompts
              into the AI workflow you already use.
            </p>

            <div className="mt-6 lg:mt-auto lg:pt-10 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="w-full sm:w-auto text-[13px] font-bold uppercase tracking-[0.04em] text-[#7EA6F7]">
                Connect
              </span>
              {PILLS.map((p) => (
                <Link
                  key={p.key}
                  href={`/connect#${p.key}`}
                  data-testid={`pill-${p.key}`}
                  className="rounded-full border border-white/25 bg-[#1F2A44]/80 px-3 py-1 text-[13px] font-semibold text-white hover:bg-white/15 hover:border-white/50 transition-colors"
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="w-full lg:w-[290px] lg:mr-[60px] lg:pt-[60px] flex flex-col items-stretch lg:items-start">
            <button
              type="button"
              onClick={startNow}
              className="w-full rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 px-8 py-4 text-xl font-extrabold tracking-wide text-[#0F1B3D] shadow-lg shadow-orange-500/25 hover:from-amber-300 hover:to-orange-400 hover:shadow-orange-500/40 transition-all"
            >
              START NOW
            </button>
            <p className="mt-4 text-sm font-bold text-center lg:text-left">
              <span className="text-white">Free during beta.</span>{" "}
              <span className="text-amber-400">Paywall coming soon.</span>
            </p>
            <p className="mt-3 text-base font-bold text-[#7EA6F7] text-center lg:text-left">
              aipromptlibrary.us
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
