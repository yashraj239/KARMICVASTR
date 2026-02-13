// components/Navbar.tsx
"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useRef, useEffect } from "react"
import { useAuth } from "@/context/AuthContext"

export default function Navbar() {
  const { user, logout } = useAuth()
  const [openProfile, setOpenProfile] = useState(false)
  const [openMobile, setOpenMobile] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)

  // close profile dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setOpenProfile(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* BRAND */}
        <Link
          href="/"
          className="tracking-[0.35em] text-sm uppercase"
        >
          KARMIC-VASTR
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-10 text-sm tracking-widest">
          <Link href="/">Home</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/cart">Cart</Link>

          {!user ? (
            <Link href="/login">Login</Link>
          ) : (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setOpenProfile((p) => !p)}
                className="flex items-center"
              >
                <Image
                  src={user.avatar_url || "/avatar-placeholder.png"}
                  alt="Profile"
                  width={36}
                  height={36}
                  className="rounded-full border border-white/20 hover:border-white transition"
                />
              </button>

              {openProfile && (
                <div className="absolute right-0 mt-4 w-48 bg-black border border-white/10 rounded-xl overflow-hidden">
                  <Link
                    href="/account"
                    className="block px-5 py-3 text-sm hover:bg-white/10 transition"
                    onClick={() => setOpenProfile(false)}
                  >
                    My Account
                  </Link>

                  <button
                    onClick={() => {
                      logout()
                      setOpenProfile(false)
                    }}
                    className="w-full text-left px-5 py-3 text-sm text-red-400 hover:bg-white/10 transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* MOBILE HAMBURGER */}
        <button
          onClick={() => setOpenMobile(true)}
          className="md:hidden flex flex-col gap-1.5"
        >
          <span className="w-6 h-[1px] bg-white" />
          <span className="w-6 h-[1px] bg-white" />
          <span className="w-6 h-[1px] bg-white" />
        </button>
      </div>

      {/* MOBILE MENU */}
      {openMobile && (
        <div className="fixed inset-0 bg-black z-50 flex">
          <div className="w-full p-6 flex flex-col">
            <div className="flex justify-between items-center mb-10">
              <span className="tracking-[0.35em] text-sm">
                KARMIC-VASTR
              </span>
              <button
                onClick={() => setOpenMobile(false)}
                className="text-2xl"
              >
                ×
              </button>
            </div>

            <div className="flex flex-col gap-6 text-lg tracking-widest">
              <Link
                href="/"
                onClick={() => setOpenMobile(false)}
              >
                Home
              </Link>
              <Link
                href="/contact"
                onClick={() => setOpenMobile(false)}
              >
                Contact
              </Link>
              <Link
                href="/cart"
                onClick={() => setOpenMobile(false)}
              >
                Cart
              </Link>

              {!user ? (
                <Link
                  href="/login"
                  onClick={() => setOpenMobile(false)}
                >
                  Login
                </Link>
              ) : (
                <>
                  <Link
                    href="/account"
                    onClick={() => setOpenMobile(false)}
                  >
                    My Account
                  </Link>
                  <button
                    onClick={() => {
                      logout()
                      setOpenMobile(false)
                    }}
                    className="text-left text-red-400"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
