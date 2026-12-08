import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductVisual from './GarmentArt';

export default function AddedToast() {
  const { toast, openCart, isOpen } = useCart();

  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-40 flex justify-center px-4" aria-live="polite">
      <AnimatePresence>
        {toast && !isOpen && (
          <motion.div
            key={toast.id}
            initial={{ y: -24, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -16, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-white p-2.5 pr-3 shadow-lift ring-1 ring-sand-dark"
          >
            <div className="h-12 w-12 shrink-0 rounded-xl p-1" style={{ backgroundColor: toast.product.art.bg }}>
              <ProductVisual product={toast.product} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-sage-dark">
                <Check className="h-3.5 w-3.5" /> Added to basket
              </p>
              <p className="truncate text-sm font-bold">
                {toast.product.name} · {toast.size}
              </p>
            </div>
            <button
              type="button"
              onClick={openCart}
              className="focus-ring h-10 shrink-0 rounded-full bg-charcoal px-4 text-xs font-bold text-cream hover:bg-charcoal/90"
            >
              View
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
