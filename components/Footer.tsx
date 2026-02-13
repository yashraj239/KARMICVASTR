"use client"

import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-32">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-16">

        {/* BRAND */}
        <div className="space-y-6">
          <h3 className="tracking-[0.35em] text-lg">
            KARMIC-VASTR
          </h3>

          <p className="text-white/60 leading-relaxed max-w-sm">
            KARMIC-VASTR is not something you wear —  
            it’s something that wears you.
          </p>
        </div>

        {/* NAVIGATION */}
        <div className="space-y-6">
          <h4 className="tracking-[0.3em] text-sm text-white/60">
            NAVIGATION
          </h4>

          <ul className="space-y-4">
            <li>
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
            </li>

            <li>
              <Link href="/#collection" className="hover:text-white transition">
                Collection
              </Link>
            </li>

            <li>
              <Link href="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div className="space-y-6">
          <h4 className="tracking-[0.3em] text-sm text-white/60">
            CONNECT
          </h4>

          <ul className="space-y-4">
            <li>
              <a
                href="https://www.instagram.com/_the_karmic?igsh=d296cTU0bzZlZWF4"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Instagram
              </a>
            </li>

            <li>
              <a
                href="https://whatsapp.com/channel/0029VbBTMZ147Xe6VaFTqg3E"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                WhatsApp Channel
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* LEGAL LINKS */}
      <div className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-6 text-xs tracking-widest text-white/50">
          <Link href="/terms" className="hover:text-white transition">
            TERMS
          </Link>

          <Link href="/privacy" className="hover:text-white transition">
            PRIVACY
          </Link>

          <Link href="/refund" className="hover:text-white transition">
            REFUND
          </Link>

          <Link href="/shipping" className="hover:text-white transition">
            SHIPPING
          </Link>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10 py-6 text-center text-white/40 text-sm tracking-widest">
        © {new Date().getFullYear()} KARMIC-VASTR
      </div>
    </footer>
  )
}
