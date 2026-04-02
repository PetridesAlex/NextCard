import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { CartLineItem } from '@/types/cart'
import { CartContext } from '@/context/cart-context'

const STORAGE_KEY = 'nextcard-cart-v1'

function loadFromStorage(): CartLineItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartLineItem[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveToStorage(items: CartLineItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    /* ignore quota */
  }
}

function newLineId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLineItem[]>(() =>
    typeof window !== 'undefined' ? loadFromStorage() : [],
  )

  useEffect(() => {
    saveToStorage(items)
  }, [items])

  const subtotalCents = useMemo(
    () => items.reduce((s, i) => s + i.unitPriceCents * i.quantity, 0),
    [items],
  )

  const itemCount = useMemo(
    () => items.reduce((s, i) => s + i.quantity, 0),
    [items],
  )

  const addItem = useCallback(
    (item: Omit<CartLineItem, 'id'> & { id?: string }) => {
      const line: CartLineItem = {
        ...item,
        id: item.id ?? newLineId(),
      }
      setItems((prev) => [...prev, line])
    },
    [],
  )

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    if (quantity < 1) {
      setItems((prev) => prev.filter((i) => i.id !== lineId))
      return
    }
    setItems((prev) =>
      prev.map((i) => (i.id === lineId ? { ...i, quantity } : i)),
    )
  }, [])

  const removeItem = useCallback((lineId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== lineId))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotalCents,
      addItem,
      updateQuantity,
      removeItem,
      clear,
    }),
    [
      items,
      itemCount,
      subtotalCents,
      addItem,
      updateQuantity,
      removeItem,
      clear,
    ],
  )

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  )
}
