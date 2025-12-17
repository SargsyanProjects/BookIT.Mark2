import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"
import AdminCharts from "@/components/admin/AdminCharts"
import { prisma } from "@/lib/prisma"

async function getDashboardStats() {
  const [
    totalOrders,
    totalRevenue,
    activeBookings,
    totalUsers,
    totalDrivers,
    totalTours,
  ] = await Promise.all([
    prisma.order.count(),
    prisma.order.aggregate({
      where: { status: { not: "CANCELED" } },
      _sum: { totalAmount: true },
    }),
    prisma.order.count({
      where: {
        status: {
          in: ["PENDING", "CONFIRMED", "ASSIGNED", "IN_PROGRESS"],
        },
      },
    }),
    prisma.user.count({ where: { role: "USER" } }),
    prisma.driverProfile.count(),
    prisma.tour.count({ where: { isActive: true } }),
  ])

  return {
    totalOrders,
    totalRevenue: totalRevenue._sum.totalAmount || 0,
    activeBookings,
    totalUsers,
    totalDrivers,
    totalTours,
  }
}

async function getRecentOrders() {
  return prisma.order.findMany({
    take: 5,
    include: {
      user: {
        select: { firstName: true, lastName: true, email: true },
      },
    },
    orderBy: { createdAt: "desc" },
  })
}

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats()
  const recentOrders = await getRecentOrders()

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold">Analytics Dashboard</h2>
        <p className="text-sm sm:text-base text-muted-foreground">
          Overview of your booking platform
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.totalOrders}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              {formatCurrency(stats.totalRevenue)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.activeBookings}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.totalUsers}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Drivers</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.totalDrivers}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Available Tours</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.totalTours}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AdminCharts />
        
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div>
                    <p className="font-semibold">
                      {order.user.firstName} {order.user.lastName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {order.type} • {order.status}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatCurrency(order.totalAmount)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}



