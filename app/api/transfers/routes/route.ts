import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const routes = await prisma.transferRoute.findMany({
    where: { isActive: true },
    include: {
      pricing: true,
    },
    orderBy: { name: "asc" },
  })

  return NextResponse.json(routes)
}



