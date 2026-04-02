import type { Product } from './product'

export type Orientation = 'horizontal' | 'vertical'
export type CardSide = 'front' | 'back'

export interface CustomizerState {
  templateId: string
  fullName: string
  company: string
  jobTitle: string
  phone: string
  email: string
  website: string
  address: string
  linkedin: string
  instagram: string
  logoDataUrl: string | null
  activeSide: CardSide
  colorTheme: string
  typography: string
  layout: string
  orientation: Orientation
  finish: string
  paper: string
  quantity: number
}

export const defaultCustomizerState = (): CustomizerState => ({
  templateId: 'editorial',
  fullName: 'Alex Morgan',
  company: 'NextCard',
  jobTitle: 'Creative Director',
  phone: '+1 (555) 014-2200',
  email: 'hello@nextcard.cy',
  website: 'nextcard.cy',
  address: 'Brooklyn, NY',
  linkedin: '/in/yourname',
  instagram: '@yourbrand',
  logoDataUrl: null,
  activeSide: 'front',
  colorTheme: 'parchment',
  typography: 'display',
  layout: 'balanced',
  orientation: 'horizontal',
  finish: 'soft-touch',
  paper: '32pt-eggshell',
  quantity: 100,
})

export function seedCustomizerFromProduct(
  product: Product,
): Partial<CustomizerState> {
  return {
    templateId: product.collectionId === 'creative' ? 'bold' : 'editorial',
    quantity: 100,
  }
}
