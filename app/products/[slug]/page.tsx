"use client"

import { useParams, useRouter } from "next/navigation"
import { products } from "@/lib/products"
import { useState, useEffect, useRef } from "react"
import { useCart } from "@/context/CartContext"
import toast from "react-hot-toast"
import Image from "next/image"
import { motion } from "framer-motion"

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const router = useRouter()
  const product = products.find((p) => p.slug === slug)
  const { addToCart } = useCart()

  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [activeImage, setActiveImage] = useState(0)

  const autoScrollRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isPausedRef = useRef(false)

  const likeRef = useRef<HTMLDivElement>(null)
  const [showLike, setShowLike] = useState(false)

  if (!product) return <div className="p-10">Product not found</div>

  const relatedProducts = products.filter((p) => p.slug !== product.slug)

  /* ---------------- AUTO SCROLL ---------------- */
  const stopAutoScroll = () => {
    if (autoScrollRef.current) clearInterval(autoScrollRef.current)
  }

  const startAutoScroll = () => {
    stopAutoScroll()
    autoScrollRef.current = setInterval(() => {
      if (!isPausedRef.current) {
        setActiveImage((prev) =>
          prev === product.images.length - 1 ? 0 : prev + 1
        )
      }
    }, 3000)
  }

  const pauseAutoScroll = () => {
    isPausedRef.current = true
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current)

    pauseTimeoutRef.current = setTimeout(() => {
      isPausedRef.current = false
    }, 60000)
  }

  useEffect(() => {
    startAutoScroll()
    return stopAutoScroll
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* ---------------- INTERSECTION ---------------- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setShowLike(true),
      { threshold: 0.3 }
    )
    if (likeRef.current) observer.observe(likeRef.current)
    return () => observer.disconnect()
  }, [])

  /* ---------------- ADD TO CART ---------------- */
  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select size")
      return
    }

    addToCart({
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      size: selectedSize,
      price: product.price,
      quantity: 1,
    })

    toast.success("Added to cart")
  }

  /* ---------------- BUY NOW ---------------- */
  const handleBuyNow = () => {
    if (!selectedSize) {
      toast.error("Please select size")
      return
    }

    router.push(
      `/checkout?slug=${product.slug}&size=${selectedSize}`
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24 space-y-28">
      {/* PRODUCT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
        {/* CAROUSEL */}
        <div>
          <div className="relative aspect-square bg-black overflow-hidden">
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              className="object-contain"
            />

            {/* ARROWS */}
            <button
              onClick={() => {
                pauseAutoScroll()
                setActiveImage(
                  activeImage === 0
                    ? product.images.length - 1
                    : activeImage - 1
                )
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/70 px-4 py-2"
            >
              ‹
            </button>

            <button
              onClick={() => {
                pauseAutoScroll()
                setActiveImage(
                  activeImage === product.images.length - 1
                    ? 0
                    : activeImage + 1
                )
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/70 px-4 py-2"
            >
              ›
            </button>
          </div>

          {/* DOTS */}
          <div className="flex justify-center gap-2 mt-4">
            {product.images.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  pauseAutoScroll()
                  setActiveImage(i)
                }}
                className={`h-2 w-2 rounded-full ${
                  i === activeImage ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>

          {/* THUMBNAILS */}
          <div className="flex gap-3 mt-4 justify-center md:justify-start">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => {
                  pauseAutoScroll()
                  setActiveImage(i)
                }}
                className={`border ${
                  activeImage === i ? "border-white" : "border-gray-700"
                }`}
              >
                <Image src={img} alt="" width={70} height={70} />
              </button>
            ))}
          </div>
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-4xl font-bold">{product.name}</h1>
          <p className="text-gray-400 mt-4">{product.description}</p>
          <p className="text-2xl mt-6">₹{product.price}</p>

          {/* SIZE */}
          <div className="mt-10">
            <p className="mb-3">Select Size</p>
            <div className="flex gap-3 flex-wrap">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-2 border transition-all ${
                    selectedSize === size
                      ? "bg-white text-black scale-105"
                      : "border-gray-600 hover:border-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="mt-10 flex flex-col gap-4">
            <button
              onClick={handleAddToCart}
              className="w-full py-4 border border-white tracking-widest hover:bg-white hover:text-black transition-all"
            >
              ADD TO CART
            </button>

            <button
              onClick={handleBuyNow}
              className="w-full py-4 bg-white text-black tracking-widest hover:scale-[1.02] transition-all"
            >
              BUY NOW
            </button>
          </div>
        </div>
      </div>

      {/* YOU MAY ALSO LIKE */}
      <div ref={likeRef}>
        {showLike && (
          <>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl font-bold"
            >
              YOU MAY ALSO LIKE
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-16">
              {relatedProducts.map((p, i) => (
                <motion.div
                  key={p.slug}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -14, scale: 1.03 }}
                  className="border border-gray-800 rounded-xl overflow-hidden h-[420px] flex flex-col bg-black"
                >
                  <div className="relative h-[260px]">
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      className="object-contain"
                    />
                  </div>

                  <div className="p-5 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="tracking-widest uppercase">{p.name}</h3>
                      <p className="text-gray-400 mt-2">₹{p.price}</p>
                    </div>

                    <button
                      onClick={() => router.push(`/products/${p.slug}`)}
                      className="mt-6 py-3 border border-white hover:bg-white hover:text-black transition"
                    >
                      View Product
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
