"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import LoadingSpinner from "@/components/ui/loading-spinner"
import { useLanguage } from "@/lib/language-context"

export default function BookingForm({
  tourId,
  price,
}: {
  tourId: string
  price: number
}) {
  const router = useRouter()
  const { t } = useLanguage()
  const [quantity, setQuantity] = useState(1)
  const [startDate, setStartDate] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/bookings/tour", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tourId,
          startDate: new Date(startDate).toISOString(),
          quantity,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        router.push(`/order-success?orderId=${data.orderId}`)
      } else {
        const data = await response.json()
        alert(data.error || "Booking failed. Please try again.")
      }
    } catch (error) {
      alert("Booking failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const totalPrice = price * quantity
  const minDate = new Date().toISOString().split("T")[0]

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="startDate">{t("startDate")}</Label>
        <Input
          id="startDate"
          type="date"
          required
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          min={minDate}
        />
      </div>

      <div>
        <Label htmlFor="quantity">{t("numberOfTravelers")}</Label>
        <Input
          id="quantity"
          type="number"
          min="1"
          required
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
        />
      </div>

      <div className="p-4 bg-primary/10 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span>{t("pricePerPerson")}</span>
          <span className="font-semibold">{price.toLocaleString()} AMD</span>
        </div>
        <div className="flex justify-between items-center text-lg font-bold">
          <span>{t("total")}</span>
          <span className="text-primary">
            {totalPrice.toLocaleString()} AMD
          </span>
        </div>
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={loading}>
        {loading ? (
          <span className="flex items-center gap-2">
            <LoadingSpinner size="sm" />
            {t("booking")}
          </span>
        ) : (
          t("bookNow")
        )}
      </Button>
    </form>
  )
}



