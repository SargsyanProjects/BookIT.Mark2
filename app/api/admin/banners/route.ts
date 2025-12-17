import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { bannerCreateSchema } from "@/lib/validations"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request, ["ADMIN"])
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validated = bannerCreateSchema.parse(body)

    const banner = await prisma.banner.create({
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
      { error: error.message || "Failed to create banner" },
      { status: 500 }
    )
  }
}

