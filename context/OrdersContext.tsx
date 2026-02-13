"use client"

import { createContext, useContext, useState } from "react"
import { v4 as uuid } from "uuid"

export type OrderStatus =
  | "PAID"
  | "SHIPPED"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"

export type Order = {
  id: string
  productId: string
  title: string
  image: string
  price: number
  size: string
  paymentId: string
  status: OrderStatus
  trackingStatus: string
  createdAt: string
}

type OrdersContextType = {
  orders: Order[]
  createOrder: (
    order: Omit<Order, "id" | "createdAt">
  ) => void
}

const OrdersContext = createContext<OrdersContextType | null>(
  null
)

export function OrdersProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [orders, setOrders] = useState<Order[]>([])

  const createOrder = (
    order: Omit<Order, "id" | "createdAt">
  ) => {
    setOrders((prev) => [
      {
        id: uuid(),
        createdAt: new Date().toISOString(),
        ...order,
      },
      ...prev,
    ])
  }

  return (
    <OrdersContext.Provider value={{ orders, createOrder }}>
      {children}
    </OrdersContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrdersContext)
  if (!context) {
    throw new Error(
      "useOrders must be used inside OrdersProvider"
    )
  }
  return context
}
