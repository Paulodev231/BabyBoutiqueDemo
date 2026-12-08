import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Check, Droplets, Leaf, Minus, Palette, Plus, Ruler, ShoppingBag, X } from 'lucide-react';
import { ALL_SIZES, BADGE_STYLES, SIZE_GUIDE, formatXAF } from '../data/products';
import { useCart } from '../context/CartContext';
import { useOverlay } from '../hooks/useOverlay';
import ProductVisual from './GarmentArt';

export default function QuickViewModal({ product, initialSize, onClose }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(
    initialSize && product.ageSizes.includes(initialSize) ? initialSize : product.ageSizes[0],
  );
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  useOverlay(true, onClose);

  const handleAdd = () => {
    if (added) return;
    addItem(product, size, qty);
    setAdded(true);
    setTimeout(onClose, 900);
  };

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="qv-title">
      <motion.div
        className="absolute inset-0 bg-charcoal/45 backdrop-blur-[3px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 340, damping: 32 }}
        className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-cream shadow-lift sm:rounded-3xl md:grid-cols-2 md:overflow-hidden"
      >
        <button
          type="button"
          onClick={onClose}
          className="focus-ring absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/90 shadow-soft backdrop-blur hover:bg-white"
          aria-label="Close quick view"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Visual */}
        <div className="relative flex items-center justify-center p-8 sm:p-10" style={{ backgroundColor: product.art.bg }}>
          <div className="absolute left-1/2 top-1/2 aspect-square w-[78%] max-w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/45" />
          <motion.div
            className="relative aspect-square w-full max-w-[320px]"
            initial={{ rotate: -6, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 16 }}
          >
            <ProductVisual product={product} className="drop-shadow-xl" />
          </motion.div>
          <span className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide ${BADGE_STYLES[product.badge]}`}>
            {product.badge}
          </span>
        </div>

        {/* Details */}
        <div className="flex flex-col p-5 sm:p-7 md:max-h-[92vh] md:overflow-y-auto">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sage-dark">{product.category}</p>
          <h2 id="qv-title" className="mt-1.5 pr-10 font-display text-3xl font-semibold leading-tight">
            {product.name}
          </h2>
          <p className="mt-1 font-display text-2xl font-semibold text-terracotta">{product.formattedPrice}</p>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">{product.description}</p>

          <dl className="mt-5 grid grid-cols-1 gap-2.5 rounded-2xl bg-sand p-4 text-sm sm:grid-cols-2">
            {[
              [Leaf, 'Fabric', product.fabric],
              [Ruler, 'Fit', product.fitNote],
              [Palette, 'Colour', product.colorName],
              [Droplets, 'Care', product.care],
            ].map(([Icon, label, value]) => (
              <div key={label} className="flex gap-2.5">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-sage-dark" />
                <div>
                  <dt className="text-[10px] font-extrabold uppercase tracking-wider text-charcoal-muted">{label}</dt>
                  <dd className="font-semibold leading-snug">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          {/* Size guide */}
          <div className="mt-5">
            <p className="text-sm font-extrabold">Size guide</p>
            <div className="mt-2 overflow-hidden rounded-2xl ring-1 ring-sand-dark" role="radiogroup" aria-label="Choose age size">
              <div className="grid grid-cols-[1fr_1.2fr_1fr] bg-sand px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-charcoal-muted">
                <span>Size</span>
                <span>Height</span>
                <span>Weight</span>
              </div>
              {ALL_SIZES.map((s) => {
                const available = product.ageSizes.includes(s);
                const active = s === size;
                return (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    disabled={!available}
                    onClick={() => setSize(s)}
                    className={`relative grid w-full grid-cols-[1fr_1.2fr_1fr] items-center border-t border-sand-dark/70 px-3 py-2.5 text-left text-sm transition-colors focus-visible:bg-sage-light focus-visible:outline-none ${
                      active ? 'bg-sage-light font-bold' : available ? 'bg-white hover:bg-cream' : 'cursor-not-allowed bg-white text-charcoal-muted/60'
                    }`}
                  >
                    {active && <motion.span layoutId="qv-size" className="absolute inset-y-0 left-0 w-1 bg-sage" />}
                    <span className="flex items-center gap-1.5">
                      {s}
                      {!available && <span className="text-[10px] font-bold uppercase">· n/a</span>}
                    </span>
                    <span>{SIZE_GUIDE[s].height}</span>
                    <span>{SIZE_GUIDE[s].weight}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex items-center gap-3 pb-2 md:mt-auto md:pt-6">
            <div className="flex items-center rounded-full bg-sand p-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="focus-ring grid h-10 w-10 place-items-center rounded-full bg-white"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-extrabold tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="focus-ring grid h-10 w-10 place-items-center rounded-full bg-white"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <motion.button
              type="button"
              onClick={handleAdd}
              whileTap={{ scale: 0.96 }}
              className={`focus-ring flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-sm font-extrabold text-white shadow-soft transition-colors ${
                added ? 'bg-sage' : 'bg-terracotta hover:bg-terracotta-dark'
              }`}
            >
              {added ? (
                <>
                  <Check className="h-5 w-5" strokeWidth={3} /> Added!
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" /> Add · {formatXAF(product.price * qty)}
                </>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}
