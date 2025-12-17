"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function updateOrderStatus(orderId: string, status: string) {
  const cookieStore = await cookies()
  const token = cookieStore.get("token")?.value

  if (!token) {
    redirect("/login")
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/orders/${orderId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: `token=${token}`,
      },
      body: JSON.stringify({ status }),
    }
  )

  if (!response.ok) {
    throw new Error("Failed to update order status")
  }
}



