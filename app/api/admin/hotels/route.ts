import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { hotelCreateSchema } from "@/lib/validations"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth(request, ["ADMIN"])
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const hotels = await prisma.hotel.findMany({
      orderBy: { name: "asc" },
    })

    return NextResponse.json(hotels)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch hotels" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request, ["ADMIN"])
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validated = hotelCreateSchema.parse(body)

    const hotel = await prisma.hotel.create({
      data: validated,
    })

    return NextResponse.json(hotel, { status: 201 })
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error.message || "Failed to create hotel" },
      { status: 500 }
    )
  }
}



