"use client"

import { useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"

export default function RegisterPage() {
  const { register } = useAuth()
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await register(email, password)
      toast.success("Account created successfully")
      router.push("/account")
    } catch (err: any) {
      toast.error(err.message || "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <form onSubmit={handleRegister} className="w-full max-w-md space-y-8">
        <h1 className="text-3xl tracking-[0.3em] text-center">REGISTER</h1>

        <input
          required
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-transparent border-b border-white/30 py-4 focus:outline-none"
        />

        <input
          required
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-transparent border-b border-white/30 py-4 focus:outline-none"
        />

        <button
          disabled={loading}
          className="w-full mt-6 px-12 py-4 border border-white tracking-[0.25em] hover:bg-white hover:text-black transition"
        >
          CREATE ACCOUNT
        </button>

        <p className="text-center text-white/60 text-sm">
          Already have an account?{" "}
          <a href="/login" className="underline">
            Login
          </a>
        </p>
      </form>
    </div>
  )
}
