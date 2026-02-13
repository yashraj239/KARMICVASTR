"use client"

import { createContext, useContext, useState } from "react"

export type WishlistItem = {
  id: string
  title: string
  image: string
  price?: number
}

type WishlistContextType = {
  wishlist: WishlistItem[]
  toggleWishlist: (item: WishlistItem) => void
  isInWishlist: (id: string) => boolean
}

const WishlistContext = createContext<WishlistContextType | null>(null)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([])

  const toggleWishlist = (item: WishlistItem) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === item.id)
      return exists
        ? prev.filter((p) => p.id !== item.id)
        : [...prev, item]
    })
  }

  const isInWishlist = (id: string) =>
    wishlist.some((p) => p.id === id)

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider")
  return ctx
}
