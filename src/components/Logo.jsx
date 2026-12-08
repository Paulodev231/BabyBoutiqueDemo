export default function Logo({ compact = false, className = '' }) {
  return (
    <a href="#top" className={`focus-ring group flex items-center gap-2.5 rounded-xl ${className}`} aria-label="Lili & Lou Baby Boutique — home">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-sage shadow-soft transition-transform duration-300 group-hover:rotate-[-6deg]">
        <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
          <path
            d="M22 18 Q32 26 42 18 L50 22 L56 32 L50 37 L44 33 L44 48 Q44 52 40 52 L24 52 Q20 52 20 48 L20 33 L14 37 L8 32 L14 22 Z"
            fill="#FAF7F2"
          />
          <circle cx="32" cy="40" r="3.2" fill="#C86D51" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-display text-lg font-semibold tracking-tight text-charcoal sm:text-xl">
          Lili <span className="text-terracotta">&amp;</span> Lou
        </span>
        {!compact && (
          <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-charcoal-muted">
            Baby Boutique
          </span>
        )}
      </span>
    </a>
  );
}
