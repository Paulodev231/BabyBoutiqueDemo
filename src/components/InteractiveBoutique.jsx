import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import {
  Baby,
  Check,
  Eye,
  Footprints,
  Heart,
  Leaf,
  Plus,
  RefreshCw,
  Rocket,
  Smile,
  Sparkles,
  Truck,
  Wind,
  Feather,
  Sun,
} from 'lucide-react';
import { AGE_STAGES, BADGE_STYLES, CATEGORIES, FREE_DELIVERY_THRESHOLD, formatXAF, products } from '../data/products';
import { useCart } from '../context/CartContext';
import Logo from './Logo';
import CartButton from './CartButton';
import OutfitRotator from './OutfitRotator';
import SizePills from './SizePills';
import QuickViewModal from './QuickViewModal';
import ProductVisual from './GarmentArt';

const STAGE_ICONS = { all: Sparkles, newborn: Baby, infant: Smile, crawler: Footprints, toddler: Rocket };
const STAGE_TINTS = {
  all: 'bg-sand text-charcoal',
  newborn: 'bg-sage-light text-sage-dark',
  infant: 'bg-terracotta-light text-terracotta-dark',
  crawler: 'bg-[#F6EBD2] text-[#8A6234]',
  toddler: 'bg-[#E6E4F0] text-[#5B5884]',
};

const springy = { type: 'spring', stiffness: 380, damping: 30 };

/* ── Header ─────────────────────────────────────────────── */
function BoutiqueHeader() {
  return (
    <header className="sticky top-0 z-30">
      <div className="container-page pt-3">
        <div className="flex h-16 items-center justify-between gap-3 rounded-full bg-white/80 px-3 pl-4 shadow-soft ring-1 ring-sand-dark/60 backdrop-blur-md sm:px-4 sm:pl-5">
          <Logo />
          <nav className="hidden items-center gap-1 text-sm font-bold text-charcoal-soft md:flex" aria-label="Main">
            {[
              ['#looks', 'Looks'],
              ['#explore', 'Shop by Age'],
              ['#fabrics', 'Our Fabrics'],
            ].map(([href, label]) => (
              <a key={href} href={href} className="focus-ring rounded-full px-4 py-2 transition-colors hover:bg-sand hover:text-charcoal">
                {label}
              </a>
            ))}
          </nav>
          <CartButton />
        </div>
      </div>
    </header>
  );
}

