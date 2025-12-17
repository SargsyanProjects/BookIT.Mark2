import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { hotelUpdateSchema } from "@/lib/validations"
import { prisma } from "@/lib/prisma"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const hotel = await prisma.hotel.findUnique({
      where: { id: params.id },
    })

    if (!hotel) {
      return NextResponse.json({ error: "Hotel not found" }, { status: 404 })
    }

    return NextResponse.json(hotel)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch hotel" },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth(request, ["ADMIN"])
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validated = hotelUpdateSchema.parse(body)

    const updatedHotel = await prisma.hotel.update({
      where: { id: params.id },
      data: validated,
    })

    return NextResponse.json(updatedHotel)
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error.message || "Failed to update hotel" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth(request, ["ADMIN"])
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await prisma.hotel.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: "Hotel deleted" }, { status: 200 })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to delete hotel" },
      { status: 500 }
    )
  }
}



