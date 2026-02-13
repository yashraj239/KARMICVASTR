"use client"

import { createContext, useContext, useState } from "react"

/* ---------- TYPES ---------- */
export type CartItem = {
  slug: string
  name: string
  image: string
  size: string
  price: number
  quantity: number
}

type CartContextType = {
  items: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (slug: string, size: string) => void
}

/* ---------- CONTEXT ---------- */
const CartContext = createContext<CartContextType | null>(null)

/* ---------- PROVIDER ---------- */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addToCart = (item: CartItem) => {
    setItems((prev) => [...prev, item])
  }

  const removeFromCart = (slug: string, size: string) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.slug === slug && item.size === size)
      )
    )
  }

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

/* ---------- HOOK ---------- */
export function useCart(): CartContextType {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used inside CartProvider")
  }
  return context
}
