// Mock catalog for Lili & Lou Baby Boutique.
// Every product renders a custom SVG illustration (see GarmentArt.jsx).
// Set `image` to a URL to show a photo instead — if it ever fails to load,
// the SVG illustration is shown automatically, so there are no broken images.

export const CURRENCY = 'XAF';
export const FREE_DELIVERY_THRESHOLD = 35000;

export const formatXAF = (amount) =>
  `${String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} ${CURRENCY}`;

export const ALL_SIZES = ['0-3M', '3-6M', '6-12M', '12-24M'];

export const CATEGORIES = ['All', 'Onesies', 'Sets', 'Knitwear', 'Accessories'];

export const AGE_STAGES = [
  { id: 'all', label: 'All Ages', short: 'All', size: null },
  { id: 'newborn', label: 'Newborn', range: '0-3M', size: '0-3M' },
  { id: 'infant', label: 'Infant', range: '3-6M', size: '3-6M' },
  { id: 'crawler', label: 'Crawler', range: '6-12M', size: '6-12M' },
  { id: 'toddler', label: 'Toddler', range: '12-24M', size: '12-24M' },
];

export const SIZE_GUIDE = {
  '0-3M': { height: 'Up to 61 cm', weight: '3 – 6 kg', chest: '40 – 42 cm' },
  '3-6M': { height: '61 – 67 cm', weight: '6 – 8 kg', chest: '42 – 44 cm' },
  '6-12M': { height: '67 – 76 cm', weight: '8 – 10 kg', chest: '44 – 47 cm' },
  '12-24M': { height: '76 – 90 cm', weight: '10 – 13 kg', chest: '47 – 50 cm' },
};

const product = (p) => ({ ...p, formattedPrice: formatXAF(p.price) });

