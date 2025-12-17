import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { tourCreateSchema } from "@/lib/validations"
import { slugify } from "@/lib/utils"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request, ["ADMIN"])
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validated = tourCreateSchema.parse(body)

    // Generate slug from name
    const slug = slugify(validated.name)

    // Check if slug already exists
    const existingTour = await prisma.tour.findUnique({
      where: { slug },
    })

    if (existingTour) {
      return NextResponse.json(
        { error: "A tour with this name already exists" },
        { status: 400 }
      )
    }

    const tour = await prisma.tour.create({
      data: {
        slug,
        name: validated.name,
        nameEn: validated.nameEn,
        nameRu: validated.nameRu,
        description: validated.description,
        descriptionEn: validated.descriptionEn,
        descriptionRu: validated.descriptionRu,
        duration: validated.duration,
        price: validated.price,
        imageUrl: validated.imageUrl,
        isActive: validated.isActive,
        locations: {
          create: validated.locationIds.map((locationId, index) => ({
            locationId,
            order: index,
          })),
        },
      },
    })

    return NextResponse.json(tour)
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error.message || "Failed to create tour" },
      { status: 500 }
    )
  }
}

