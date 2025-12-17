"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"
import { formatCurrency, formatDate } from "@/lib/utils"
import LoadingSpinner from "@/components/ui/loading-spinner"

export default function OrderSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const orderId = searchParams.get("orderId")
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!orderId) {
      router.push("/")
      return
    }

    fetch(`/api/orders/${orderId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          router.push("/")
        } else {
          setOrder(data)
        }
      })
      .catch(() => router.push("/"))
      .finally(() => setLoading(false))
  }, [orderId, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!order) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <Card className="border-2 border-primary/20">
          <CardContent className="p-6 sm:p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">Order Confirmed!</h1>
              <p className="text-muted-foreground">
                Your booking has been successfully placed
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Order ID</p>
                    <p className="font-semibold">{order.id.slice(0, 12)}...</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm text-muted-foreground">Total Amount</p>
                    <p className="text-2xl font-bold text-primary">
                      {formatCurrency(order.totalAmount)}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Order Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="font-medium">{order.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <span className="font-medium capitalize">
                      {order.status.replace("_", " ")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="font-medium">{formatDate(order.createdAt)}</span>
                  </div>
                </div>
              </div>

              {order.tourItems && order.tourItems.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3">Tour Details</h3>
                  {order.tourItems.map((item: any) => (
                    <div key={item.id} className="bg-muted/30 p-3 rounded-lg">
                      <p className="font-medium">{item.tour.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {item.quantity} • {formatCurrency(item.price)} each
                      </p>
                      {item.startDate && (
                        <p className="text-sm text-muted-foreground">
                          Start: {formatDate(item.startDate)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {order.transferItems && order.transferItems.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3">Transfer Details</h3>
                  {order.transferItems.map((item: any) => (
                    <div key={item.id} className="bg-muted/30 p-3 rounded-lg">
                      <p className="font-medium">
                        {item.route.fromLocation} → {item.route.toLocation}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Vehicle: {item.vehicleType} • {formatCurrency(item.price)}
                      </p>
                      {item.transferDate && (
                        <p className="text-sm text-muted-foreground">
                          Date: {formatDate(item.transferDate)}
                        </p>
                      )}
                      {item.pickupTime && (
                        <p className="text-sm text-muted-foreground">
                          Pickup: {formatDate(item.pickupTime)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                <Button
                  onClick={() => router.push("/dashboard")}
                  className="flex-1"
                >
                  View My Orders
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/")}
                  className="flex-1"
                >
                  Back to Home
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


