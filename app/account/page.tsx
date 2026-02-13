"use client"

import { useWishlist } from "@/context/WishlistContext"
import { useEffect, useState } from "react"
import Image from "next/image"
import { useAuth } from "@/context/AuthContext"
import { supabase } from "@/lib/supabase"
import { Upload, Heart, Package } from "lucide-react"
import { useRouter } from "next/navigation"

export default function AccountPage() {
  const router = useRouter()
  const { user, updateProfile } = useAuth()
  const { wishlist, toggleWishlist, isInWishlist } = useWishlist()

  const [isTransitioning, setIsTransitioning] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [dob, setDob] = useState("")

  useEffect(() => {
    if (user) {
      setFirstName(user.first_name ?? "")
      setLastName(user.last_name ?? "")
      setDob(user.dob ?? "")
      setAvatarUrl(user.avatar_url ?? null)
    }
  }, [user])

  if (!user) return null

  const uploadAvatar = async (file: File) => {
    try {
      setUploading(true)

      const ext = file.name.split(".").pop()
      const path = `${user.id}.${ext}`

      const { error } = await supabase.storage
        .from("avatars")
        .upload(path, file, { upsert: true })

      if (error) throw error

      const { data } = supabase.storage.from("avatars").getPublicUrl(path)
      const url = `${data.publicUrl}?t=${Date.now()}`

      await updateProfile({ avatar_url: url })
      setAvatarUrl(url)
    } catch (e: any) {
      console.error("Avatar upload failed:", e.message)
    } finally {
      setUploading(false)
    }
  }

  const handleSave = async () => {
    await updateProfile({
      first_name: firstName,
      last_name: lastName,
      dob: dob === "" ? null : dob,
    })
    setEditMode(false)
  }

  const previewWishlist = wishlist.slice(0, 3)

  return (
    <section className="max-w-5xl mx-auto px-6 py-28 space-y-16">
      <div className="flex items-center gap-6">
        <div className="relative group">
          <Image
            src={avatarUrl || "/avatar-placeholder.png"}
            alt="avatar"
            width={88}
            height={88}
            className={`rounded-full object-cover ${
              uploading ? "opacity-50" : ""
            }`}
          />

          {editMode && (
            <label className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full opacity-0 group-hover:opacity-100 cursor-pointer">
              <Upload size={20} />
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={(e) =>
                  e.target.files && uploadAvatar(e.target.files[0])
                }
              />
            </label>
          )}
        </div>

        <div>
          <h1 className="text-xl tracking-widest">
            {firstName} {lastName}
          </h1>
          <p className="text-white/60 text-sm">{user.email}</p>
        </div>
      </div>

      <div className="border border-white/10 rounded-xl p-8">
        <div className="flex justify-between mb-6">
          <h2 className="tracking-[0.3em] text-sm">MY INFO</h2>

          {!editMode && (
            <button
              onClick={() => setEditMode(true)}
              className="text-white/60"
            >
              Edit
            </button>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Field
            label="First Name"
            value={firstName}
            editMode={editMode}
            onChange={setFirstName}
          />
          <Field
            label="Last Name"
            value={lastName}
            editMode={editMode}
            onChange={setLastName}
          />

          <div>
            <label className="text-white/60 text-xs">Email</label>
            <p className="mt-1">{user.email}</p>
          </div>

          <div>
            <label className="text-white/60 text-xs">Date of Birth</label>
            {editMode ? (
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full bg-black border border-white/20 px-4 py-2 rounded"
              />
            ) : (
              <p className="mt-1">{dob || "—"}</p>
            )}
          </div>
        </div>

        {editMode && (
          <div className="flex gap-4 mt-8">
            <button onClick={handleSave} className="border px-6 py-2">
              Save Changes
            </button>
            <button
              onClick={() => setEditMode(false)}
              className="text-white/60"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="tracking-[0.3em] text-sm">WISHLIST</h2>

          {wishlist.length > 0 && (
            <button
              onClick={() => router.push("/wishlist")}
              className="text-sm text-white/60 hover:text-white transition"
            >
              View Wishlist →
            </button>
          )}
        </div>

        {wishlist.length === 0 ? (
          <p className="text-white/60 text-sm">Your wishlist is empty.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {previewWishlist.map((item) => (
              <div
                key={item.id}
                className="border border-white/10 rounded-lg p-4 space-y-3"
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-36 object-cover rounded"
                  />

                  <button
                    onClick={() => toggleWishlist(item)}
                    className="absolute top-2 right-2"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isInWishlist(item.id)
                          ? "fill-red-500 stroke-red-500"
                          : "stroke-white"
                      }`}
                    />
                  </button>
                </div>

                <p className="text-sm line-clamp-2">{item.title}</p>

                <button
                  onClick={() => router.push(`/products/${item.id}`)}
                  className="w-full border border-white/20 py-1.5 text-xs hover:bg-white hover:text-black transition"
                >
                  Buy Now
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div
        onClick={() => {
          setIsTransitioning(true)
          setTimeout(() => router.push("/orders"), 400)
        }}
        className="border border-white/10 rounded-xl p-6 cursor-pointer hover:border-white/30 transition group"
      >
        <div className="flex items-center gap-3">
          <h2 className="tracking-[0.3em] text-sm">MY ORDERS</h2>
          <Package size={18} className="opacity-70 group-hover:opacity-100" />
        </div>

        <p className="text-white/50 text-sm mt-3">
          Track your past and ongoing orders
        </p>
      </div>

      {isTransitioning && (
        <div className="fixed inset-0 bg-black z-50 transition-opacity duration-300" />
      )}
    </section>
  )
}

function Field({
  label,
  value,
  editMode,
  onChange,
}: {
  label: string
  value: string
  editMode: boolean
  onChange: (v: string) => void
}) {
  return (
    <div>
      <label className="text-white/60 text-xs">{label}</label>
      {editMode ? (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-black border border-white/20 px-4 py-2 rounded"
        />
      ) : (
        <p className="mt-1">{value || "—"}</p>
      )}
    </div>
  )
}