import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { bannerCreateSchema } from "@/lib/validations"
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

    const banner = await prisma.banner.findUnique({
      where: { id: params.id },
    })

    if (!banner) {
      return NextResponse.json({ error: "Banner not found" }, { status: 404 })
    }

    return NextResponse.json(banner)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch banner" },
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
    const validated = bannerCreateSchema.parse(body)

    const existingBanner = await prisma.banner.findUnique({
      where: { id: params.id },
    })

    if (!existingBanner) {
      return NextResponse.json({ error: "Banner not found" }, { status: 404 })
    }

    const banner = await prisma.banner.update({
      where: { id: params.id },
      data: {
        title: validated.title,
        titleEn: validated.titleEn,
        titleRu: validated.titleRu,
        description: validated.description,
        descriptionEn: validated.descriptionEn,
        descriptionRu: validated.descriptionRu,
        imageUrl: validated.imageUrl,
        linkUrl: validated.linkUrl,
        isActive: validated.isActive,
        displayOrder: validated.displayOrder,
      },
    })

    return NextResponse.json(banner)
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error.message || "Failed to update banner" },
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

    const banner = await prisma.banner.findUnique({
      where: { id: params.id },
    })

    if (!banner) {
      return NextResponse.json({ error: "Banner not found" }, { status: 404 })
    }

    await prisma.banner.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to delete banner" },
      { status: 500 }
    )
  }
}

