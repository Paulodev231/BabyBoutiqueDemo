import { AnimatePresence, motion } from 'framer-motion';
import { Lock, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FREE_DELIVERY_THRESHOLD, formatXAF } from '../data/products';
import { useOverlay } from '../hooks/useOverlay';
import ProductVisual from './GarmentArt';

const spring = { type: 'spring', stiffness: 380, damping: 36 };

export default function CartDrawer() {
  const { items, count, subtotal, isOpen, closeCart, setQty, removeItem } = useCart();
  useOverlay(isOpen, closeCart);

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(1, subtotal / FREE_DELIVERY_THRESHOLD);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <motion.div
            className="absolute inset-0 bg-charcoal/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream shadow-lift sm:rounded-l-3xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={spring}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-sand-dark/70 px-5 py-4">
              <div>
                <h2 className="font-display text-2xl font-semibold">Your Basket</h2>
                <p className="text-sm text-charcoal-soft">
                  {count} item{count === 1 ? '' : 's'}
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={closeCart}
                className="focus-ring grid h-11 w-11 place-items-center rounded-full bg-sand hover:bg-sand-dark"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Free delivery progress */}
            <div className="px-5 pt-4">
              <div className="rounded-2xl bg-sand p-4">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Truck className="h-4 w-4 shrink-0 text-sage-dark" />
                  {remaining > 0 ? (
                    <span>
                      You&apos;re <span className="text-terracotta">{formatXAF(remaining)}</span> away from free delivery
                    </span>
                  ) : (
                    <span className="text-sage-dark">Yay! Your order ships with free delivery 🎉</span>
                  )}
                </div>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-sage to-sage-dark"
                    initial={false}
                    animate={{ width: `${progress * 100}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  />
                </div>
                <p className="mt-2 text-xs text-charcoal-muted">Free delivery on orders above {formatXAF(FREE_DELIVERY_THRESHOLD)}</p>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-sand">
                    <ShoppingBag className="h-9 w-9 text-sage-dark" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold">Your basket is empty</h3>
                  <p className="mt-1 max-w-xs text-sm text-charcoal-soft">
                    Pick a cosy look for your little one — every piece is made from gentle, breathable fabrics.
                  </p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="focus-ring mt-5 h-11 rounded-full bg-terracotta px-6 text-sm font-bold text-white hover:bg-terracotta-dark"
                  >
                    Continue browsing
                  </button>
                </div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {items.map((line) => (
                      <motion.li
                        key={line.key}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 60, transition: { duration: 0.2 } }}
                        transition={spring}
                        className="flex gap-3 rounded-2xl bg-white p-3 shadow-soft"
                      >
                        <div
                          className="h-20 w-20 shrink-0 rounded-xl p-1.5"
                          style={{ backgroundColor: line.product.art.bg }}
                        >
                          <ProductVisual product={line.product} />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate font-bold leading-tight">{line.product.name}</p>
                              <p className="mt-0.5 text-xs text-charcoal-muted">
                                Size <span className="font-bold text-charcoal-soft">{line.size}</span> · {line.product.formattedPrice}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(line.key)}
                              className="focus-ring -mr-1 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-charcoal-muted hover:bg-terracotta-light hover:text-terracotta-dark"
                              aria-label={`Remove ${line.product.name} (${line.size})`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-full bg-sand p-1">
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.85 }}
                                onClick={() => setQty(line.key, line.qty - 1)}
                                className="focus-ring grid h-8 w-8 place-items-center rounded-full bg-white"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </motion.button>
                              <span className="w-8 text-center text-sm font-extrabold tabular-nums" aria-live="polite">
                                {line.qty}
                              </span>
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.85 }}
                                onClick={() => setQty(line.key, line.qty + 1)}
                                className="focus-ring grid h-8 w-8 place-items-center rounded-full bg-white"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </motion.button>
                            </div>
                            <p className="text-sm font-extrabold tabular-nums">{formatXAF(line.qty * line.product.price)}</p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            <div className="pb-safe border-t border-sand-dark/70 bg-white/60 px-5 pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-charcoal-soft">Subtotal</span>
                <span className="font-display text-2xl font-semibold tabular-nums">{formatXAF(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-charcoal-muted">
                Delivery: {subtotal >= FREE_DELIVERY_THRESHOLD ? 'Free' : 'calculated at checkout'}
              </p>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="mt-4 flex h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-charcoal/80 text-sm font-bold text-cream"
              >
                <Lock className="h-4 w-4" /> Checkout Coming Soon
              </button>
              <p className="mt-2 text-center text-[11px] text-charcoal-muted">This is a demo storefront — no payment is taken.</p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
