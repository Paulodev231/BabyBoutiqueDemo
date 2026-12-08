import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Hand, Heart, Leaf, Ruler, ShoppingBag, Sparkles, Droplets } from 'lucide-react';
import { BADGE_STYLES, SIZE_GUIDE, products } from '../data/products';
import { useCart } from '../context/CartContext';
import SizePills from './SizePills';
import ProductVisual from './GarmentArt';

const SWIPE_DISTANCE = 70;
const SWIPE_VELOCITY = 450;

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? '55%' : '-55%', opacity: 0, rotate: dir > 0 ? 10 : -10, scale: 0.8 }),
  center: { x: 0, opacity: 1, rotate: 0, scale: 1 },
  exit: (dir) => ({ x: dir > 0 ? '-55%' : '55%', opacity: 0, rotate: dir > 0 ? -10 : 10, scale: 0.8 }),
};

const slideSpring = { type: 'spring', stiffness: 260, damping: 26, mass: 0.9 };

const BURST = Array.from({ length: 7 }, (_, i) => {
  const angle = (-150 + i * 20) * (Math.PI / 180);
  return { x: Math.cos(angle) * 90, y: Math.sin(angle) * 70 - 10, rotate: -30 + i * 10, delay: i * 0.02 };
});

export default function OutfitRotator({ items = products }) {
  const { addItem } = useCart();
  const [[index, direction], setPage] = useState([0, 0]);
  const [preferredSize, setPreferredSize] = useState('0-3M');
  const [added, setAdded] = useState(0); // burst id, 0 = idle
  const thumbRow = useRef(null);
  const addedTimer = useRef(null);

  const product = items[index];
  const size = product.ageSizes.includes(preferredSize) ? preferredSize : product.ageSizes[0];

  const paginate = (dir) => setPage(([i]) => [(i + dir + items.length) % items.length, dir]);
  const goTo = (i) => setPage(([cur]) => (i === cur ? [cur, 0] : [i, i > cur ? 1 : -1]));

  // Keep the active thumbnail centred in its scroll row (without moving the page).
  useEffect(() => {
    const row = thumbRow.current;
    const el = row?.children[index];
    if (!row || !el) return;
    row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' });
  }, [index]);

  useEffect(() => () => clearTimeout(addedTimer.current), []);

  const handleAdd = () => {
    addItem(product, size);
    setAdded(Date.now());
    clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setAdded(0), 1800);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      paginate(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      paginate(-1);
    }
  };

  const guide = SIZE_GUIDE[size];

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
      {/* ── Stage ─────────────────────────────────────────── */}
      <div>
        <motion.div
          className="relative aspect-square w-full overflow-hidden rounded-[2rem] shadow-lift outline-none ring-sage ring-offset-4 ring-offset-cream focus-visible:ring-2 sm:aspect-[5/4] lg:aspect-square"
          animate={{ backgroundColor: product.art.bg }}
          transition={{ duration: 0.6 }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Outfit rotator — use arrow keys, swipe or the buttons to browse looks"
          onKeyDown={onKeyDown}
        >
          {/* Decorative backdrop */}
          <div className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/45" />
          <motion.div
            className="absolute left-[12%] top-[16%] text-white/90"
            animate={{ y: [0, -10, 0], rotate: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <Sparkles className="h-7 w-7" />
          </motion.div>
          <motion.div
            className="absolute bottom-[20%] right-[12%] h-4 w-4 rounded-full bg-white/80"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />
          <motion.div
            className="absolute right-[18%] top-[14%] h-2.5 w-2.5 rounded-full bg-terracotta/50"
            animate={{ y: [0, -8, 0], x: [0, 6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />

          {/* Rotating outfit */}
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={product.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideSpring}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.75}
              onDragEnd={(_, { offset, velocity }) => {
                if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_VELOCITY) paginate(1);
                else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_VELOCITY) paginate(-1);
              }}
              className="absolute inset-0 flex cursor-grab touch-pan-y items-center justify-center p-[12%] active:cursor-grabbing"
            >
              <motion.div
                className="h-full w-full"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ProductVisual product={product} className="pointer-events-none select-none drop-shadow-xl" />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Overlays */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-5">
            <span className="rounded-full bg-white/85 px-3 py-1.5 text-xs font-extrabold tabular-nums tracking-wider text-charcoal backdrop-blur">
              {String(index + 1).padStart(2, '0')} <span className="text-charcoal-muted">/ {String(items.length).padStart(2, '0')}</span>
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={product.id}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className={`rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide shadow-soft ${BADGE_STYLES[product.badge]}`}
              >
                {product.badge}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            onClick={() => paginate(-1)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.9 }}
            className="focus-ring absolute left-3 top-[calc(50%-1.5rem)] z-10 grid h-12 w-12 place-items-center rounded-full bg-white/90 text-charcoal shadow-soft backdrop-blur sm:left-5"
            aria-label="Previous outfit"
          >
            <ChevronLeft className="h-6 w-6" />
          </motion.button>
          <motion.button
            type="button"
            onClick={() => paginate(1)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.9 }}
            className="focus-ring absolute right-3 top-[calc(50%-1.5rem)] z-10 grid h-12 w-12 place-items-center rounded-full bg-white/90 text-charcoal shadow-soft backdrop-blur sm:right-5"
            aria-label="Next outfit"
          >
            <ChevronRight className="h-6 w-6" />
          </motion.button>

          <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
            <span className="flex items-center gap-1.5 rounded-full bg-charcoal/70 px-3 py-1.5 text-[11px] font-bold text-cream backdrop-blur">
              <Hand className="h-3.5 w-3.5" /> Swipe, drag or tap to browse
            </span>
          </div>
        </motion.div>

        {/* Thumbnail pills */}
        <div ref={thumbRow} className="no-scrollbar -mx-1 mt-4 flex gap-2.5 overflow-x-auto px-1 py-2" role="tablist" aria-label="Choose an outfit">
          {items.map((p, i) => {
            const active = i === index;
            return (
              <motion.button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={p.name}
                onClick={() => goTo(i)}
                whileTap={{ scale: 0.9 }}
                animate={{ y: active ? -3 : 0 }}
                className={`focus-ring relative h-16 w-16 shrink-0 rounded-2xl p-1.5 transition-shadow ${
                  active ? 'shadow-soft ring-2 ring-sage' : 'opacity-75 ring-1 ring-sand-dark hover:opacity-100'
                }`}
                style={{ backgroundColor: p.art.bg }}
              >
                <ProductVisual product={p} />
                {active && (
                  <motion.span
                    layoutId="rotator-thumb-dot"
                    className="absolute -bottom-1.5 left-0 right-0 mx-auto h-1.5 w-5 rounded-full bg-sage"
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ── Details panel ─────────────────────────────────── */}
      <div className="lg:sticky lg:top-24">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sage-dark">
              {product.category} · {product.colorName}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{product.name}</h2>
            <p className="mt-2 font-display text-2xl font-semibold text-terracotta">{product.formattedPrice}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-charcoal-soft">{product.description}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6">
          <div className="mb-2.5 flex items-baseline justify-between">
            <p className="text-sm font-extrabold">Age size</p>
            <AnimatePresence mode="wait">
              <motion.p
                key={size}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs text-charcoal-muted"
              >
                {guide.height} · {guide.weight}
              </motion.p>
            </AnimatePresence>
          </div>
          <SizePills available={product.ageSizes} value={size} onChange={setPreferredSize} layoutGroup="rotator" />
        </div>

        {/* Fabric & fit callout */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28, delay: 0.05 }}
            className="mt-6 grid gap-3 rounded-3xl bg-sand p-4 sm:grid-cols-2 sm:p-5"
          >
            <div className="flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white text-sage-dark">
                <Leaf className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-charcoal-muted">Fabric</p>
                <p className="text-sm font-bold">{product.fabric}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white text-terracotta">
                <Ruler className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-charcoal-muted">Fit</p>
                <p className="text-sm font-bold">{product.fitNote}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 border-t border-sand-dark pt-3 text-xs text-charcoal-soft sm:col-span-2">
              <Droplets className="h-4 w-4 text-sage-dark" /> {product.care}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Add this look */}
        <div className="relative mt-6">
          <motion.button
            type="button"
            onClick={handleAdd}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.96 }}
            animate={{ backgroundColor: added ? '#7A9E7E' : '#C86D51' }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className="focus-ring relative flex h-14 w-full items-center justify-center gap-2.5 overflow-hidden rounded-full text-base font-extrabold text-white shadow-lift"
          >
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.span
                  key="added"
                  className="flex items-center gap-2"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                >
                  <motion.span initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }}>
                    <Check className="h-5 w-5" strokeWidth={3} />
                  </motion.span>
                  Added · {size}
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  className="flex items-center gap-2"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                >
                  <ShoppingBag className="h-5 w-5" /> Add This Look to Cart
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Heart burst feedback */}
          <div className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden="true">
            <AnimatePresence>
              {added !== 0 &&
                BURST.map((b, i) => (
                  <motion.span
                    key={`${added}-${i}`}
                    className="absolute -ml-2 -mt-2 text-terracotta"
                    initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                    animate={{ x: b.x, y: b.y, scale: 1, opacity: 0, rotate: b.rotate }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut', delay: b.delay }}
                  >
                    <Heart className="h-4 w-4" fill="currentColor" />
                  </motion.span>
                ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
