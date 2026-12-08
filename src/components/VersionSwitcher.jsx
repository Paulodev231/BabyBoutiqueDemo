import { motion } from 'framer-motion';
import { LayoutGrid, Sparkles } from 'lucide-react';

const VERSIONS = [
  { id: 'classic', tag: 'V1', label: 'Classic Store', short: 'Classic', Icon: LayoutGrid },
  { id: 'interactive', tag: 'V2', label: 'Interactive Boutique', short: 'Interactive', Icon: Sparkles },
];

export default function VersionSwitcher({ version, onChange }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-safe">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.4 }}
        role="tablist"
        aria-label="Switch store version"
        className="pointer-events-auto flex items-center gap-1 rounded-full bg-charcoal/90 p-1.5 shadow-pill ring-1 ring-white/10 backdrop-blur-md"
      >
        <span className="hidden pl-3 pr-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-cream/50 md:inline">
          Demo
        </span>
        {VERSIONS.map(({ id, tag, label, short, Icon }) => {
          const active = version === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(id)}
              className={`relative flex h-11 items-center gap-2 rounded-full px-3.5 text-sm font-bold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sage sm:px-4 ${
                active ? 'text-charcoal' : 'text-cream/75 hover:text-cream'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="version-pill"
                  className="absolute inset-0 rounded-full bg-cream"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative flex items-center gap-2">
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold leading-none ${
                    active ? 'bg-terracotta text-white' : 'bg-white/10 text-cream/80'
                  }`}
                >
                  {tag}
                </span>
                <Icon className="hidden h-4 w-4 sm:block" aria-hidden="true" />
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{label}</span>
              </span>
            </button>
          );
        })}
      </motion.div>
    </div>
  );
}
