import type { Product } from '@/types/product'

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`

export const COLLECTIONS: { id: Product['collectionId']; label: string }[] = [
  { id: 'minimal', label: 'Minimal Business Cards' },
  { id: 'luxury', label: 'Luxury Business Cards' },
  { id: 'gold-foil', label: 'Gold Foil Business Cards' },
  { id: 'matte-black', label: 'Matte Black Cards' },
  { id: 'corporate', label: 'Modern Corporate Cards' },
  { id: 'creative', label: 'Creative Designer Cards' },
  { id: 'real-estate', label: 'Real Estate Business Cards' },
  { id: 'beauty-salon', label: 'Beauty & Salon Business Cards' },
  { id: 'restaurant', label: 'Restaurant & Cafe Business Cards' },
  { id: 'transparent', label: 'Transparent Business Cards' },
  { id: 'nfc-smart', label: 'NFC / Smart Business Cards' },
  { id: 'spot-uv', label: 'Spot UV Business Cards' },
]

const REVIEW_A = [
  {
    author: 'Jordan Lee',
    rating: 5,
    text: 'The soft-touch finish and weight feel unmistakably premium. Our clients comment on them every week.',
  },
  {
    author: 'Morgan Ellis',
    rating: 5,
    text: 'Ordering was effortless and the live preview matched what arrived. Rare for print.',
  },
]

export const PRODUCTS: Product[] = [
  {
    id: 'p-minimal',
    slug: 'minimal-arc',
    name: 'Arc Minimal',
    tagline: 'Quiet confidence on premium stock',
    shortDescription:
      'Generous whitespace, refined type, and tactile paper for brands that let design breathe.',
    description:
      'Arc Minimal is built for founders and studios who want clarity without coldness. Printed on heavy eggshell stock with optional edge painting. Pair with soft-touch or matte lamination for a card that feels as considered as your work.',
    collectionId: 'minimal',
    collectionLabel: 'Minimal Business Cards',
    priceFromCents: 7200,
    currency: 'USD',
    materialLabel: 'Eggshell 16pt',
    images: [
      img('photo-1586281380349-632531db7ed4'),
      img('photo-1558618666-fcd25c85cd64'),
      img('photo-1515378791036-0648a3ef77b2'),
    ],
    features: [
      'Editorial layouts with optical balance',
      'Sharp micro-text and QR-safe zones',
      'FSC-certified papers',
      'Rush production available',
    ],
    materials: ['16pt eggshell', '32pt duplex', 'Recycled natural'],
    finishes: ['Matte', 'Soft touch', 'Uncoated'],
    relatedIds: ['p-corporate', 'p-creative'],
    reviews: REVIEW_A,
    audiences: ['individual', 'entrepreneur'],
  },
  {
    id: 'p-luxury',
    slug: 'noir-luxe',
    name: 'Noir Luxe',
    tagline: 'Depth, texture, and quiet drama',
    shortDescription:
      'Layered blacks, warm neutrals, and optional cotton blends for a couture stationery feel.',
    description:
      'Noir Luxe combines deep ink saturation with subtle texture. Ideal for private client services, creative agencies, and hospitality brands. Add letterpress or deboss for tactile hierarchy that photographs beautifully.',
    collectionId: 'luxury',
    collectionLabel: 'Luxury Business Cards',
    priceFromCents: 9800,
    currency: 'USD',
    materialLabel: 'Cotton blend',
    images: [
      img('photo-1614036634955-b5bfd9f0a18d'),
      img('photo-1556742049-0cfed4f7a45d'),
      img('photo-1507003211169-0a1dd7228f2d'),
    ],
    features: [
      'Museum-grade cotton and blend options',
      'Optional letterpress/deboss',
      'Color-managed proofing',
      'White-glove file prep',
    ],
    materials: ['100% cotton', 'Cotton-hemp blend', 'Soft white'],
    finishes: ['Soft touch', 'Matte', 'Uncoated letterpress'],
    relatedIds: ['p-gold-foil', 'p-matte-black'],
    reviews: REVIEW_A,
    audiences: ['individual', 'corporate', 'entrepreneur'],
  },
  {
    id: 'p-gold-foil',
    slug: 'solstice-foil',
    name: 'Solstice Foil',
    tagline: 'Warm metallic highlights',
    shortDescription:
      'Precision foil stamping on curated stocks — luminous without looking dated.',
    description:
      'Solstice Foil uses tight registration and foil palettes tuned for modern brands. Perfect for hospitality, beauty, and boutique finance. We recommend pairing foil with darker stocks or soft neutrals for maximum contrast.',
    collectionId: 'gold-foil',
    collectionLabel: 'Gold Foil Business Cards',
    priceFromCents: 11200,
    currency: 'USD',
    materialLabel: 'Suede laminate + foil',
    images: [
      img('photo-1606107557195-0e29a4b5b4aa'),
      img('photo-1515378791036-0648a3ef77b2'),
      img('photo-1556228720-195a672e8a03'),
    ],
    features: [
      'Hot foil in gold, rose, and champagne',
      'Micro-registration for fine typography',
      'Optional duplex for weight',
      'Premium packaging included',
    ],
    materials: ['Suede black', 'Warm gray', 'Deep navy'],
    finishes: ['Gold foil', 'Rose gold', 'Matte laminate'],
    relatedIds: ['p-luxury', 'p-spot-uv'],
    reviews: REVIEW_A,
    audiences: ['corporate', 'entrepreneur', 'individual'],
  },
  {
    id: 'p-matte-black',
    slug: 'eclipse-matte',
    name: 'Eclipse Matte',
    tagline: 'All black, all attitude',
    shortDescription:
      'Velvet blacks with crisp white or foil typography — built for bold brands.',
    description:
      'Eclipse Matte is a statement card. Soft-touch lamination reduces fingerprints while keeping blacks rich. Pair with white ink, silver foil, or spot gloss for high-impact contrast.',
    collectionId: 'matte-black',
    collectionLabel: 'Matte Black Cards',
    priceFromCents: 8900,
    currency: 'USD',
    materialLabel: 'Soft-touch black',
    images: [
      img('photo-1557683316-973673baf926'),
      img('photo-1558618666-fcd25c85cd64'),
      img('photo-1517694712202-14dd9538aa97'),
    ],
    features: [
      'Deep black without muddiness',
      'Soft-touch or matte lamination',
      'White ink and metallic pairings',
      'Thick stock options up to 40pt',
    ],
    materials: ['Black core', 'Triplex black', 'Soft-touch'],
    finishes: ['Soft touch', 'Matte', 'Spot gloss'],
    relatedIds: ['p-gold-foil', 'p-nfc'],
    reviews: REVIEW_A,
    audiences: ['entrepreneur', 'individual'],
  },
  {
    id: 'p-corporate',
    slug: 'vertex-corporate',
    name: 'Vertex Corporate',
    tagline: 'Boardroom-ready in one glance',
    shortDescription:
      'Structured layouts, restrained palettes, and crisp hierarchy for enterprise teams.',
    description:
      'Vertex Corporate keeps branding disciplined across large teams. Consistent margins, logo-safe zones, and optional QR for digital handoff. Ideal for consulting, legal, and finance.',
    collectionId: 'corporate',
    collectionLabel: 'Modern Corporate Cards',
    priceFromCents: 6800,
    currency: 'USD',
    materialLabel: 'Bright white 16pt',
    images: [
      img('photo-1454165804606-c868d81c0871'),
      img('photo-1486406146926-c627a92ad1ab'),
      img('photo-1504384308090-c894fdcc538d'),
    ],
    features: [
      'Brand guideline alignment',
      'Department variants in one order',
      'QR and vCard links',
      'Volume pricing',
    ],
    materials: ['Bright white', 'Warm white', 'Linen'],
    finishes: ['Matte', 'Soft touch', 'Satin'],
    relatedIds: ['p-minimal', 'p-real-estate'],
    reviews: REVIEW_A,
    audiences: ['corporate'],
  },
  {
    id: 'p-creative',
    slug: 'spectrum-studio',
    name: 'Spectrum Studio',
    tagline: 'Color-forward, gallery-tested',
    shortDescription:
      'Expressive gradients and experimental layouts for studios and independents.',
    description:
      'Spectrum Studio celebrates pigment and composition. We optimize for wide-gamut printing so your gradients stay smooth. Perfect for designers, photographers, and music labels.',
    collectionId: 'creative',
    collectionLabel: 'Creative Designer Cards',
    priceFromCents: 7600,
    currency: 'USD',
    materialLabel: 'Bright white 16pt',
    images: [
      img('photo-1550684848-fac1c5b4e853'),
      img('photo-1558618666-fcd25c85cd64'),
      img('photo-1492684223066-81342ee5ff30'),
    ],
    features: [
      'Wide-gamut friendly proofs',
      'Bleed-safe layout presets',
      'Optional duplex color',
      'Artist-friendly templates',
    ],
    materials: ['Bright white', 'Natural', 'Pearl shimmer'],
    finishes: ['Soft touch', 'Matte', 'Gloss highlights'],
    relatedIds: ['p-minimal', 'p-spot-uv'],
    reviews: REVIEW_A,
    audiences: ['entrepreneur', 'individual'],
  },
  {
    id: 'p-real-estate',
    slug: 'landmark-estate',
    name: 'Landmark Estate',
    tagline: 'Trust, polish, and presence',
    shortDescription:
      'Layouts tuned for headshots, lockups, and compliance-friendly contact blocks.',
    description:
      'Landmark Estate balances warmth and authority. Photo-safe crops, brokerage-ready disclaimers, and optional foil for luxury listings. Built for agents and boutique brokerages.',
    collectionId: 'real-estate',
    collectionLabel: 'Real Estate Business Cards',
    priceFromCents: 7400,
    currency: 'USD',
    materialLabel: 'Linen 16pt',
    images: [
      img('photo-1560518883-ce09059eeffa'),
      img('photo-1600596542815-ffad4c1539a9'),
      img('photo-1600585154340-be6161a56a0c'),
    ],
    features: [
      'Headshot-forward templates',
      'Brokerage lockup zones',
      'QR to listings',
      'Team packs',
    ],
    materials: ['Linen', 'Eggshell', 'Pearl'],
    finishes: ['Matte', 'Soft touch', 'Spot UV'],
    relatedIds: ['p-corporate', 'p-luxury'],
    reviews: REVIEW_A,
    audiences: ['entrepreneur', 'corporate'],
  },
  {
    id: 'p-beauty',
    slug: 'velvet-beauty',
    name: 'Velvet Beauty',
    tagline: 'Soft palettes, salon-grade finish',
    shortDescription:
      'Feathered typography, blush neutrals, and finishes that feel as good as they look.',
    description:
      'Velvet Beauty is designed for salons, spas, and aesthetics practices. Gentle curves, ample breathing room, and finishes that stay clean in busy hands.',
    collectionId: 'beauty-salon',
    collectionLabel: 'Beauty & Salon Business Cards',
    priceFromCents: 7100,
    currency: 'USD',
    materialLabel: 'Pearl 16pt',
    images: [
      img('photo-1522337360788-8b13dee7a37e'),
      img('photo-1516975080664-ed2fc6a32937'),
      img('photo-1560066984-138d52a0a973'),
    ],
    features: [
      'Appointment-friendly QR',
      'Soft-touch for tactile luxury',
      'Instagram-forward layouts',
      'Retail add-on cards',
    ],
    materials: ['Pearl', 'Soft white', 'Blush'],
    finishes: ['Soft touch', 'Matte pearl', 'Spot gloss'],
    relatedIds: ['p-luxury', 'p-gold-foil'],
    reviews: REVIEW_A,
    audiences: ['entrepreneur', 'individual'],
  },
  {
    id: 'p-restaurant',
    slug: 'table-restaurant',
    name: 'Table & Vine',
    tagline: 'Hospitality warmth, menu-worthy type',
    shortDescription:
      'Earthy tones, chef stories, and reservation links — built for restaurants and cafés.',
    description:
      'Table & Vine pairs culinary storytelling with practical details. Add reservation URLs, dietary notes for tasting menus, or social handles with tasteful hierarchy.',
    collectionId: 'restaurant',
    collectionLabel: 'Restaurant & Cafe Business Cards',
    priceFromCents: 6900,
    currency: 'USD',
    materialLabel: 'Natural kraft option',
    images: [
      img('photo-1414235077428-338989a2e8c0'),
      img('photo-1517248135467-4c7edcad34c4'),
      img('photo-1555396273-367ea4eb4db5'),
    ],
    features: [
      'Reservation deep links',
      'Dark-friendly palette presets',
      'Compostable stock options',
      'Multi-location variants',
    ],
    materials: ['Natural kraft', 'Warm white', 'Deep green'],
    finishes: ['Matte', 'Soft touch', 'Uncoated'],
    relatedIds: ['p-creative', 'p-minimal'],
    reviews: REVIEW_A,
    audiences: ['entrepreneur', 'corporate'],
  },
  {
    id: 'p-transparent',
    slug: 'lucent-clear',
    name: 'Lucent Clear',
    tagline: 'See-through sophistication',
    shortDescription:
      'Crystal-clear PVC with white ink options — futuristic without feeling gimmicky.',
    description:
      'Lucent Clear uses optically clear stock with precise white ink underlays. Ideal for tech, architecture, and modern service brands. We provide safe zones for readability.',
    collectionId: 'transparent',
    collectionLabel: 'Transparent Business Cards',
    priceFromCents: 10500,
    currency: 'USD',
    materialLabel: 'Clear PVC',
    images: [
      img('photo-1557682260-96773eb01377'),
      img('photo-1550751827-4bd374c3f58b'),
      img('photo-1451187580459-43490279c0fa'),
    ],
    features: [
      'White ink underlay for contrast',
      'Rounded corner options',
      'Durable, wipe-clean surface',
      'Modern minimal templates',
    ],
    materials: ['Clear PVC', 'Frosted', 'Tinted smoke'],
    finishes: ['Gloss', 'Matte frosted', 'Spot white'],
    relatedIds: ['p-nfc', 'p-creative'],
    reviews: REVIEW_A,
    audiences: ['entrepreneur', 'individual'],
  },
  {
    id: 'p-nfc',
    slug: 'pulse-nfc',
    name: 'Pulse NFC',
    tagline: 'Tap to connect — instantly',
    shortDescription:
      'Embedded NFC with your digital profile — paper craft meets product thinking.',
    description:
      'Pulse NFC embeds a programmable tag beneath premium stock. Share contact cards, booking links, or portfolios with a tap. Configure URLs in checkout notes; we verify tap zones before print.',
    collectionId: 'nfc-smart',
    collectionLabel: 'NFC / Smart Business Cards',
    priceFromCents: 14900,
    currency: 'USD',
    materialLabel: 'NFC + 32pt stock',
    images: [
      img('photo-1512941937669-90a1b58e7e9c'),
      img('photo-1556656793-08538906a9f8'),
      img('photo-1551434678-e076c223a692'),
    ],
    features: [
      'Programmable NFC chip',
      'Tap-tested before ship',
      'Works with iPhone and Android',
      'Premium packaging',
    ],
    materials: ['32pt composite', 'Metal-core option'],
    finishes: ['Soft touch', 'Matte', 'Satin'],
    relatedIds: ['p-matte-black', 'p-transparent'],
    reviews: REVIEW_A,
    audiences: ['entrepreneur', 'corporate', 'individual'],
  },
  {
    id: 'p-spot-uv',
    slug: 'prism-spot',
    name: 'Prism Spot UV',
    tagline: 'Gloss highlights that catch the light',
    shortDescription:
      'Selective gloss on logos and patterns for depth you can feel and see.',
    description:
      'Prism Spot UV adds sculptural gloss exactly where you want attention. Pair with matte laminate for maximum pop. Great for logos, monograms, and geometric patterns.',
    collectionId: 'spot-uv',
    collectionLabel: 'Spot UV Business Cards',
    priceFromCents: 9400,
    currency: 'USD',
    materialLabel: 'Matte + spot gloss',
    images: [
      img('photo-1558618666-fcd25c85cd64'),
      img('photo-1586281380349-632531db7ed4'),
      img('photo-1556742502-ec7c0e9f34b1'),
    ],
    features: [
      'Tight mask registration',
      'Logo-first UV layouts',
      'Matte/gloss contrast',
      'Photography-friendly finish',
    ],
    materials: ['Bright white', 'Soft-touch black', 'Navy'],
    finishes: ['Spot UV', 'Soft touch + UV', 'Matte'],
    relatedIds: ['p-gold-foil', 'p-creative'],
    reviews: REVIEW_A,
    audiences: ['corporate', 'entrepreneur'],
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function getRelatedProducts(product: Product): Product[] {
  return product.relatedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
}
