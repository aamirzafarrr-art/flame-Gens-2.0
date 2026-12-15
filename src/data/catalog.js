export const SUB_CATEGORIES = [
  'BACKPACKS',
  'CLOGS',
  'BOTTOMS',
  'JACKET',
  'WINTER',
  'T-SHIRTS',
  'ACCESSORIES',
  'HOODIE',
  'FULL SLEEVES',
  'CAPS',
  'DESKMAT',
  'JERSEY',
  'VEST',
  'COMPRESSION',
];

export const MEGA_MENU_GROUPS = [
  {
    heading: 'Apparel',
    items: ['BOTTOMS', 'JACKET', 'WINTER', 'HOODIE', 'T-SHIRTS', 'FULL SLEEVES'],
  },
  {
    heading: 'Performance & Layering',
    items: ['JERSEY', 'VEST', 'COMPRESSION'],
  },
  {
    heading: 'Carry, Footwear & Objects',
    items: ['BACKPACKS', 'CLOGS', 'CAPS', 'ACCESSORIES', 'DESKMAT'],
  },
];

export const BENTO_CATEGORIES = [
  {
    id: 'backpacks',
    label: 'Backpacks',
    subtitle: 'Ballistic Cordura & modular hardware',
    category: 'BACKPACKS',
    image: '/images/cat-backpack.jpg',
    alt: 'FLAME GENS architectural black ballistic backpack in concrete studio',
    layout: 'tall',
  },
  {
    id: 'clogs',
    label: 'Clogs',
    subtitle: 'Sculpted EVA foam silhouettes',
    category: 'CLOGS',
    image: '/images/cat-clogs.jpg',
    alt: 'FLAME GENS matte charcoal sculpted streetwear clogs on concrete plinth',
    layout: 'stacked',
  },
  {
    id: 'jackets',
    label: 'Jackets',
    subtitle: 'Weatherproof technical outerwear',
    category: 'JACKET',
    image: '/images/cat-jacket.jpg',
    alt: 'FLAME GENS technical cropped shell jacket in minimalist concrete studio',
    layout: 'stacked',
  },
];

export const SIZES = ['S', 'M', 'L', 'XL'];

export const ONE_SIZE_CATEGORIES = new Set([
  'BACKPACKS',
  'CAPS',
  'DESKMAT',
  'ACCESSORIES',
]);

/**
 * Return available size options for a product based on its category.
 * @param {object} product
 * @returns {string[]}
 */
export function getProductSizes(product) {
  return ONE_SIZE_CATEGORIES.has(product?.category) ? ['ONE SIZE'] : SIZES;
}

