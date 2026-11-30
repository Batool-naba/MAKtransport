/** CSS/SVG poster shown before (or instead of) WebGL. Decorative; never a real photo. */
export function TruckPoster({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none relative size-full ${className}`}>
      <div className="absolute inset-0 blob-green opacity-60" />
      <svg viewBox="0 0 640 320" className="absolute inset-x-0 bottom-[12%] mx-auto w-[92%] max-w-[560px] text-white/80 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M24 232V96a10 10 0 0 1 10-10h316a10 10 0 0 1 10 10v136" />
        <path d="M360 128h120l52 52a12 12 0 0 1 4 9v43H360z" />
        <path d="M400 142h72l32 34h-104z" opacity=".7" />
        <path d="M24 232h584" />
        <circle cx="120" cy="244" r="28" fill="#101820" />
        <circle cx="120" cy="244" r="10" />
        <circle cx="200" cy="244" r="28" fill="#101820" />
        <circle cx="200" cy="244" r="10" />
        <circle cx="440" cy="244" r="28" fill="#101820" />
        <circle cx="440" cy="244" r="10" />
        <path d="M60 130h260M60 160h260M60 190h260" opacity=".25" />
      </svg>
      <div className="absolute inset-x-[8%] bottom-[10%] h-3 rounded-full bg-black/50 blur-xl" />
    </div>
  );
}
