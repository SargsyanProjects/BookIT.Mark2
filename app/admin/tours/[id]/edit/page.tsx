import { redirect } from "next/navigation"
import TourForm from "@/components/admin/TourForm"
import { prisma } from "@/lib/prisma"

async function getTour(id: string) {
  return prisma.tour.findUnique({
    where: { id },
    include: {
      locations: {
        include: { location: true },
        orderBy: { order: "asc" },
      },
    },
  })
}

async function getLocations() {
  return prisma.location.findMany({
    orderBy: { name: "asc" },
  })
}

export default async function EditTourPage({
  params,
}: {
  params: { id: string }
}) {
  const tour = await getTour(params.id)
  const locations = await getLocations()

  if (!tour) {
    redirect("/admin/tours")
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Edit Tour</h2>
        <p className="text-muted-foreground">Update tour information</p>
      </div>

      <TourForm tour={tour} locations={locations} />
    </div>
  )
}