export const PRODUCTS = [
  {
    id: 'fg-prod-01',
    name: 'Monolith Wide-Leg Parachute Cargo',
    category: 'BOTTOMS',
    price: 4499,
    compareAtPrice: 4999,
    image: '/images/prod-1.jpg',
    tag: 'DROP 01',
    colorway: 'Concrete Ash / Carbon',
    fabric: '280 GSM Crinkle Nylon Ripstop',
    fit: 'Relaxed Architectural Wide-Leg',
    description:
      'Engineered with articulated knee pleats, concealed bungee hem locks, and matte gunmetal hardware. Built for humid Indian monsoons and crisp studio styling.',
  },
  {
    id: 'fg-prod-02',
    name: '420 GSM Boxy Heavyweight Hoodie',
    category: 'HOODIE',
    price: 3899,
    compareAtPrice: 4299,
    image: '/images/prod-2.jpg',
    tag: 'BESTSELLER',
    colorway: 'Obsidian Washed Black',
    fabric: '420 GSM Loopback French Terry',
    fit: 'Cropped Drop-Shoulder Boxy',
    description:
      'Double-lined structural hood with no drawstrings, tonal raised silicone FLAME GENS chest mark, and enzyme stone-wash finish.',
  },
  {
    id: 'fg-prod-03',
    name: 'Apex Cropped Tech Shell Jacket',
    category: 'JACKET',
    price: 6499,
    compareAtPrice: 7199,
    image: '/images/prod-3.jpg',
    tag: 'NEW ARRIVAL',
    colorway: 'Slate Charcoal',
    fabric: '3-Layer DWR Technical Twill',
    fit: 'Cropped Structured Silhouette',
    description:
      'Two-way YKK AquaGuard zipper, storm-flap welt pockets, and adjustable Velcro cuff tabs designed for layered urban transit.',
  },
  {
    id: 'fg-prod-04',
    name: 'Vanguard 280 GSM Boxy Tee',
    category: 'T-SHIRTS',
    price: 1899,
    compareAtPrice: 2199,
    image: '/images/prod-4.jpg',
    tag: 'ESSENTIAL',
    colorway: 'Chalk Off-White',
    fabric: '280 GSM Combed Ring-Spun Cotton',
    fit: 'Oversized Boxy Drape',
    description:
      'High-rib 1.2-inch collar that holds structure wash after wash, paired with minimalist typographic spine print.',
  },
  {
    id: 'fg-prod-05',
    name: 'Tactical Cordura Utility Vest',
    category: 'VEST',
    price: 3499,
    compareAtPrice: null,
    image: '/images/prod-5.jpg',
    tag: 'LIMITED',
    colorway: 'Pitch Black',
    fabric: '500D Cordura Ballistic Weave',
    fit: 'Modular Adjustable Harness',
    description:
      'Four-pocket asymmetric cargo layout with Fidlock-style quick-release chest buckle and breathable mesh inner lining.',
  },
  {
    id: 'fg-prod-06',
    name: 'Aero Mesh Matchday Jersey',
    category: 'JERSEY',
    price: 2699,
    compareAtPrice: 2999,
    image: '/images/prod-6.jpg',
    tag: 'DROP 01',
    colorway: 'Graphite / Ember Accent',
    fabric: '210 GSM Micro-Perforated Jacquard',
    fit: 'Relaxed Street Athletic',
    description:
      'V-neck ribbed collar, breathable engineered mesh panels, and high-density flock crest built for all-day movement.',
  },
  {
    id: 'fg-prod-07',
    name: 'Stealth Second-Skin Compression LS',
    category: 'COMPRESSION',
    price: 2199,
    compareAtPrice: null,
    image: '/images/prod-7.jpg',
    tag: 'PERFORMANCE',
    colorway: 'Carbon Matte',
    fabric: '240 GSM 4-Way Stretch Nylon-Spandex',
    fit: 'Contoured Compression',
    description:
      'Flatlock ergonomic seams, subtle reflective chest wordmark, and moisture-wicking brushed interior for training or layering.',
  },
  {
    id: 'fg-prod-08',
    name: 'Axis 6-Panel Structured Cap',
    category: 'CAPS',
    price: 1499,
    compareAtPrice: null,
    image: '/images/prod-8.jpg',
    tag: 'ACCESSORY',
    colorway: 'Washed Onyx',
    fabric: 'Heavy Brushed Cotton Twill',
    fit: 'One Size — Metal Clasp',
    description:
      'Low-profile unstructured crown with tonal 3D embroidery and brushed stainless steel back strap adjuster.',
  },
  {
    id: 'fg-prod-09',
    name: 'Nomad 28L Ballistic Commuter Pack',
    category: 'BACKPACKS',
    price: 5499,
    compareAtPrice: 5999,
    image: '/images/cat-backpack.jpg',
    tag: 'FEATURED',
    colorway: 'Matte Obsidian',
    fabric: '1000D Ballistic Nylon + TPU Base',
    fit: '28L — Fits 16" Laptop',
    description:
      'Weather-sealed main compartment, EVA molded back channel, and anodized aluminum carabiner attachment points.',
  },
  {
    id: 'fg-prod-10',
    name: 'Strata Sculpted Foam Clog',
    category: 'CLOGS',
    price: 3299,
    compareAtPrice: 3699,
    image: '/images/cat-clogs.jpg',
    tag: 'DROP 01',
    colorway: 'Basalt Grey',
    fabric: 'Dual-Density Injection EVA',
    fit: 'True to Size — Contoured Footbed',
    description:
      'Architectural airflow vents, removable heel strap, and rugged lugged outsole tuned for concrete streets.',
  },
  {
    id: 'fg-prod-11',
    name: 'Thermal Puffer Down Parka',
    category: 'WINTER',
    price: 7999,
    compareAtPrice: 8999,
    image: '/images/cat-jacket.jpg',
    tag: 'WINTER 26',
    colorway: 'Carbon Slate',
    fabric: 'Ripstop Shell / 3M Thinsulate Fill',
    fit: 'Boxy Insulated Fit',
    description:
      'High-funnel wind collar, internal snow-gaiter drawcord, and fleece-lined handwarmer pockets for sub-10°C nights.',
  },
  {
    id: 'fg-prod-12',
    name: 'Raw-Seam Heavy Full Sleeve Tee',
    category: 'FULL SLEEVES',
    price: 2399,
    compareAtPrice: null,
    image: '/images/prod-4.jpg',
    tag: 'ESSENTIAL',
    colorway: 'Studio Bone',
    fabric: '300 GSM Heavy Jersey Cotton',
    fit: 'Relaxed Drop Shoulder',
    description:
      'Reverse flatlock shoulder seams, snug ribbed cuffs, and subtle sleeve typographic coordinates print.',
  },
  {
    id: 'fg-prod-13',
    name: 'Kinetic Pleated Wide Trousers',
    category: 'BOTTOMS',
    price: 4199,
    compareAtPrice: null,
    image: '/images/hero-bottoms.jpg',
    tag: 'EDITORIAL',
    colorway: 'Mineral Charcoal',
    fabric: '310 GSM Wool-Blend Gabardine',
    fit: 'Tailored Wide Drape',
    description:
      'Deep double front pleats, concealed waist tab adjusters, and crisp architectural drape that pools cleanly over clogs or sneakers.',
  },
  {
    id: 'fg-prod-14',
    name: 'Studio Topo Cordura Deskmat',
    category: 'DESKMAT',
    price: 1599,
    compareAtPrice: 1899,
    image: '/images/prod-5.jpg',
    tag: 'OBJECT',
    colorway: 'Graphite Grid',
    fabric: 'Micro-Weave Jacquard + 4mm Natural Rubber',
    fit: '900 × 400 × 4 mm',
    description:
      'Low-friction speed surface with anti-fray recessed stitched edges and subtle FLAME GENS monochrome coordinate grid.',
  },
  {
    id: 'fg-prod-15',
    name: 'Anodized Carabiner Key Tether',
    category: 'ACCESSORIES',
    price: 999,
    compareAtPrice: null,
    image: '/images/prod-8.jpg',
    tag: 'OBJECT',
    colorway: 'Matte Black / Ember',
    fabric: 'CNC 6061 Aluminum + Nylon Webbing',
    fit: 'Universal Belt Loop Clip',
    description:
      'Machined matte-black tactical carabiner paired with woven jacquard strap and split-ring key hardware.',
  },
];
