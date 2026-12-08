import { motion } from 'framer-motion';
import { ALL_SIZES } from '../data/products';

/**
 * Age-size selector. Shows all four sizes; sizes the product isn't made in are
 * shown disabled so shoppers can see the full range at a glance.
 */
export default function SizePills({
  available,
  value,
  onChange,
  size = 'md',
  showAll = true,
  layoutGroup,
  className = '',
}) {
  const sizes = showAll ? ALL_SIZES : available;
  const pad = size === 'sm' ? 'h-8 px-2.5 text-[11px]' : 'h-11 px-4 text-sm';

  return (
    <div role="radiogroup" aria-label="Choose age size" className={`flex flex-wrap gap-1.5 ${className}`}>
      {sizes.map((s) => {
        const enabled = available.includes(s);
        const active = value === s;
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={!enabled}
            onClick={(e) => {
              e.stopPropagation();
              onChange(s);
            }}
            className={`focus-ring relative rounded-full font-bold transition-colors ${pad} ${
              active
                ? 'text-white'
                : enabled
                  ? 'bg-white text-charcoal ring-1 ring-sand-dark hover:ring-sage'
                  : 'cursor-not-allowed bg-transparent text-charcoal-muted/60 line-through ring-1 ring-sand-dark/60'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutGroup ? `size-${layoutGroup}` : undefined}
                className="absolute inset-0 rounded-full bg-sage"
                transition={{ type: 'spring', stiffness: 500, damping: 34 }}
              />
            )}
            <span className="relative">{s}</span>
          </button>
        );
      })}
    </div>
  );
}
