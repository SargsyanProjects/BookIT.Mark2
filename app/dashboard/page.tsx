import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { formatDate, formatCurrency, formatDateTime } from "@/lib/utils"
import { headers } from "next/headers"
import { cookies } from "next/headers"
import CancelOrderButton from "@/components/dashboard/CancelOrderButton"
import { prisma } from "@/lib/prisma"

async function getUserOrders(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      tourItems: {
        include: { tour: true },
      },
      transferItems: {
        include: { route: true },
      },
      driver: {
        include: {
          user: {
            select: { firstName: true, lastName: true, phone: true },
          },
          vehicle: true,
        },
      },
      statusHistory: {
        orderBy: { createdAt: "desc" },
      },
    },
    orderBy: { createdAt: "desc" },
  })
}

export default async function DashboardPage() {
  const headersList = await headers()
  const cookieStore = await cookies()
  
  // Create a request-like object for getCurrentUser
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
  
  if (!user || user.role !== "USER") {
    redirect("/login")
  }

  const orders = await getUserOrders(user.userId)

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: "bg-yellow-100 text-yellow-800",
      CONFIRMED: "bg-blue-100 text-blue-800",
      ASSIGNED: "bg-purple-100 text-purple-800",
      IN_PROGRESS: "bg-orange-100 text-orange-800",
      COMPLETED: "bg-green-100 text-green-800",
      CANCELED: "bg-red-100 text-red-800",
    }
    return colors[status] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="container py-8 sm:py-12 md:py-16 px-4">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">My Dashboard</h1>
        <p className="text-muted-foreground text-sm sm:text-base">Manage your bookings and orders</p>
      </div>

      {orders.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground mb-4">
              You don&apos;t have any bookings yet
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link href="/tours" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto">Browse Tours</Button>
              </Link>
              <Link href="/transfers" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto">Book Transfer</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <CardTitle className="text-lg sm:text-xl">
                    Order #{order.id.slice(0, 8)}
                    <span
                      className={`ml-2 sm:ml-3 px-2 py-1 text-xs rounded-full ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status.replace("_", " ")}
                    </span>
                  </CardTitle>
                  <div className="text-left sm:text-right">
                    <p className="text-xl sm:text-2xl font-bold text-primary">
                      {formatCurrency(order.totalAmount)}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.type === "TOUR" && order.tourItems.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2">Tour Booking</h4>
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
                      <h4 className="font-semibold mb-2">Transfer Booking</h4>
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
                        </div>
                      ))}
                    </div>
                  )}

                  {order.driver && (
                    <div className="p-4 bg-muted rounded-lg">
                      <h4 className="font-semibold mb-2">Driver Information</h4>
                      <p className="text-muted-foreground">
                        {order.driver.user.firstName} {order.driver.user.lastName}
                      </p>
                      {order.driver.user.phone && (
                        <p className="text-muted-foreground">
                          Phone: {order.driver.user.phone}
                        </p>
                      )}
                      {order.driver.vehicle && (
                        <p className="text-muted-foreground">
                          Vehicle: {order.driver.vehicle.make} {order.driver.vehicle.model} ({order.driver.vehicle.licensePlate})
                        </p>
                      )}
                    </div>
                  )}

                  <div>
                    <h4 className="font-semibold mb-2">Status Timeline</h4>
                    <div className="space-y-2">
                      {order.statusHistory.slice(0, 5).map((history) => (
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
                            {history.notes && (
                              <p className="text-muted-foreground text-xs">
                                {history.notes}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {order.status !== "COMPLETED" && order.status !== "CANCELED" && (
                    <div className="pt-4 border-t">
                      <CancelOrderButton orderId={order.id} />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

