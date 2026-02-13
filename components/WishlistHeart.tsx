"use client"

import { Heart } from "lucide-react"
import { useWishlist } from "@/context/WishlistContext"
import toast from "react-hot-toast"

type Product = {
  id: string
  title: string
  image: string
  price?: number
}

export default function WishlistHeart({ product }: { product: Product }) {
  const { toggleWishlist, isInWishlist } = useWishlist()
  const liked = isInWishlist(product.id)

  const handleClick = () => {
    toggleWishlist(product)

    toast.success(
      liked ? "Removed from wishlist" : "Added to wishlist",
      {
        id: product.id, // 🔥 prevents double toast
        duration: 2500,
      }
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Wishlist"
      className="cursor-pointer"
    >
      <Heart
        className={`w-5 h-5 transition ${
          liked
            ? "fill-red-500 stroke-red-500 scale-110"
            : "stroke-white hover:scale-110"
        }`}
      />
    </button>
  )
}
