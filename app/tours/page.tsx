import ToursPageContent from "@/components/pages/ToursPageContent"
import { prisma } from "@/lib/prisma"

async function getTours() {
  return prisma.tour.findMany({
    where: { isActive: true },
    include: {
      locations: {
        include: { location: true },
        orderBy: { order: "asc" },
      },
    },
    orderBy: { createdAt: "desc" },
  })
}

export default async function ToursPage() {
  const tours = await getTours()
  return <ToursPageContent tours={tours} />
}



