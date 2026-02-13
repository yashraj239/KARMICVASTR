"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import WishlistHeart from "@/components/WishlistHeart"
import { useCart } from "@/context/CartContext"
import toast from "react-hot-toast"

const products = [
  {
    name: "MOKSH T-SHIRT",
    slug: "moksh",
    image: "/moksha.png",
    price: 1199,
    size: "M",
  },
  {
    name: "LIFE CONTROL",
    slug: "life-control",
    image: "/life-controla.png",
    price: 1099,
    size: "M",
  },
  {
    name: "MAHAVEER KARN",
    slug: "karn",
    image: "/karna.png",
    price: 999,
    size: "M",
  },
  {
    name: "DHARM YODHA GARUD",
    slug: "garud",
    image: "/garuda.png",
    price: 999,
    size: "M",
  },
  {
    name: "INDRAJEET",
    slug: "indrajeet",
    image: "/indrajeeta.png",
    price: 1099,
    size: "M",
  },
]

export default function ProductsSection() {
  const { addToCart } = useCart()

  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const underlineRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ScrollTrigger = require("gsap/ScrollTrigger").ScrollTrigger
    gsap.registerPlugin(ScrollTrigger)

    gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      },
    })
      .fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9 }
      )
      .fromTo(
        underlineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, transformOrigin: "left" },
        "-=0.4"
      )
      .fromTo(
        cardsRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, stagger: 0.18, duration: 1 },
        "-=0.2"
      )
  }, [])

  const handleAddToCart = (product: any) => {
    addToCart({
      slug: product.slug,
      name: product.name,
      image: product.image,
      price: product.price,
      size: product.size,
      quantity: 1,
    })

    toast.success("Added to cart")
  }

  return (
    <section ref={sectionRef} className="bg-black text-white py-40 px-6">
      {/* HEADING */}
      <div className="text-center mb-28">
        <h2
          ref={headingRef}
          className="text-4xl md:text-5xl tracking-[0.35em] opacity-0"
        >
          OUR COLLECTION
        </h2>

        <div className="flex justify-center mt-6">
          <div
            ref={underlineRef}
            className="h-[2px] w-[420px] bg-white scale-x-0"
          />
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-20">
        {products.map((product, index) => (
          <div
            key={product.slug}
           ref={(el) => {
  cardsRef.current[index] = el
}}

            className="opacity-0"
          >
            <div className="group h-[520px] flex flex-col border border-white/10 rounded-2xl overflow-hidden transition-all hover:-translate-y-4 hover:shadow-[0_30px_80px_rgba(255,255,255,0.15)]">
              {/* IMAGE */}
              <div className="relative h-[360px] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* INFO */}
              <div className="flex-1 px-6 py-6 flex flex-col justify-between text-center">
                <div>
                  <div className="flex justify-center items-center gap-3 mb-4">
                    <h3 className="text-sm tracking-[0.3em]">
                      {product.name}
                    </h3>

                    <WishlistHeart
                      product={{
                        id: product.slug,
                        title: product.name,
                        image: product.image,
                      }}
                    />
                  </div>

                  <p className="text-white/70 text-sm">
                    ₹ {product.price}
                  </p>
                </div>

                {/* ACTIONS */}
                <div className="flex flex-col gap-3 mt-6">
                  <Link href={`/products/${product.slug}`}>
                    <button className="w-full py-3 border border-white/40 tracking-widest text-sm hover:border-[#d4af37] transition">
                      BUY NOW
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
