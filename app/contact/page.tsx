"use client"

import { useState } from "react"
import emailjs from "@emailjs/browser"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    emailjs
      .sendForm(
        "service_unl97wd",      // YOUR SERVICE ID
        "template_3zy4boy",     // YOUR TEMPLATE ID
        e.currentTarget,
        "5kCVkf2tOwxU1t6hD"     // YOUR PUBLIC KEY
      )
      .then(() => {
        setSubmitted(true)
        setLoading(false)
      })
      .catch((err: unknown) => {
        console.error("EmailJS error:", err)
        setLoading(false)
        alert("Message failed to send. Please try again.")
      })
  }

  return (
    <div className="min-h-screen px-6 py-32">
      {/* HEADER */}
      <div className="max-w-4xl mx-auto text-center mb-24 animate-fade-in">
        <h1 className="text-5xl tracking-[0.35em] uppercase mb-6">
          Contact Us
        </h1>

        <div className="w-32 h-[1px] bg-white mx-auto mb-6 animate-underline" />

        <p className="text-white/70 max-w-xl mx-auto leading-relaxed">
          Every connection carries energy.  
          Reach out — we’re here to align with your journey.
        </p>
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20">
        {/* LEFT */}
        <div className="space-y-10 animate-slide-left">
          <div>
            <h2 className="text-sm tracking-[0.3em] mb-4 text-white/60">
              BRAND
            </h2>
            <p className="text-lg">KARMIC-VASTR</p>
          </div>

          <div>
            <h2 className="text-sm tracking-[0.3em] mb-4 text-white/60">
              EMAIL
            </h2>
            <p className="text-lg">support@karmicvastr.com</p>
          </div>

          <div>
            <h2 className="text-sm tracking-[0.3em] mb-4 text-white/60">
              PHILOSOPHY
            </h2>
            <p className="text-white/70 leading-relaxed max-w-md">
              KARMIC-VASTR is not something you wear —  
              it’s something that wears you.
            </p>
          </div>
        </div>

        {/* FORM */}
        <div className="animate-slide-right">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              <input
                required
                name="user_name"
                placeholder="Your Name"
                className="w-full bg-transparent border-b border-white/30 py-4 focus:outline-none focus:border-white"
              />

              <input
                required
                type="email"
                name="user_email"
                placeholder="Your Email"
                className="w-full bg-transparent border-b border-white/30 py-4 focus:outline-none focus:border-white"
              />

              <textarea
                required
                name="message"
                placeholder="Your Message"
                rows={4}
                className="w-full bg-transparent border-b border-white/30 py-4 focus:outline-none focus:border-white resize-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="mt-10 px-14 py-4 border border-white tracking-[0.25em] hover:bg-white hover:text-black transition disabled:opacity-50"
              >
                {loading ? "SENDING..." : "SEND MESSAGE"}
              </button>
            </form>
          ) : (
            <div className="border border-white/30 p-12 text-center animate-fade-in">
              <p className="tracking-[0.3em] mb-4">
                MESSAGE SENT
              </p>
              <p className="text-white/70">
                We’ll respond with aligned energy 🤍
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
