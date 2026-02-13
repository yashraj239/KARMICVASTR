import { NextResponse } from "next/server"
import Razorpay from "razorpay"

const razorpay = new Razorpay({
  key_id: process.env.rzp_test_S6Tgf95AUISn6z!,
  key_secret: process.env.KvbRbkac1E8UeXwFgW4FHA4n!,
})

export async function POST(req: Request) {
  try {
    const { amount } = await req.json()

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    })

    return NextResponse.json(order)
  } catch (error) {
    return NextResponse.json(
      { error: "Razorpay order failed" },
      { status: 500 }
    )
  }
}
