"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import LoadingSpinner from "@/components/ui/loading-spinner"

export default function AvailabilityToggle({
  driverId,
  isAvailable,
}: {
  driverId: string
  isAvailable: boolean
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [available, setAvailable] = useState(isAvailable)

  const toggleAvailability = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/drivers/${driverId}/availability`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAvailable: !available }),
      })

      if (response.ok) {
        setAvailable(!available)
        router.refresh()
      } else {
        alert("Failed to update availability")
      }
    } catch (error) {
      alert("Failed to update availability")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <p className={`text-2xl font-bold mb-2 ${available ? "text-green-600" : "text-red-600"}`}>
        {available ? "Available" : "Unavailable"}
      </p>
      <Button
        onClick={toggleAvailability}
        disabled={loading}
        variant={available ? "destructive" : "default"}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <LoadingSpinner size="sm" />
            Updating...
          </span>
        ) : available ? (
          "Set Unavailable"
        ) : (
          "Set Available"
        )}
      </Button>
    </div>
  )
}



