"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import LoadingSpinner from "@/components/ui/loading-spinner"

export default function DeleteHotelButton({ hotelId }: { hotelId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this hotel?")) {
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`/api/admin/hotels/${hotelId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        router.refresh()
      } else {
        const errorData = await response.json()
        alert(errorData.error || "Failed to delete hotel")
      }
    } catch (error) {
      alert("An unexpected error occurred.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button variant="destructive" size="sm" onClick={handleDelete} disabled={loading}>
      {loading ? <LoadingSpinner /> : "Delete"}
    </Button>
  )
}



