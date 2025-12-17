import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatDate, formatCurrency } from "@/lib/utils"
import OrderAssignDialog from "@/components/admin/OrderAssignDialog"
import OrderStatusUpdate from "@/components/admin/OrderStatusUpdate"
import { prisma } from "@/lib/prisma"

async function getOrders() {
  return prisma.order.findMany({
    include: {
      user: {
        select: { firstName: true, lastName: true, email: true, phone: true },
      },
      driver: {
        include: {
          user: {
            select: { firstName: true, lastName: true },
          },
        },
      },
      tourItems: {
        include: { tour: true },
      },
      transferItems: {
        include: { route: true },
      },
      statusHistory: {
        orderBy: { createdAt: "desc" },
        take: 3,
      },
    },
    orderBy: { createdAt: "desc" },
  })
}

async function getDrivers() {
  return prisma.driverProfile.findMany({
    include: {
      user: {
        select: { firstName: true, lastName: true },
      },
      vehicle: true,
    },
  })
}

export default async function AdminOrdersPage() {
  const orders = await getOrders()
  const drivers = await getDrivers()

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
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold">Orders Management</h2>
        <p className="text-sm sm:text-base text-muted-foreground">Manage all customer orders</p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order.id}>
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-semibold">
                    Order #{order.id.slice(0, 8)}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    {order.user.firstName} {order.user.lastName} ({order.user.email})
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{formatDate(order.createdAt)}</p>
                </div>
                <div className="text-left sm:text-right w-full sm:w-auto">
                  <span
                    className={`px-3 py-1 text-xs sm:text-sm rounded-full ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status.replace("_", " ")}
                  </span>
                  <p className="text-xl sm:text-2xl font-bold text-primary mt-2">
                    {formatCurrency(order.totalAmount)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <h4 className="font-semibold mb-2">Order Details</h4>
                  <p className="text-sm text-muted-foreground">
                    Type: {order.type}
                  </p>
                  {order.tourItems.length > 0 && (
                    <div className="mt-2">
                      {order.tourItems.map((item) => (
                        <p key={item.id} className="text-sm">
                          {item.tour.name} ({item.quantity}x)
                        </p>
                      ))}
                    </div>
                  )}
                  {order.transferItems.length > 0 && (
                    <div className="mt-2">
                      {order.transferItems.map((item) => (
                        <p key={item.id} className="text-sm">
                          {item.route.fromLocation} → {item.route.toLocation}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Driver</h4>
                  {order.driver ? (
                    <p className="text-sm">
                      {order.driver.user.firstName} {order.driver.user.lastName}
                    </p>
                  ) : (
                    <OrderAssignDialog orderId={order.id} drivers={drivers} />
                  )}
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <OrderStatusUpdate orderId={order.id} currentStatus={order.status} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}



