# Lili & Lou Baby Boutique — Frontend Showcase

A frontend-only baby clothes storefront demo built with **Vite + React (JSX) + Tailwind CSS + Framer Motion + lucide-react**. It has no backend and no checkout. A floating version switcher lets you toggle live between two storefront experiences.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## What's inside

| Area | File |
| --- | --- |
| App shell, animated version switching | `src/App.jsx` |
| Floating V1 / V2 pill switcher | `src/components/VersionSwitcher.jsx` |
| **V1 — Classic Store**: sticky header, static hero, category tabs, product grid | `src/components/ClassicStore.jsx` |
| **V2 — Interactive Boutique**: rotator, age-stage explorer, quick view, fabric story | `src/components/InteractiveBoutique.jsx` |
| Hero outfit rotator (arrows, swipe/drag, thumbnails, keyboard ←/→) | `src/components/OutfitRotator.jsx` |
| Quick-view modal with fabric details, fit notes and size guide | `src/components/QuickViewModal.jsx` |
| Shared slide-over cart with qty controls and free-delivery progress | `src/components/CartDrawer.jsx` |
| Cart state (persisted to `localStorage`) | `src/context/CartContext.jsx` |
| Mock catalog, XAF formatting, sizes, size guide | `src/data/products.js` |
| Custom SVG garment illustrations + image fallback | `src/components/GarmentArt.jsx` |

## Catalog and images

Products live in `src/data/products.js`, priced in FCFA (XAF). Free delivery applies above **35,000 XAF**.

Each product draws its own SVG illustration from the `art` field (garment type, colours, fabric pattern), so nothing depends on external images. To use real photography, set a product's `image` field to a URL. If the image fails to load, the SVG illustration is shown in its place.

## Brand palette

| Token | Hex |
| --- | --- |
| `cream` (background) | `#FAF7F2` |
| `sand` (surface) | `#F0E8DC` |
| `sage` (primary accent) | `#7A9E7E` |
| `terracotta` (CTA) | `#C86D51` |
| `charcoal` (text) | `#2B2B2B` |

Fonts are Fraunces for display text and Nunito for body text, loaded from Google Fonts. Animations respect the user's `prefers-reduced-motion` setting.
