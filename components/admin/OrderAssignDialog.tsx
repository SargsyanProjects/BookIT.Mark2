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
import LoadingSpinner from "@/components/ui/loading-spinner"

export default function OrderAssignDialog({
  orderId,
  drivers,
}: {
  orderId: string
  drivers: any[]
}) {
  const router = useRouter()
  const [driverId, setDriverId] = useState("")
  const [loading, setLoading] = useState(false)

  const handleAssign = async () => {
    if (!driverId) return

    setLoading(true)
    try {
      const response = await fetch(`/api/orders/${orderId}/assign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ driverId }),
      })

      if (response.ok) {
        router.refresh()
      } else {
        const error = await response.json()
        alert(error.error || "Failed to assign driver")
      }
    } catch (error) {
      alert("Failed to assign driver")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex gap-2">
      <Select value={driverId} onValueChange={setDriverId}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Select driver" />
        </SelectTrigger>
        <SelectContent>
          {drivers.map((driver) => (
            <SelectItem key={driver.id} value={driver.id}>
              {driver.user.firstName} {driver.user.lastName}
              {driver.vehicle && ` - ${driver.vehicle.make} ${driver.vehicle.model}`}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button onClick={handleAssign} disabled={loading || !driverId} size="sm">
        {loading ? (
          <span className="flex items-center gap-2">
            <LoadingSpinner size="sm" />
            Assigning...
          </span>
        ) : (
          "Assign"
        )}
      </Button>
    </div>
  )
}



