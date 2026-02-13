// app/cart/page.tsx
"use client"

import Image from "next/image"
import { useCart, CartItem } from "@/context/CartContext"
import { useAuth } from "@/context/AuthContext"
import toast from "react-hot-toast"

export default function CartPage() {
  const { items, removeFromCart } = useCart()
  const { user } = useAuth()

  const subtotal = items.reduce(
    (sum: number, item: CartItem) =>
      sum + item.price * item.quantity,
    0
  )

  const handleProceed = () => {
    if (!user) {
      toast.error("Please login to continue")
      return
    }

    if (items.length === 0) {
      toast.error("Your cart is empty")
      return
    }

    const orderData = {
      user_id: user.id,
      items,
      total_amount: subtotal,
    }

    console.log("ORDER READY:", orderData)
    toast.success("Order ready. Integrate Razorpay next.")
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
      <h1 className="text-3xl sm:text-4xl tracking-[0.35em] uppercase mb-12 sm:mb-16">
        Your Cart
      </h1>

      {items.length === 0 ? (
        <p className="text-white/60 tracking-widest">
          Your cart is empty
        </p>
      ) : (
        <>
          <div className="space-y-8 sm:space-y-10">
            {items.map((item: CartItem, index: number) => (
              <div
                key={`${item.slug}-${item.size}-${index}`}
                className="flex flex-col sm:flex-row gap-6 border-b border-white/10 pb-8"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={120}
                  height={160}
                  className="rounded-xl mx-auto sm:mx-0"
                />

                <div className="flex-1 text-center sm:text-left">
                  <h2 className="tracking-widest uppercase">
                    {item.name}
                  </h2>

                  <p className="text-white/60 mt-2">
                    Size: {item.size}
                  </p>

                  <p className="mt-4">
                    ₹ {item.price}
                  </p>
                </div>

                <button
                  onClick={() =>
                    removeFromCart(item.slug, item.size)
                  }
                  className="text-white/40 hover:text-white transition tracking-widest text-sm self-center sm:self-start"
                >
                  REMOVE
                </button>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="mt-16 sm:mt-20 flex flex-col sm:flex-row justify-between items-center gap-6 border-t border-white/10 pt-10">
            <p className="tracking-widest">
              SUBTOTAL
            </p>

            <p className="text-xl">
              ₹ {subtotal}
            </p>
          </div>

          <button
            onClick={handleProceed}
            className="mt-10 w-full sm:w-auto px-10 sm:px-16 py-4 border border-white tracking-[0.3em] hover:bg-white hover:text-black transition"
          >
            PROCEED TO PAY
          </button>
        </>
      )}
    </div>
  )
}
