import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { tourCreateSchema } from "@/lib/validations"
import { slugify } from "@/lib/utils"
import { prisma } from "@/lib/prisma"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth(request, ["ADMIN"])
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const tour = await prisma.tour.findUnique({
      where: { id: params.id },
      include: {
        locations: {
          include: { location: true },
          orderBy: { order: "asc" },
        },
      },
    })

    if (!tour) {
      return NextResponse.json({ error: "Tour not found" }, { status: 404 })
    }

    return NextResponse.json(tour)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch tour" },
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
    const validated = tourCreateSchema.parse(body)

    const existingTour = await prisma.tour.findUnique({
      where: { id: params.id },
    })

    if (!existingTour) {
      return NextResponse.json({ error: "Tour not found" }, { status: 404 })
    }

    // Generate slug from name
    const slug = slugify(validated.name)

    // Check if slug already exists (excluding current tour)
    if (slug !== existingTour.slug) {
      const slugExists = await prisma.tour.findUnique({
        where: { slug },
      })

      if (slugExists) {
        return NextResponse.json(
          { error: "A tour with this name already exists" },
          { status: 400 }
        )
      }
    }

    // Delete existing locations and create new ones
    await prisma.tourLocation.deleteMany({
      where: { tourId: params.id },
    })

    const tour = await prisma.tour.update({
      where: { id: params.id },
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
      include: {
        locations: {
          include: { location: true },
          orderBy: { order: "asc" },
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
      { error: error.message || "Failed to update tour" },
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

    const tour = await prisma.tour.findUnique({
      where: { id: params.id },
    })

    if (!tour) {
      return NextResponse.json({ error: "Tour not found" }, { status: 404 })
    }

    await prisma.tour.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to delete tour" },
      { status: 500 }
    )
  }
}