/* ── Marquee ────────────────────────────────────────────── */
function PromiseMarquee() {
  const items = [
    [Leaf, 'Organic & skin-kind fabrics'],
    [Truck, `Free delivery over ${formatXAF(FREE_DELIVERY_THRESHOLD)}`],
    [RefreshCw, 'Free size exchanges'],
    [Heart, 'Made to be handed down'],
    [Sun, 'Breathable for warm days'],
  ];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-sand-dark/70 bg-sage py-3 text-cream">
      <div className="flex w-max animate-marquee gap-10 pr-10">
        {row.map(([Icon, text], i) => (
          <span key={i} className="flex shrink-0 items-center gap-2 text-sm font-bold" aria-hidden={i >= items.length}>
            <Icon className="h-4 w-4" /> {text}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Product card ───────────────────────────────────────── */
function BoutiqueCard({ product, stageSize, onQuickView }) {
  const { addItem } = useCart();
  const [picked, setPicked] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => setPicked(null), [stageSize]);

  const fallback = stageSize && product.ageSizes.includes(stageSize) ? stageSize : product.ageSizes[0];
  const size = picked && product.ageSizes.includes(picked) ? picked : fallback;

  const handleAdd = (e) => {
    e.stopPropagation();
    addItem(product, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1300);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.18 } }}
      transition={springy}
      whileHover={{ y: -6 }}
      className="group flex flex-col rounded-3xl bg-white p-2.5 shadow-soft ring-1 ring-sand-dark/40 transition-shadow hover:shadow-lift sm:p-3"
    >
      <motion.button
        type="button"
        onClick={() => onQuickView(product, size)}
        whileTap={{ scale: 0.97 }}
        className="focus-ring relative aspect-square overflow-hidden rounded-2xl p-5 sm:p-7"
        style={{ backgroundColor: product.art.bg }}
        aria-label={`Quick view ${product.name}`}
      >
        <div className="absolute inset-[14%] rounded-full bg-white/40 transition-transform duration-500 group-hover:scale-110" />
        <div className="relative h-full w-full transition-transform duration-500 ease-out group-hover:rotate-[-3deg] group-hover:scale-105">
          <ProductVisual product={product} />
        </div>
        <span className={`absolute left-2 top-2 rounded-full px-2 py-1 text-[9px] font-extrabold uppercase tracking-wide sm:left-2.5 sm:top-2.5 sm:px-2.5 sm:text-[10px] ${BADGE_STYLES[product.badge]}`}>
          {product.badge}
        </span>
        <span className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-charcoal opacity-100 shadow-soft transition-opacity sm:right-2.5 sm:top-2.5 md:opacity-0 md:group-hover:opacity-100">
          <Eye className="h-4 w-4" />
        </span>
        <span className="absolute bottom-2 left-2 flex max-w-[calc(100%-1rem)] items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-bold text-sage-dark backdrop-blur sm:bottom-2.5 sm:left-2.5">
          <Leaf className="h-3 w-3 shrink-0" />
          <span className="truncate">{product.fabric}</span>
        </span>
      </motion.button>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-3">
        <h3 className="text-sm font-extrabold leading-snug sm:text-base">{product.name}</h3>
        <p className="mt-0.5 text-xs text-charcoal-muted">{product.colorName}</p>
        <SizePills available={product.ageSizes} value={size} onChange={setPicked} size="sm" showAll={false} className="mt-2.5" />
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <p className="font-display text-base font-semibold sm:text-lg">{product.formattedPrice}</p>
          <motion.button
            type="button"
            onClick={handleAdd}
            whileTap={{ scale: 0.85 }}
            animate={{ backgroundColor: added ? '#7A9E7E' : '#C86D51', rotate: added ? 360 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className="focus-ring grid h-11 w-11 shrink-0 place-items-center rounded-full text-white shadow-soft"
            aria-label={`Add ${product.name} size ${size} to cart`}
          >
            {added ? <Check className="h-5 w-5" strokeWidth={3} /> : <Plus className="h-5 w-5" strokeWidth={2.6} />}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Age-stage explorer ─────────────────────────────────── */
function AgeStageExplorer({ onQuickView }) {
  const [stageId, setStageId] = useState('all');
  const [category, setCategory] = useState('All');
  const stage = AGE_STAGES.find((s) => s.id === stageId);

  const visible = useMemo(
    () =>
      products.filter(
        (p) => (!stage.size || p.ageSizes.includes(stage.size)) && (category === 'All' || p.category === category),
      ),
    [stage, category],
  );

  return (
    <section id="explore" className="container-page scroll-mt-24 py-16 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-terracotta">Age-stage explorer</p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Find the perfect fit for every milestone.
        </h2>
        <p className="mt-3 text-charcoal-soft">
          Tap a stage and we&apos;ll show only the pieces made in that size — already pre-selected for you.
        </p>
      </div>

      <LayoutGroup id="stages">
        <div className="no-scrollbar -mx-4 mt-8 flex gap-2.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter by age stage">
          {AGE_STAGES.map((s) => {
            const Icon = STAGE_ICONS[s.id];
            const active = s.id === stageId;
            return (
              <motion.button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageId(s.id)}
                whileTap={{ scale: 0.94 }}
                className={`focus-ring relative flex h-14 shrink-0 items-center gap-2.5 rounded-2xl pl-2 pr-4 text-left transition-colors ${
                  active ? 'text-cream' : 'bg-white text-charcoal ring-1 ring-sand-dark hover:ring-sage'
                }`}
              >
                {active && (
                  <motion.span layoutId="stage-active" className="absolute inset-0 rounded-2xl bg-charcoal shadow-lift" transition={springy} />
                )}
                <motion.span
                  className={`relative grid h-10 w-10 place-items-center rounded-xl ${STAGE_TINTS[s.id]}`}
                  animate={active ? { rotate: [0, -12, 10, 0] } : { rotate: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon className="h-5 w-5" />
                </motion.span>
                <span className="relative leading-tight">
                  <span className="block text-sm font-extrabold">{s.label}</span>
                  <span className={`block text-[11px] font-bold ${active ? 'text-cream/70' : 'text-charcoal-muted'}`}>
                    {s.range || 'Every size'}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </LayoutGroup>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <LayoutGroup id="cats">
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((c) => {
              const active = c === category;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(c)}
                  className={`focus-ring relative h-10 shrink-0 rounded-full px-4 text-sm font-bold transition-colors ${
                    active ? 'text-white' : 'text-charcoal-soft hover:text-charcoal'
                  }`}
                >
                  {active && <motion.span layoutId="cat-active" className="absolute inset-0 rounded-full bg-sage" transition={springy} />}
                  <span className="relative">{c}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        <AnimatePresence mode="wait">
          <motion.p
            key={visible.length}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="text-sm font-bold text-charcoal-muted"
          >
            {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
          </motion.p>
        </AnimatePresence>
      </div>

      <motion.div layout className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <BoutiqueCard key={p.id} product={p} stageSize={stage.size} onQuickView={onQuickView} />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {visible.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 rounded-3xl bg-sand p-10 text-center"
          >
            <p className="font-display text-xl font-semibold">Nothing here just yet</p>
            <p className="mt-1 text-sm text-charcoal-soft">
              We don&apos;t have {category.toLowerCase()} for this stage right now — try another milestone.
            </p>
            <button
              type="button"
              onClick={() => {
                setStageId('all');
                setCategory('All');
              }}
              className="focus-ring mt-4 h-11 rounded-full bg-charcoal px-5 text-sm font-bold text-cream"
            >
              Show everything
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ── Fabric story ───────────────────────────────────────── */
function FabricStory() {
  const fabrics = [
    {
      Icon: Wind,
      name: 'Organic Muslin',
      text: 'Airy double-gauze that breathes on warm days and softens with every single wash.',
      tint: 'bg-sage-light text-sage-dark',
    },
    {
      Icon: Feather,
      name: 'Combed Cotton',
      text: 'Long, smooth fibres for a silky-soft feel that is kind to brand-new skin.',
      tint: 'bg-terracotta-light text-terracotta-dark',
    },
    {
      Icon: Sparkles,
      name: 'Merino Knit',
      text: 'Naturally temperature-regulating wool — cosy in cool evenings, never itchy.',
      tint: 'bg-[#F6EBD2] text-[#8A6234]',
    },
  ];
  return (
    <section id="fabrics" className="scroll-mt-24 bg-sand py-16 sm:py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-sage-dark">Our fabrics</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Chosen for how they feel against tiny cheeks.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {fabrics.map(({ Icon, name, text, tint }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ ...springy, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-cream p-6 shadow-soft"
            >
              <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tint}`}>
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">{name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Page ───────────────────────────────────────────────── */
export default function InteractiveBoutique() {
  const [quickView, setQuickView] = useState(null);

  return (
    <div className="pb-28">
      <BoutiqueHeader />

      <section id="looks" className="container-page scroll-mt-24 pb-14 pt-8 sm:pt-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springy, delay: 0.1 }}
          className="mb-8 flex flex-col gap-4 sm:mb-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-light px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-terracotta-dark">
              <Sparkles className="h-3.5 w-3.5" /> New season lookbook
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
              Tiny outfits, <span className="italic text-sage-dark">big</span> cuddles.
            </h1>
          </div>
          <p className="max-w-sm text-charcoal-soft lg:text-right">
            Spin through our favourite looks, pick a size and add the whole outfit in one tap.
          </p>
        </motion.div>

        <OutfitRotator />
      </section>

      <PromiseMarquee />
      <AgeStageExplorer onQuickView={(product, size) => setQuickView({ product, size })} />
      <FabricStory />

      <footer className="container-page flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
        <Logo />
        <p className="text-xs text-charcoal-muted">
          © {new Date().getFullYear()} Lili &amp; Lou Baby Boutique · Demo storefront · Prices in FCFA (XAF)
        </p>
      </footer>

      <AnimatePresence>
        {quickView && (
          <QuickViewModal
            key={quickView.product.id}
            product={quickView.product}
            initialSize={quickView.size}
            onClose={() => setQuickView(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
