import { notFound } from "next/navigation"
import TourDetailPageContent from "@/components/pages/TourDetailPageContent"
import { prisma } from "@/lib/prisma"

async function getTour(slug: string) {
  return prisma.tour.findUnique({
    where: { slug },
    include: {
      locations: {
        include: { location: true },
        orderBy: { order: "asc" },
      },
    },
  })
}

export default async function TourDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const tour = await getTour(params.slug)

  if (!tour || !tour.isActive) {
    notFound()
  }

  return <TourDetailPageContent tour={tour} />
}



