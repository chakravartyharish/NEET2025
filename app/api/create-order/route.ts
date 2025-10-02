import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { amount, currency } = await request.json()

    // Mock order creation - in production, this would call Razorpay API
    const mockOrder = {
      id: `order_${Date.now()}`,
      amount: amount,
      currency: currency || "INR",
      status: "created",
      created_at: new Date().toISOString(),
    }

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json({
      success: true,
      orderId: mockOrder.id,
      amount: mockOrder.amount,
      currency: mockOrder.currency,
      message: "Order created successfully",
    })
  } catch (error) {
    console.error("Order creation error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create order",
      },
      { status: 500 },
    )
  }
}
