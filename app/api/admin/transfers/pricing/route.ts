import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { transferPricingUpdateSchema } from "@/lib/validations"
import { prisma } from "@/lib/prisma"

export async function PATCH(request: NextRequest) {
  try {
    const user = await requireAuth(request, ["ADMIN"])
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validated = transferPricingUpdateSchema.parse(body)

    // Delete existing pricing
    await prisma.vehicleTypePricing.deleteMany({
      where: { routeId: validated.routeId },
    })

    // Create new pricing
    const pricing = await prisma.vehicleTypePricing.createMany({
      data: validated.pricing.map((p) => ({
        routeId: validated.routeId,
        vehicleType: p.vehicleType,
        price: p.price,
      })),
    })

    const updatedRoute = await prisma.transferRoute.findUnique({
      where: { id: validated.routeId },
      include: { pricing: true },
    })

    return NextResponse.json(updatedRoute)
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error.message || "Failed to update pricing" },
      { status: 500 }
    )
  }
}



