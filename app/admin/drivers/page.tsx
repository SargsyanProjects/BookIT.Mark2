import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import DeleteDriverButton from "@/components/admin/DeleteDriverButton"
import { prisma } from "@/lib/prisma"

async function getDrivers() {
  return prisma.driverProfile.findMany({
    include: {
      user: {
        select: {
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
        },
      },
      vehicle: true,
      _count: {
        select: { orders: true },
      },
    },
    orderBy: { createdAt: "desc" },
  })
}

export default async function AdminDriversPage() {
  const drivers = await getDrivers()

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">Drivers Management</h2>
          <p className="text-sm sm:text-base text-muted-foreground">View and manage drivers</p>
        </div>
        <Link href="/admin/drivers/new">
          <Button className="w-full sm:w-auto">Add New Driver</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {drivers.map((driver) => (
          <Card key={driver.id}>
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-semibold">
                    {driver.user.firstName} {driver.user.lastName}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground">{driver.user.email}</p>
                  {driver.user.phone && (
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {driver.user.phone}
                    </p>
                  )}
                </div>
                <span
                  className={`px-3 py-1 text-xs sm:text-sm rounded-full ${
                    driver.isAvailable
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {driver.isAvailable ? "Available" : "Unavailable"}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs sm:text-sm font-semibold">License Number</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{driver.licenseNumber}</p>
                </div>

                {driver.vehicle ? (
                  <div>
                    <p className="text-xs sm:text-sm font-semibold">Vehicle</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {driver.vehicle.make} {driver.vehicle.model} ({driver.vehicle.year})
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Plate: {driver.vehicle.licensePlate} • Capacity: {driver.vehicle.capacity}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm text-muted-foreground">No vehicle assigned</p>
                )}

                <div>
                  <p className="text-xs sm:text-sm font-semibold">Total Orders</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{driver._count.orders}</p>
                </div>
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t">
                <Link href={`/admin/drivers/${driver.id}/edit`} className="flex-1 sm:flex-none">
                  <Button variant="outline" size="sm" className="w-full sm:w-auto">
                    Edit
                  </Button>
                </Link>
                <DeleteDriverButton driverId={driver.id} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}



