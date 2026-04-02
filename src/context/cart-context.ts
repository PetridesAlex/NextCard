import { createContext } from 'react'
import type { CartLineItem } from '@/types/cart'

export interface CartContextValue {
  items: CartLineItem[]
  itemCount: number
  subtotalCents: number
  addItem: (item: Omit<CartLineItem, 'id'> & { id?: string }) => void
  updateQuantity: (lineId: string, quantity: number) => void
  removeItem: (lineId: string) => void
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)
