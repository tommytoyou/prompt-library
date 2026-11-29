import Image from "next/image";

const logoClass = "w-auto object-contain opacity-80 transition-opacity hover:opacity-100";
// Grok and Manus have no official marks in simple-icons, so they render as text wordmarks
// sized to sit at the same visual height as the Gemini wordmark.
const wordmarkClass =
  "text-lg sm:text-[22px] leading-none font-semibold tracking-tight text-stone-800 opacity-80 transition-opacity hover:opacity-100 select-none";

export default function DesignedFor() {
  return (
    <div className="mt-8 flex flex-col items-center gap-3">
      <p className="text-sm font-medium text-stone-500">
        Designed for professionals using Claude, Gemini, ChatGPT, Manus, and Grok
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-8 gap-y-4">
        <Image src="/logos/claude.png" alt="Claude" width={40} height={40} className={`h-7 sm:h-9 ${logoClass}`} />
        <Image src="/logos/gemini.png" alt="Gemini" width={120} height={27} className={`h-5 sm:h-6 ${logoClass}`} />
        <Image src="/logos/openai.png" alt="ChatGPT" width={36} height={36} className={`h-6 sm:h-8 ${logoClass}`} />
        <span className={wordmarkClass}>Manus</span>
        <span className={wordmarkClass}>Grok</span>
      </div>
    </div>
  );
}
