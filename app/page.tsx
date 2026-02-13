"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import ProductsSection from "@/components/ProductsSection"

export default function Home() {
  const logoRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const quoteRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

    tl.fromTo(logoRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 })
      .fromTo(titleRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1 }, "-=0.4")
      .fromTo(quoteRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.3")
  }, [])

  return (
    <main className="bg-black text-white overflow-x-hidden">
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <div ref={logoRef} className="mb-10 opacity-0">
          <Image src="/logo.png" alt="Karmic Vastr Logo" width={140} height={140} priority />
        </div>

        <h1 ref={titleRef} className="text-4xl sm:text-5xl md:text-6xl tracking-[0.35em] mb-8 opacity-0">
          KARMIC-VASTR
        </h1>

        <p
          ref={quoteRef}
          className="max-w-xl text-xs sm:text-sm md:text-base tracking-widest text-white/70 opacity-0"
        >
          KARMIC-VASTR is not something that you wear — it’s something that wears you
        </p>
      </section>

      <ProductsSection />
    </main>
  )
}
