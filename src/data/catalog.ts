import { Product } from '../types';

export const HERO_CAMPAIGN_IMAGE = '/src/assets/images/hero_kash_menswear_1796822334033.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'kash-suit-01',
    slug: 'sovereign-obsidian-three-piece-suit',
    sku: 'KC-ST-101',
    name: 'Sovereign Obsidian 3-Piece Suit',
    category: 'Suits',
    fit: 'Tailored',
    price: 980,
    compareAtPrice: 1150,
    fabric: 'Italian Super 150s Merino Wool',
    weightGsm: '270 GSM',
    shortDescription:
      'Full-canvas three-piece black worsted suit edged with fine champagne-gold lapel piping and brushed horn hardware.',
    description:
      'Constructed over an architectural horsehair full-canvas chest piece, the Sovereign Obsidian 3-Piece Suit delivers razor-sharp shoulder definition without restricting movement. Subtle champagne-gold edge piping traces the notch lapel and matching silk-trimmed pocket square, paired with a five-button waistcoat and flat-front trousers.',
    image: '/src/assets/images/suit_sovereign_black_1796822336097.jpg',
    imageFocus: 'object-center',
    availability: 'Limited Run',
    sizes: ['38R', '40R', '42R', '44R', '46L'],
    colorways: [
      { name: 'Obsidian Gold', hex: '#141417' },
      { name: 'Midnight Matte', hex: '#09090B' },
    ],
    specs: [
      { label: 'Canvas Structure', value: 'Full Floating Horsehair Canvas' },
      { label: 'Lining', value: '100% Breathable Bemberg Cupro' },
      { label: 'Lapel Profile', value: '8.5cm Precision Notch with Gold Piping' },
      { label: 'Trouser Cut', value: 'High-Rise Tailored Straight' },
    ],
    care: [
      'Dry clean exclusively with hydrocarbon solvent.',
      'Steam lightly from 15cm distance; avoid direct iron plate contact.',
      'Store on wide-shoulder cedar hanger inside breathable garment bag.',
    ],
    featured: true,
  },
  {
    id: 'kash-suit-02',
    slug: 'aurelius-peak-lapel-evening-suit',
    sku: 'KC-ST-104',
    name: 'Aurelius Peak-Lapel Evening Suit',
    category: 'Suits',
    fit: 'Tailored',
    price: 1120,
    fabric: 'Barathea Virgin Wool & Silk Grosgrain',
    weightGsm: '290 GSM',
    shortDescription:
      'Midnight formal suit featuring sculpted peak lapels, suppressed waist geometry, and tapered dress trousers.',
    description:
      'Designed for black-tie receptions and executive evenings, the Aurelius Peak-Lapel Suit pairs dense English-milled Barathea wool with matte silk-faced lapels. Laser-calibrated pattern grading ensures a clean drape across the chest while eliminating excess fabric at the back.',
    image: '/src/assets/images/hero_kash_menswear_1796822334033.jpg',
    imageFocus: 'object-[50%_18%]',
    availability: 'In Stock',
    sizes: ['38R', '40R', '42R', '44R', '46R'],
    colorways: [
      { name: 'Pitch Black', hex: '#0B0B0D' },
      { name: 'Anthracite', hex: '#232329' },
    ],
    specs: [
      { label: 'Canvas Structure', value: 'Half-Canvas Architectural Shoulder' },
      { label: 'Lapel Profile', value: '9.5cm Silk-Faced Peak Lapel' },
      { label: 'Vent', value: 'Double Side Vent' },
      { label: 'Closure', value: 'Single Silk-Covered Button' },
    ],
    care: [
      'Specialist formalwear dry clean only.',
      'Brush wool surface vertically with soft garment brush after wear.',
      'Keep covered away from direct sunlight.',
    ],
    featured: true,
  },
  {
    id: 'kash-pc-01',
    slug: 'vanguard-charcoal-pant-coat',
    sku: 'KC-PC-201',
    name: 'Vanguard Charcoal Pant Coat',
    category: 'Pant Coats',
    fit: 'Structured',
    price: 740,
    fabric: '4-Season Twill Worsted Wool',
    weightGsm: '255 GSM',
    shortDescription:
      'Two-piece structured slate-charcoal pant coat set engineered for year-round travel, boardrooms, and formal events.',
    description:
      'A foundational two-piece pant coat engineered with high-twist, crease-recovering worsted twill. The Vanguard Jacket features working surgeon cuffs, dark smoked horn buttons, and an internal concealed security zip pocket, matched with crisp mid-rise trousers.',
    image: '/src/assets/images/pantcoat_vanguard_slate_1796822336295.jpg',
    imageFocus: 'object-center',
    availability: 'In Stock',
    sizes: ['38R', '40R', '42R', '44R', '46R'],
    colorways: [
      { name: 'Slate Charcoal', hex: '#2E3036' },
      { name: 'Deep Basalt', hex: '#1B1C20' },
    ],
    specs: [
      { label: 'Weave', value: 'High-Twist Crease-Recovery Twill' },
      { label: 'Cuffs', value: '4-Button Functional Surgeon Cuffs' },
      { label: 'Pockets', value: 'Jetted Flap + Concealed Passport Pocket' },
      { label: 'Buttons', value: 'Natural Dark Horn' },
    ],
    care: [
      'Hang for 24 hours post-travel to release natural creases.',
      'Dry clean twice per season or spot steam.',
      'Press trouser crease through a damp cotton cloth.',
    ],
    featured: true,
  },
  {
    id: 'kash-pc-02',
    slug: 'monarch-double-breasted-pant-coat',
    sku: 'KC-PC-208',
    name: 'Monarch Double-Breasted Pant Coat',
    category: 'Pant Coats',
    fit: 'Structured',
    price: 860,
    compareAtPrice: 940,
    fabric: 'Cashmere-Blend Cavalry Twill',
    weightGsm: '310 GSM',
    shortDescription:
      '6x2 double-breasted obsidian pant coat accented with brushed 18k-gold-plated brass buttons and satin peak lapels.',
    description:
      'Commanding architectural proportions define the Monarch Double-Breasted Pant Coat. Cut in a structured 6x2 silhouette with bold satin-trimmed peak lapels and custom brushed-gold brass buttons, it balances heritage ceremonial authority with contemporary dark minimalism.',
    image: '/src/assets/images/pantcoat_monarch_gold_1796822337435.jpg',
    imageFocus: 'object-top',
    availability: 'Limited Run',
    sizes: ['38R', '40R', '42R', '44R'],
    colorways: [
      { name: 'Black & Brushed Gold', hex: '#121215' },
      { name: 'Onyx Matte', hex: '#1C1B1A' },
    ],
    specs: [
      { label: 'Composition', value: '90% Virgin Wool, 10% Cashmere' },
      { label: 'Configuration', value: '6x2 Double-Breasted Closure' },
      { label: 'Hardware', value: 'Brushed Gold-Plated Solid Brass Buttons' },
      { label: 'Trousers', value: 'Slim-Tapered Matching Wool Trousers' },
    ],
    care: [
      'Wrap brass buttons in foil before dry cleaning.',
      'Rest garment 48 hours between wears.',
      'Steam lightly inside out.',
    ],
    featured: true,
  },
  {
    id: 'kash-bp-01',
    slug: 'obsidian-wide-pleat-baggy-pants',
    sku: 'KC-BP-301',
    name: 'Obsidian Wide-Pleat Baggy Pants',
    category: 'Baggy Pants',
    fit: 'Relaxed Wide',
    price: 340,
    fabric: 'Technical Fluid Wool-Gabardine',
    weightGsm: '280 GSM',
    shortDescription:
      'Architectural double-pleated wide-leg baggy trousers featuring brushed gold side-tab adjusters and fluid drape.',
    description:
      'Our signature baggy trouser bridges tailored Savile Row discipline with relaxed contemporary volume. Deep forward double pleats open into a sweeping wide leg with a weighted hem that holds a clean vertical line, secured by custom brushed-gold side adjusters.',
    image: '/src/assets/images/baggy_obsidian_pleat_1796822335869.jpg',
    imageFocus: 'object-center',
    availability: 'In Stock',
    sizes: ['28', '30', '32', '34', '36', '38'],
    colorways: [
      { name: 'Obsidian Black', hex: '#111113' },
      { name: 'Carbon', hex: '#26262B' },
    ],
    specs: [
      { label: 'Silhouette', value: 'High-Rise Relaxed Wide Leg (26cm Hem)' },
      { label: 'Pleats', value: 'Deep Double Forward Pleats' },
      { label: 'Waistband', value: 'Extended Tab + Gold Side Buckles' },
      { label: 'Pockets', value: 'Slanted French Side + 2 Buttoned Rear Welt' },
    ],
    care: [
      'Cold gentle wool cycle or dry clean.',
      'Clip-hang by trouser cuff upside down to preserve natural pleat fall.',
      'Low heat steam only.',
    ],
    featured: true,
  },
  {
    id: 'kash-bp-02',
    slug: 'apex-tailored-wide-baggy-trousers',
    sku: 'KC-BP-305',
    name: 'Apex Tailored Baggy Trousers',
    category: 'Baggy Pants',
    fit: 'Relaxed Wide',
    price: 315,
    fabric: 'Water-Repellent Tech Merino Blend',
    weightGsm: '265 GSM',
    shortDescription:
      'Relaxed wide-leg graphite trousers with concealed zip utility pocket, pressed center crease, and cuffed hem.',
    description:
      'Engineered for dynamic movement from studio to evening dining, the Apex Tailored Baggy Trousers weave stretch technical fibers into fine merino gabardine. Features a crisp permanent center crease, 4.5cm turn-up cuff, and an invisible side-seam zip pocket.',
    image: '/src/assets/images/baggy_slate_cargo_1796822336899.jpg',
    imageFocus: 'object-center',
    availability: 'In Stock',
    sizes: ['28', '30', '32', '34', '36'],
    colorways: [
      { name: 'Graphite Slate', hex: '#2A2B30' },
      { name: 'Shadow Ash', hex: '#1B1C20' },
    ],
    specs: [
      { label: 'Fabric Tech', value: 'Nano-Repellent Stretch Merino Blend' },
      { label: 'Hem Finish', value: '4.5cm Tailored Turn-Up Cuff' },
      { label: 'Storage', value: 'Concealed Matte-Zip Security Pocket' },
      { label: 'Rise', value: 'Mid-High Architectural Rise' },
    ],
    care: [
      'Machine wash cold on delicate cycle inside laundry bag.',
      'Line dry in shade; do not tumble dry.',
      'Cool iron on reverse side.',
    ],
    featured: true,
  },
];

