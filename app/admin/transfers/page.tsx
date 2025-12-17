import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/utils"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import TransferPricingEditor from "@/components/admin/TransferPricingEditor"

async function getRoutes() {
  return prisma.transferRoute.findMany({
    include: {
      pricing: {
        orderBy: { vehicleType: "asc" },
      },
      fromHotel: true,
      toHotel: true,
    },
    orderBy: { name: "asc" },
  })
}

export default async function AdminTransfersPage() {
  const routes = await getRoutes()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Transfers Management</h2>
          <p className="text-muted-foreground">Manage transfer routes and pricing</p>
        </div>
        <Link href="/admin/hotels">
          <Button variant="outline">Manage Hotels</Button>
        </Link>
      </div>

      <div className="space-y-4">
        {routes.map((route) => (
          <Card key={route.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{route.name}</h3>
                  <p className="text-muted-foreground">
                    {route.fromLocation} → {route.toLocation}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Distance: {route.distance} km • Duration: {route.duration} min
                  </p>
                  {route.isHotelRoute && (
                    <p className="text-xs text-blue-600 mt-1">Hotel Route</p>
                  )}
                </div>
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    route.isActive
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {route.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold">Pricing</h4>
                  <TransferPricingEditor route={route} />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {route.pricing.map((price) => (
                    <div
                      key={price.id}
                      className="p-2 bg-muted rounded text-sm"
                    >
                      <span className="font-semibold">{price.vehicleType}</span>
                      <span className="ml-2 text-primary">
                        {formatCurrency(price.price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}



