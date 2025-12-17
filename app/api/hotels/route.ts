import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const hotels = await prisma.hotel.findMany({
      where: { isActive: true },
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



