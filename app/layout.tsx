import "./globals.css"
import { WishlistProvider } from "@/context/WishlistContext"
import { CartProvider } from "@/context/CartContext"
import { AuthProvider } from "@/context/AuthContext"
import { OrdersProvider } from "@/context/OrdersContext"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Toaster } from "react-hot-toast"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <AuthProvider>
          <WishlistProvider>
            <CartProvider>
              <OrdersProvider>
                <Navbar />

                <Toaster
                  position="top-right"
                  toastOptions={{
                    style: {
                      background: "#000",
                      color: "#fff",
                      border: "1px solid rgba(255,255,255,0.15)",
                    },
                  }}
                />
                <Toaster position="bottom-center" />

                {children}

                <Footer />
              </OrdersProvider>
            </CartProvider>
          </WishlistProvider>
        </AuthProvider>

        {/* Razorpay Script */}
        <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
      </body>
    </html>
  )
}
