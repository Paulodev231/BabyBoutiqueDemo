import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartButton({ variant = 'solid' }) {
  const { count, openCart } = useCart();
  const styles =
    variant === 'solid'
      ? 'bg-charcoal text-cream hover:bg-charcoal/90'
      : 'bg-white text-charcoal ring-1 ring-sand-dark hover:ring-sage';

  return (
    <motion.button
      type="button"
      onClick={openCart}
      whileTap={{ scale: 0.92 }}
      className={`focus-ring relative flex h-11 min-w-[44px] items-center gap-2 rounded-full px-3.5 text-sm font-bold transition-colors sm:px-4 ${styles}`}
      aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
    >
      <ShoppingBag className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">Cart</span>
      <AnimatePresence initial={false}>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.3, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 520, damping: 18 }}
            className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-terracotta px-1 text-[11px] font-extrabold leading-none text-white ring-2 ring-cream"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
