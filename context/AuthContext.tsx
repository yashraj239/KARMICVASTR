"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

/* ================= TYPES ================= */

export type User = {
  id: string
  email: string
  first_name?: string | null
  last_name?: string | null
  avatar_url?: string | null
  dob?: string | null
}

type UpdateProfileData = {
  first_name?: string
  last_name?: string
  dob?: string | null
  avatar_url?: string | null
}

type AuthContextType = {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (data: UpdateProfileData) => Promise<void>
}

/* ================= CONTEXT ================= */

const AuthContext = createContext<AuthContextType | null>(null)

/* ================= PROVIDER ================= */

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  /* ---------- Keep user logged in ---------- */
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) fetchProfile(data.session.user.id)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) fetchProfile(session.user.id)
      else setUser(null)
    })

    return () => subscription.unsubscribe()
  }, [])

  /* ---------- Fetch profile ---------- */
  const fetchProfile = async (id: string) => {
    const session = await supabase.auth.getSession()
    const authEmail = session.data.session?.user.email ?? ""

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", id)
      .single()

    if (error) {
      console.error(error.message)
      return
    }

    if (data) {
      setUser({
        id: data.id,
        email: authEmail, // ✅ ALWAYS FROM AUTH
        first_name: data.first_name,
        last_name: data.last_name,
        dob: data.dob,
        avatar_url: data.avatar_url,
      })
    }
  }

  /* ---------- Auth actions ---------- */
  const login = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) throw error
  }

  const register = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    })
    if (error) throw error
  }

  const logout = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  /* ---------- Update profile ---------- */
  const updateProfile = async (data: UpdateProfileData) => {
    if (!user) return

    const cleanData = {
      ...data,
      dob: data.dob === "" ? null : data.dob,
    }

    const { error } = await supabase
      .from("profiles")
      .update(cleanData)
      .eq("id", user.id)

    if (error) {
      console.error("Update profile failed:", error.message)
      throw error
    }

    // ✅ update local state
    setUser((prev) => (prev ? { ...prev, ...cleanData } : prev))
  }

  /* ================= PROVIDER VALUE ================= */

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

/* ================= HOOK ================= */

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider")
  }
  return ctx
}
