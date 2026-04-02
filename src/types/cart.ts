import type { CustomizerState } from './customizer'

/** JSON-safe customization snapshot for cart / Stripe metadata */
export interface CustomizationSnapshot {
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
  hasLogo: boolean
  colorTheme: string
  typography: string
  layout: string
  orientation: string
  finish: string
  paper: string
}

export interface CartLineItem {
  id: string
  productId: string
  productSlug: string
  name: string
  quantity: number
  unitPriceCents: number
  customization?: CustomizationSnapshot
}

export function snapshotFromCustomizer(
  state: CustomizerState,
): CustomizationSnapshot {
  return {
    templateId: state.templateId,
    fullName: state.fullName,
    company: state.company,
    jobTitle: state.jobTitle,
    phone: state.phone,
    email: state.email,
    website: state.website,
    address: state.address,
    linkedin: state.linkedin,
    instagram: state.instagram,
    hasLogo: Boolean(state.logoDataUrl),
    colorTheme: state.colorTheme,
    typography: state.typography,
    layout: state.layout,
    orientation: state.orientation,
    finish: state.finish,
    paper: state.paper,
  }
}
