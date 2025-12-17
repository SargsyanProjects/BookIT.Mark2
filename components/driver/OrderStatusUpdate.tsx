"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { Order, OrderStatus } from "@prisma/client"
import LoadingSpinner from "@/components/ui/loading-spinner"

export default function OrderStatusUpdate({ order }: { order: any }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const updateStatus = async (newStatus: OrderStatus) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/orders/${order.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        router.refresh()
      } else {
        const error = await response.json()
        alert(error.error || "Failed to update status")
      }
    } catch (error) {
      alert("Failed to update status")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex gap-2">
      {order.status === "ASSIGNED" && (
        <Button
          onClick={() => updateStatus("IN_PROGRESS")}
          disabled={loading}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <LoadingSpinner size="sm" />
              Starting...
            </span>
          ) : (
            "Start Order"
          )}
        </Button>
      )}
      {order.status === "IN_PROGRESS" && (
        <Button
          onClick={() => updateStatus("COMPLETED")}
          disabled={loading}
          variant="default"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <LoadingSpinner size="sm" />
              Completing...
            </span>
          ) : (
            "Complete Order"
          )}
        </Button>
      )}
    </div>
  )
}



