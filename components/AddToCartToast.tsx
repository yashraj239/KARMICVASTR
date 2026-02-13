"use client"

import Link from "next/link"

export default function AddToCartToast({
  show,
}: {
  show: boolean
}) {
  if (!show) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-black border border-white/30 px-6 py-4 flex items-center gap-6 z-50">
      <span className="text-sm tracking-widest">ADDED TO CART</span>
      <Link
        href="/cart"
        className="underline tracking-widest text-sm"
      >
        VIEW CART
      </Link>
    </div>
  )
}
