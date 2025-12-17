import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { tourBookingSchema } from "@/lib/validations"
import { transitionOrderStatus } from "@/lib/order-service"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request, ["USER"])
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validated = tourBookingSchema.parse(body)

    const tour = await prisma.tour.findUnique({
      where: { id: validated.tourId },
    })

    if (!tour || !tour.isActive) {
      return NextResponse.json({ error: "Tour not found" }, { status: 404 })
    }

    const startDate = new Date(validated.startDate)
    const endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + tour.duration)

    const totalAmount = tour.price * validated.quantity

    const order = await prisma.order.create({
      data: {
        userId: user.userId,
        type: "TOUR",
        status: "PENDING",
        totalAmount,
        tourItems: {
          create: {
            tourId: tour.id,
            quantity: validated.quantity,
            price: tour.price,
            startDate,
            endDate,
          },
        },
      },
    })

    await prisma.orderStatusHistory.create({
      data: {
        orderId: order.id,
        status: "PENDING",
        changedBy: user.userId,
        notes: "Order created",
      },
    })

    // Auto-confirm
    await transitionOrderStatus({
      orderId: order.id,
      newStatus: "CONFIRMED",
      actorId: "SYSTEM",
      actorRole: "ADMIN",
      notes: "Auto-confirmed",
    })

    return NextResponse.json({ orderId: order.id })
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error.message || "Booking failed" },
      { status: 500 }
    )
  }
}



