"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import LoadingSpinner from "@/components/ui/loading-spinner"

export default function DeleteDriverButton({ driverId }: { driverId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this driver?")) {
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`/api/admin/drivers/${driverId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        router.refresh()
      } else {
        const error = await response.json()
        alert(error.error || "Failed to delete driver")
      }
    } catch (error) {
      alert("Failed to delete driver")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={handleDelete}
      disabled={loading}
      className="flex-1 sm:flex-none"
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <LoadingSpinner size="sm" />
          Deleting...
        </span>
      ) : (
        "Delete"
      )}
    </Button>
  )
}