export interface FAQItem {
  id: string;
  category: 'Sizing & Fit' | 'Orders & Shipping' | 'Fabrics & Care' | 'Returns & Alterations';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Sizing & Fit',
    question: 'How do I choose between Tailored, Structured, and Relaxed Wide fits?',
    answer:
      'Tailored Suits follow your exact chest measurement with a tapered waist and classic trouser drape. Structured Pant Coats provide slightly more room across the shoulder blade for layering. Relaxed Wide Baggy Pants run true to waist size and feature an expansive thigh and leg opening for fluid drape.',
  },
  {
    id: 'faq-2',
    category: 'Sizing & Fit',
    question: 'Are KASH CLOTHES baggy pants hemmed or unfinished?',
    answer:
      'All Ready-to-Wear baggy pants ship with a finished 32-inch inseam and a 4.5cm internal seam allowance so your local tailor (or our complimentary in-house service) can lengthen or crop them by up to 4cm.',
  },
  {
    id: 'faq-3',
    category: 'Orders & Shipping',
    question: 'How fast is insured shipping and what is the free delivery threshold?',
    answer:
      'Orders over $500 qualify for complimentary insured express courier delivery worldwide (2–4 business days). Orders under $500 carry a flat $25 insured courier fee. Every suit and pant coat ships inside a breathable structured garment box.',
  },
  {
    id: 'faq-4',
    category: 'Orders & Shipping',
    question: 'Do you accept Cash on Delivery (COD) alongside encrypted card payments?',
    answer:
      'Yes. At checkout you may pay securely via Visa, Mastercard, or American Express, or select Cash on Delivery with courier verification for eligible metropolitan addresses.',
  },
  {
    id: 'faq-5',
    category: 'Fabrics & Care',
    question: 'What makes Super 150s and Technical Wool Gabardine different?',
    answer:
      'Super 150s Merino Wool is spun from ultra-fine 16-micron fibers for an opulent luster and weightless drape reserved for formal suits. Technical Wool Gabardine adds high-twist resilience and light water repellency for daily wear and baggy trousers.',
  },
  {
    id: 'faq-6',
    category: 'Returns & Alterations',
    question: 'What is your return, exchange, and alteration credit policy?',
    answer:
      'Unworn garments with original tags and untouched hems may be returned or exchanged within 21 days free of charge. We also extend a $60 Tailoring Credit toward sleeve or hem adjustments at any local tailor upon uploading your receipt.',
  },
];
