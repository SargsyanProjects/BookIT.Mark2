import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { transitionOrderStatus } from "@/lib/order-service"
import { prisma } from "@/lib/prisma"

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth(request, ["ADMIN"])
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { driverId } = body

    const order = await prisma.order.findUnique({
      where: { id: params.id },
    })

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    if (driverId) {
      const driver = await prisma.driverProfile.findUnique({
        where: { id: driverId },
      })

      if (!driver) {
        return NextResponse.json({ error: "Driver not found" }, { status: 404 })
      }
    }

    const updatedOrder = await prisma.order.update({
      where: { id: params.id },
      data: { driverId: driverId || null },
    })

    if (driverId && order.status === "CONFIRMED") {
      await transitionOrderStatus({
        orderId: params.id,
        newStatus: "ASSIGNED",
        actorId: user.userId,
        actorRole: user.role,
        notes: `Assigned to driver ${driverId}`,
      })
    }

    return NextResponse.json(updatedOrder)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Assignment failed" },
      { status: 500 }
    )
  }
}



