/** Shop sidebar — “who this is for” so visitors self-identify */
export type ShopAudience = 'individual' | 'corporate' | 'entrepreneur'

export type CollectionId =
  | 'minimal'
  | 'luxury'
  | 'gold-foil'
  | 'matte-black'
  | 'corporate'
  | 'creative'
  | 'real-estate'
  | 'beauty-salon'
  | 'restaurant'
  | 'transparent'
  | 'nfc-smart'
  | 'spot-uv'

export interface Product {
  id: string
  slug: string
  name: string
  tagline: string
  shortDescription: string
  description: string
  collectionId: CollectionId
  collectionLabel: string
  /** Starting price in cents for base quantity tier */
  priceFromCents: number
  currency: string
  materialLabel: string
  images: string[]
  features: string[]
  materials: string[]
  finishes: string[]
  relatedIds: string[]
  reviews: { author: string; rating: number; text: string }[]
  /** Personas this design fits — used for shop filters */
  audiences: ShopAudience[]
}
