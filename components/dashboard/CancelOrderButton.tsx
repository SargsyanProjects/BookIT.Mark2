"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import LoadingSpinner from "@/components/ui/loading-spinner"

export default function CancelOrderButton({ orderId }: { orderId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleCancel = async () => {
    if (!confirm("Are you sure you want to cancel this order?")) {
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "CANCELED" }),
      })

      if (response.ok) {
        router.refresh()
      } else {
        const data = await response.json()
        alert(data.error || "Failed to cancel order")
      }
    } catch (error) {
      alert("Failed to cancel order")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      onClick={handleCancel}
      variant="destructive"
      size="sm"
      disabled={loading}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <LoadingSpinner size="sm" />
          Canceling...
        </span>
      ) : (
        "Cancel Order"
      )}
    </Button>
  )
}



