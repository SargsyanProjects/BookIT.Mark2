import HomePageContent from "@/components/pages/HomePageContent"
import { prisma } from "@/lib/prisma"

async function getFeaturedTours() {
  return prisma.tour.findMany({
    where: { isActive: true },
    take: 3,
    include: {
      locations: {
        include: { location: true },
        orderBy: { order: "asc" },
      },
    },
    orderBy: { createdAt: "desc" },
  })
}

async function getBanners() {
  return prisma.banner.findMany({
    where: { isActive: true },
    orderBy: { displayOrder: "asc" },
    take: 3,
  })
}

export default async function HomePage() {
  const tours = await getFeaturedTours()
  const banners = await getBanners()

  return <HomePageContent tours={tours} banners={banners} />
}