export const products = [
  product({
    id: 'cloud-muslin-bodysuit',
    name: 'Cloud Muslin Bodysuit',
    category: 'Onesies',
    price: 8500,
    ageSizes: ['0-3M', '3-6M', '6-12M', '12-24M'],
    fabric: '100% Organic Muslin',
    fitNote: 'Gentle envelope neckline for easy changes',
    badge: 'Bestseller',
    colorName: 'Sage Mist',
    description:
      'Two layers of breathable organic muslin that get softer with every wash. Our everyday essential for warm days and sensitive skin.',
    care: 'Machine wash 30°C · Line dry',
    image: null,
    art: { type: 'onesie', base: '#9DBBA0', trim: '#F6F1E7', line: '#5C8061', pattern: 'none', bg: '#E3ECE2' },
  }),
  product({
    id: 'moonbeam-footed-sleepsuit',
    name: 'Moonbeam Footed Sleepsuit',
    category: 'Onesies',
    price: 12500,
    ageSizes: ['0-3M', '3-6M', '6-12M'],
    fabric: 'Combed Cotton',
    fitNote: 'Two-way zip & fold-over mitten cuffs',
    badge: 'New Arrival',
    colorName: 'Oat & Star',
    description:
      'A cosy all-in-one for sleepy nights, printed with tiny stars. The two-way zip makes midnight nappy changes quick and calm.',
    care: 'Machine wash 30°C · Tumble dry low',
    image: null,
    art: { type: 'sleepsuit', base: '#E9DCC6', trim: '#C86D51', line: '#A88A66', pattern: 'stars', patternColor: '#C86D51', bg: '#F3EADC' },
  }),
  product({
    id: 'little-fern-dot-bodysuit',
    name: 'Little Fern Dot Bodysuit',
    category: 'Onesies',
    price: 9000,
    ageSizes: ['0-3M', '3-6M'],
    fabric: 'Organic Pima Cotton',
    fitNote: 'Lap shoulders stretch over little heads',
    badge: 'Softest Pick',
    colorName: 'Cream Fern',
    description:
      'Feather-light pima cotton sprinkled with fern-green dots. Nickel-free snaps keep everything comfy against delicate skin.',
    care: 'Machine wash 30°C · Line dry',
    image: null,
    art: { type: 'onesie', base: '#FBF6EC', trim: '#7A9E7E', line: '#B9A88E', pattern: 'dots', patternColor: '#7A9E7E', bg: '#EEF0E4' },
  }),
  product({
    id: 'savanna-linen-set',
    name: 'Savanna Linen Tee & Pants',
    category: 'Sets',
    price: 14500,
    ageSizes: ['6-12M', '12-24M'],
    fabric: 'Linen–Cotton Blend',
    fitNote: 'Elastic waist with roomy nappy fit',
    badge: 'New Arrival',
    colorName: 'Terracotta Clay',
    description:
      'A breezy two-piece in a textured linen blend. The relaxed tee and cuffed pants are made for crawling, cruising and exploring.',
    care: 'Machine wash 30°C · Warm iron',
    image: null,
    art: { type: 'set', base: '#D98B72', trim: '#F4E3D4', line: '#A8543B', pattern: 'none', bottom: '#EBD6BF', bg: '#F6E2D8' },
  }),
  product({
    id: 'sunday-stroll-two-piece',
    name: 'Sunday Stroll Two-Piece',
    category: 'Sets',
    price: 13000,
    ageSizes: ['3-6M', '6-12M', '12-24M'],
    fabric: 'Combed Cotton',
    fitNote: 'Fold-over cuffs grow with your baby',
    badge: 'Bestseller',
    colorName: 'Seaside Stripe',
    description:
      'Classic Breton-style stripes paired with soft sage joggers. A go-to outfit for family lunches and weekend strolls.',
    care: 'Machine wash 30°C · Tumble dry low',
    image: null,
    art: { type: 'set', base: '#FBF6EC', trim: '#7A9E7E', line: '#8EA88F', pattern: 'stripes', patternColor: '#9DBBA0', bottom: '#9DBBA0', bg: '#E5EDE4' },
  }),
  product({
    id: 'honey-merino-cardigan',
    name: 'Honey Merino Cardigan',
    category: 'Knitwear',
    price: 18000,
    ageSizes: ['0-3M', '3-6M', '6-12M', '12-24M'],
    fabric: 'Merino Knit',
    fitNote: 'Wooden buttons, easy open front',
    badge: 'Softest Pick',
    colorName: 'Golden Honey',
    description:
      'An heirloom cardigan knitted from extra-fine merino. Naturally temperature-regulating — warm in the evening, never stuffy.',
    care: 'Hand wash cold · Dry flat',
    image: null,
    art: { type: 'cardigan', base: '#E2B567', trim: '#C99A47', line: '#A87B30', pattern: 'knit', patternColor: '#C99A47', button: '#8A6234', bg: '#F7EBD3' },
  }),
  product({
    id: 'cocoa-cable-pullover',
    name: 'Cocoa Cable Pullover',
    category: 'Knitwear',
    price: 16500,
    ageSizes: ['6-12M', '12-24M'],
    fabric: 'Organic Cotton Knit',
    fitNote: 'Shoulder buttons for easy dressing',
    badge: 'Bestseller',
    colorName: 'Cocoa Bean',
    description:
      'A chunky cable-knit jumper in soft organic cotton. Shoulder buttons glide it over little heads without any fuss.',
    care: 'Machine wash wool cycle · Dry flat',
    image: null,
    art: { type: 'sweater', base: '#A97E62', trim: '#8E654B', line: '#6F4C37', pattern: 'cable', patternColor: '#8E654B', bg: '#EFE2D6' },
  }),
  product({
    id: 'bloom-knit-bonnet',
    name: 'Bloom Knit Bonnet',
    category: 'Accessories',
    price: 8500,
    ageSizes: ['0-3M', '3-6M', '6-12M'],
    fabric: 'Merino Knit',
    fitNote: 'Soft chin ties that stay put',
    badge: 'New Arrival',
    colorName: 'Blush Petal',
    description:
      'A sweet scalloped bonnet that keeps tiny ears cosy. Pairs beautifully with the Honey Merino Cardigan.',
    care: 'Hand wash cold · Dry flat',
    image: null,
    art: { type: 'bonnet', base: '#E8A895', trim: '#F7E4DC', line: '#C86D51', pattern: 'knit', patternColor: '#D9917B', bg: '#F8E6DE' },
  }),
  product({
    id: 'first-steps-booties',
    name: 'First Steps Knit Booties',
    category: 'Accessories',
    price: 9500,
    ageSizes: ['3-6M', '6-12M', '12-24M'],
    fabric: 'Merino Knit',
    fitNote: 'Non-slip suede soles for first steps',
    badge: 'Softest Pick',
    colorName: 'Sage & Cream',
    description:
      'Hand-finished knit booties with a ribbed cuff that stays on wriggly feet, plus gentle suede soles for confident first steps.',
    care: 'Hand wash cold · Dry flat',
    image: null,
    art: { type: 'booties', base: '#9DBBA0', trim: '#FBF6EC', line: '#5C8061', pattern: 'knit', patternColor: '#86A98A', bg: '#E3ECE2' },
  }),
  product({
    id: 'terracotta-muslin-bib',
    name: 'Terracotta Muslin Bib Duo',
    category: 'Accessories',
    price: 8500,
    ageSizes: ['0-3M', '3-6M', '6-12M', '12-24M'],
    fabric: '100% Organic Muslin',
    fitNote: 'Adjustable snap closure, absorbent layers',
    badge: 'Bestseller',
    colorName: 'Clay & Sand',
    description:
      'A pair of four-layer muslin bibs that soak up dribbles and mealtime mishaps, and dry quickly in the sunshine.',
    care: 'Machine wash 40°C · Line dry',
    image: null,
    art: { type: 'bib', base: '#C86D51', trim: '#F4E3D4', line: '#A8543B', pattern: 'dots', patternColor: '#E9A58F', bg: '#F5E2D9' },
  }),
];

export const BADGE_STYLES = {
  Bestseller: 'bg-terracotta text-white',
  'New Arrival': 'bg-sage text-white',
  'Softest Pick': 'bg-white text-charcoal ring-1 ring-sand-dark',
};
