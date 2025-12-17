import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { orderStatusUpdateSchema } from "@/lib/validations"
import { transitionOrderStatus } from "@/lib/order-service"
import { OrderStatus } from "@prisma/client"

async function updateOrderStatus(
  request: NextRequest,
  params: { id: string }
) {
  try {
    const user = await requireAuth(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validated = orderStatusUpdateSchema.parse(body)

    const order = await transitionOrderStatus({
      orderId: params.id,
      newStatus: validated.status as OrderStatus,
      actorId: user.userId,
      actorRole: user.role,
      notes: validated.notes,
    })

    return NextResponse.json(order)
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error.message || "Update failed" },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return updateOrderStatus(request, params)
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return updateOrderStatus(request, params)
}

