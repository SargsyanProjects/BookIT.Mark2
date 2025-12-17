"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { OrderStatus } from "@prisma/client"
import LoadingSpinner from "@/components/ui/loading-spinner"

export default function OrderStatusUpdate({
  orderId,
  currentStatus,
}: {
  orderId: string
  currentStatus: OrderStatus
}) {
  const router = useRouter()
  const [status, setStatus] = useState(currentStatus)
  const [loading, setLoading] = useState(false)

  const updateStatus = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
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
      <Select value={status} onValueChange={(v) => setStatus(v as OrderStatus)}>
        <SelectTrigger className="w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="PENDING">PENDING</SelectItem>
          <SelectItem value="CONFIRMED">CONFIRMED</SelectItem>
          <SelectItem value="ASSIGNED">ASSIGNED</SelectItem>
          <SelectItem value="IN_PROGRESS">IN_PROGRESS</SelectItem>
          <SelectItem value="COMPLETED">COMPLETED</SelectItem>
          <SelectItem value="CANCELED">CANCELED</SelectItem>
        </SelectContent>
      </Select>
      <Button onClick={updateStatus} disabled={loading || status === currentStatus} size="sm">
        {loading ? (
          <span className="flex items-center gap-2">
            <LoadingSpinner size="sm" />
            Updating...
          </span>
        ) : (
          "Update"
        )}
      </Button>
    </div>
  )
}



