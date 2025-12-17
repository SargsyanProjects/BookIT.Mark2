import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { formatCurrency } from "@/lib/utils"
import DeleteTourButton from "@/components/admin/DeleteTourButton"
import { prisma } from "@/lib/prisma"

async function getTours() {
  return prisma.tour.findMany({
    include: {
      locations: {
        include: { location: true },
        orderBy: { order: "asc" },
      },
    },
    orderBy: { createdAt: "desc" },
  })
}

export default async function AdminToursPage() {
  const tours = await getTours()

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">Tours Management</h2>
          <p className="text-sm sm:text-base text-muted-foreground">Manage tour packages</p>
        </div>
        <Link href="/admin/tours/new">
          <Button className="w-full sm:w-auto">Create New Tour</Button>
        </Link>
      </div>

      <div className="space-y-4">
        {tours.map((tour) => (
          <Card key={tour.id}>
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1 w-full">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-lg sm:text-xl font-semibold">{tour.name}</h3>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        tour.isActive
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {tour.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-muted-foreground mb-2 line-clamp-2">
                    {tour.description}
                  </p>
                  <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-muted-foreground">
                    <span>Duration: {tour.duration} days</span>
                    <span>Locations: {tour.locations.length}</span>
                    <span className="font-semibold text-primary">
                      {formatCurrency(tour.price)}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <Link href={`/admin/tours/${tour.id}/edit`} className="flex-1 sm:flex-none">
                    <Button variant="outline" size="sm" className="w-full sm:w-auto">
                      Edit
                    </Button>
                  </Link>
                  <DeleteTourButton tourId={tour.id} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}



