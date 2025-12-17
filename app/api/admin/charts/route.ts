import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const orders = await prisma.order.findMany({
    where: {
      createdAt: {
        gte: thirtyDaysAgo,
      },
    },
    select: {
      createdAt: true,
      totalAmount: true,
    },
  })

  const dailyData: Record<string, { orders: number; revenue: number }> = {}

  orders.forEach((order) => {
    const date = order.createdAt.toISOString().split("T")[0]
    if (!dailyData[date]) {
      dailyData[date] = { orders: 0, revenue: 0 }
    }
    dailyData[date].orders += 1
    dailyData[date].revenue += order.totalAmount
  })

  const chartData = Object.entries(dailyData)
    .map(([date, data]) => ({
      date,
      orders: data.orders,
      revenue: Math.round(data.revenue),
    }))
    .sort((a, b) => a.date.localeCompare(b.date))

  return NextResponse.json(chartData)
}



