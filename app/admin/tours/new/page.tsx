import TourForm from "@/components/admin/TourForm"
import { prisma } from "@/lib/prisma"

async function getLocations() {
  return prisma.location.findMany({
    orderBy: { name: "asc" },
  })
}

export default async function NewTourPage() {
  const locations = await getLocations()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Create New Tour</h2>
        <p className="text-muted-foreground">Add a new tour package</p>
      </div>

      <TourForm locations={locations} />
    </div>
  )
}

