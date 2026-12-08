import { useMemo, useState } from 'react';
import { Check, Leaf, RefreshCw, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { BADGE_STYLES, CATEGORIES, FREE_DELIVERY_THRESHOLD, formatXAF, products } from '../data/products';
import { useCart } from '../context/CartContext';
import Logo from './Logo';
import CartButton from './CartButton';
import SizePills from './SizePills';
import ProductVisual from './GarmentArt';

function ClassicHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-sand-dark/70 bg-cream/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-semibold text-charcoal-soft md:flex" aria-label="Main">
          <a href="#collection" className="hover:text-charcoal">Shop</a>
          <a href="#collection" className="hover:text-charcoal">New Arrivals</a>
          <a href="#about" className="hover:text-charcoal">About</a>
        </nav>
        <CartButton />
      </div>
    </header>
  );
}

function ClassicHero() {
  const showcase = [products[0], products[5], products[3]];
  return (
    <section className="bg-sand">
      <div className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-sage-dark">New season · 0 – 24 months</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Soft beginnings for your little one.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-lg">
            Thoughtfully made baby clothes in organic muslin, combed cotton and merino knit — gentle on new skin and
            made to be handed down.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
              className="focus-ring inline-flex h-12 items-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white shadow-soft transition-colors hover:bg-terracotta-dark"
            >
              <ShoppingBag className="h-4 w-4" /> Shop Collection
            </button>
            <span className="text-sm text-charcoal-soft">
              Free delivery over <strong className="text-charcoal">{formatXAF(FREE_DELIVERY_THRESHOLD)}</strong>
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {showcase.map((p, i) => (
            <div
              key={p.id}
              className={`aspect-[3/4] rounded-3xl p-3 shadow-soft sm:p-5 ${i === 1 ? 'translate-y-6' : ''}`}
              style={{ backgroundColor: p.art.bg }}
            >
              <ProductVisual product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClassicCard({ product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(product.ageSizes[0]);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-sand-dark/50">
      <div className="relative aspect-square p-4 sm:p-6" style={{ backgroundColor: product.art.bg }}>
        <ProductVisual product={product} />
        <span className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide ${BADGE_STYLES[product.badge]}`}>
          {product.badge}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal-muted">{product.category}</p>
        <h3 className="mt-1 text-sm font-bold leading-snug sm:text-base">{product.name}</h3>
        <p className="mt-0.5 text-xs text-charcoal-soft">{product.fabric}</p>
        <p className="mt-2 font-display text-lg font-semibold">{product.formattedPrice}</p>
        <SizePills available={product.ageSizes} value={size} onChange={setSize} size="sm" showAll={false} className="mt-3" />
        <div className="mt-auto pt-3.5">
          <button
            type="button"
            onClick={handleAdd}
            className={`focus-ring flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors ${
              added ? 'bg-sage text-white' : 'bg-charcoal text-cream hover:bg-charcoal/90'
            }`}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" /> Added
              </>
            ) : (
              'Add to Cart'
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ClassicStore() {
  const [category, setCategory] = useState('All');
  const visible = useMemo(
    () => (category === 'All' ? products : products.filter((p) => p.category === category)),
    [category],
  );

  return (
    <div className="pb-28">
      <ClassicHeader />
      <ClassicHero />

      <div className="border-b border-sand-dark/60 bg-cream">
        <div className="container-page grid grid-cols-1 gap-3 py-5 text-sm text-charcoal-soft sm:grid-cols-3">
          {[
            [Leaf, 'Organic & skin-friendly fabrics'],
            [Truck, `Free delivery over ${formatXAF(FREE_DELIVERY_THRESHOLD)}`],
            [RefreshCw, 'Easy size exchanges within 14 days'],
          ].map(([Icon, text]) => (
            <div key={text} className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 text-sage-dark" /> {text}
            </div>
          ))}
        </div>
      </div>

      <section id="collection" className="container-page scroll-mt-20 py-12 sm:py-16">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">The Collection</h2>
            <p className="mt-1 text-sm text-charcoal-soft">{visible.length} pieces</p>
          </div>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`focus-ring h-10 shrink-0 rounded-full px-4 text-sm font-bold transition-colors ${
                  category === c ? 'bg-charcoal text-cream' : 'bg-white text-charcoal-soft ring-1 ring-sand-dark hover:text-charcoal'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((p) => (
            <ClassicCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <footer id="about" className="border-t border-sand-dark/60 bg-sand">
        <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Logo />
            <p className="mt-3 max-w-sm text-sm text-charcoal-soft">
              Gentle clothes for the first two years, designed with care and made from fabrics we&apos;d wrap our own
              babies in.
            </p>
          </div>
          <p className="flex items-center gap-2 text-xs text-charcoal-muted">
            <ShieldCheck className="h-4 w-4" /> © {new Date().getFullYear()} Lili &amp; Lou Baby Boutique · Demo storefront
          </p>
        </div>
      </footer>
    </div>
  );
}
