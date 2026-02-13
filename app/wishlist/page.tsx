"use client"

import { useWishlist } from "@/context/WishlistContext"
import Image from "next/image"
import Link from "next/link"
import WishlistHeart from "@/components/WishlistHeart"

export default function WishlistPage() {
  const { wishlist } = useWishlist()

  return (
    <section className="max-w-7xl mx-auto px-6 py-32">
      <h1 className="text-3xl tracking-widest mb-14">MY WISHLIST</h1>

      {wishlist.length === 0 ? (
        <p className="text-white/60">Your wishlist is empty.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-16">
          {wishlist.map((item) => (
            <div key={item.id} className="group">
              <div className="relative h-[380px] overflow-hidden rounded-xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />

                <div className="absolute top-4 right-4">
                  <WishlistHeart product={item} />
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="tracking-widest text-sm mb-4">
                  {item.title}
                </p>

                <Link href={`/products/${item.id}`}>
                  <button className="border px-8 py-3 tracking-widest text-xs hover:border-[#d4af37] transition">
                    BUY NOW
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
