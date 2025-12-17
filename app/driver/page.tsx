import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatDate, formatCurrency, formatDateTime } from "@/lib/utils"
import { headers } from "next/headers"
import { cookies } from "next/headers"
import OrderStatusUpdate from "@/components/driver/OrderStatusUpdate"
import AvailabilityToggle from "@/components/driver/AvailabilityToggle"
import { prisma } from "@/lib/prisma"

async function getDriverOrders(driverId: string) {
  return prisma.order.findMany({
    where: {
      driverId,
      status: {
        in: ["ASSIGNED", "IN_PROGRESS"],
      },
    },
    include: {
      user: {
        select: { firstName: true, lastName: true, email: true, phone: true },
      },
      tourItems: {
        include: { tour: true },
      },
      transferItems: {
        include: { route: true },
      },
      statusHistory: {
        orderBy: { createdAt: "desc" },
        take: 5,
      },
    },
    orderBy: { createdAt: "desc" },
  })
}

async function getDriverProfile(userId: string) {
  return prisma.driverProfile.findUnique({
    where: { userId },
    include: {
      vehicle: true,
      user: {
        select: { firstName: true, lastName: true, email: true },
      },
    },
  })
}

export default async function DriverPage() {
  const headersList = await headers()
  const cookieStore = await cookies()
  
  const request = {
    headers: headersList,
    cookies: cookieStore,
  } as any

  const token = cookieStore.get("token")?.value
  let user = null
  if (token) {
    const { verifyToken } = await import("@/lib/auth")
    user = verifyToken(token)
  }
  
  if (!user || user.role !== "DRIVER") {
    redirect("/login")
  }

  const driverProfile = await getDriverProfile(user.userId)
  
  if (!driverProfile) {
    return (
      <div className="container py-16">
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">
              Driver profile not found. Please contact administrator.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const orders = await getDriverOrders(driverProfile.id)

  return (
    <div className="container py-16">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Driver Portal</h1>
        <p className="text-muted-foreground">
          Welcome, {driverProfile.user.firstName} {driverProfile.user.lastName}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Availability</CardTitle>
          </CardHeader>
          <CardContent>
            <AvailabilityToggle
              driverId={driverProfile.id}
              isAvailable={driverProfile.isAvailable}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vehicle</CardTitle>
          </CardHeader>
          <CardContent>
            {driverProfile.vehicle ? (
              <div className="space-y-2">
                <p className="font-semibold">
                  {driverProfile.vehicle.make} {driverProfile.vehicle.model}
                </p>
                <p className="text-sm text-muted-foreground">
                  {driverProfile.vehicle.year} • {driverProfile.vehicle.color}
                </p>
                <p className="text-sm text-muted-foreground">
                  Plate: {driverProfile.vehicle.licensePlate}
                </p>
                <p className="text-sm text-muted-foreground">
                  Capacity: {driverProfile.vehicle.capacity} passengers
                </p>
              </div>
            ) : (
              <p className="text-muted-foreground">No vehicle assigned</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{orders.length}</p>
          </CardContent>
        </Card>
      </div>

      <div className="mb-4">
        <h2 className="text-2xl font-semibold">Assigned Orders</h2>
      </div>

      {orders.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">
              You don&apos;t have any assigned orders at the moment
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    Order #{order.id.slice(0, 8)}
                    <span
                      className={`ml-3 px-2 py-1 text-xs rounded-full ${
                        order.status === "ASSIGNED"
                          ? "bg-purple-100 text-purple-800"
                          : "bg-orange-100 text-orange-800"
                      }`}
                    >
                      {order.status.replace("_", " ")}
                    </span>
                  </CardTitle>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">
                      {formatCurrency(order.totalAmount)}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Customer Information</h4>
                    <p className="text-muted-foreground">
                      {order.user.firstName} {order.user.lastName}
                    </p>
                    <p className="text-muted-foreground">{order.user.email}</p>
                    {order.user.phone && (
                      <p className="text-muted-foreground">
                        Phone: {order.user.phone}
                      </p>
                    )}
                  </div>

                  {order.type === "TOUR" && order.tourItems.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2">Tour Details</h4>
                      {order.tourItems.map((item) => (
                        <div key={item.id} className="text-muted-foreground">
                          <p>
                            <strong>{item.tour.name}</strong>
                          </p>
                          <p>
                            {item.quantity} traveler{item.quantity > 1 ? "s" : ""} •{" "}
                            {formatDate(item.startDate)} - {formatDate(item.endDate)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {order.type === "TRANSFER" && order.transferItems.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2">Transfer Details</h4>
                      {order.transferItems.map((item) => (
                        <div key={item.id} className="text-muted-foreground">
                          <p>
                            <strong>
                              {item.route.fromLocation} → {item.route.toLocation}
                            </strong>
                          </p>
                          <p>
                            {item.vehicleType} • {formatDate(item.transferDate)} at{" "}
                            {new Date(item.pickupTime).toLocaleTimeString()}
                          </p>
                          {item.flightNumber && (
                            <p>Flight: {item.flightNumber}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div>
                    <h4 className="font-semibold mb-2">Status Timeline</h4>
                    <div className="space-y-2 mb-4">
                      {order.statusHistory.map((history) => (
                        <div
                          key={history.id}
                          className="flex items-start gap-3 text-sm"
                        >
                          <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                          <div>
                            <p className="font-medium">
                              {history.status.replace("_", " ")}
                            </p>
                            <p className="text-muted-foreground">
                              {formatDateTime(history.createdAt)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <OrderStatusUpdate order={order} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

