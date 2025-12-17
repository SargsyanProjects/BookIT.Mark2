"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useRouter } from "next/navigation"
import LoadingSpinner from "@/components/ui/loading-spinner"
import { useLanguage } from "@/lib/language-context"

interface TransferRoute {
  id: string
  name: string
  fromLocation: string
  toLocation: string
  distance: number
  duration: number
  pricing: {
    vehicleType: string
    price: number
  }[]
}

export default function TransfersPage() {
  const router = useRouter()
  const { t } = useLanguage()
  const [routes, setRoutes] = useState<TransferRoute[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    routeId: "",
    vehicleType: "",
    transferDate: "",
    pickupTime: "",
    flightNumber: "",
    passengerName: "",
  })

  useEffect(() => {
    fetch("/api/transfers/routes-with-hotels")
      .then((res) => res.json())
      .then((data) => {
        // Combine static and hotel routes
        const allRoutes = [...(data.staticRoutes || []), ...(data.hotelRoutes || [])]
        setRoutes(allRoutes)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const selectedRoute = routes.find((r) => r.id === formData.routeId)
  const selectedPricing = selectedRoute?.pricing.find(
    (p) => p.vehicleType === formData.vehicleType
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      // Combine date and time into ISO datetime strings
      const transferDateISO = formData.transferDate
        ? new Date(`${formData.transferDate}T00:00:00`).toISOString()
        : ""
      
      const pickupTimeISO = formData.transferDate && formData.pickupTime
        ? new Date(`${formData.transferDate}T${formData.pickupTime}:00`).toISOString()
        : ""

      const response = await fetch("/api/bookings/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          transferDate: transferDateISO,
          pickupTime: pickupTimeISO,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        router.push(`/order-success?orderId=${data.orderId}`)
      } else {
        const error = await response.json()
        alert(error.error || "Booking failed. Please try again.")
      }
    } catch (error) {
      alert("Booking failed. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="container py-16 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <LoadingSpinner size="lg" />
          <p className="text-muted-foreground">{t("loadingRoutes")}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8 sm:py-12 md:py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">{t("airportTransfers")}</h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            {t("bookReliable")}
          </p>
        </div>

        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="routeId">{t("route")}</Label>
                <Select
                  value={formData.routeId}
                  onValueChange={(value) =>
                    setFormData({ ...formData, routeId: value, vehicleType: "" })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder={t("selectRoute")} />
                  </SelectTrigger>
                  <SelectContent>
                    {routes.map((route) => (
                      <SelectItem key={route.id} value={route.id}>
                        {route.fromLocation} → {route.toLocation}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedRoute && (
                <>
                  <div>
                    <Label htmlFor="vehicleType">{t("vehicleType")}</Label>
                    <Select
                      value={formData.vehicleType}
                      onValueChange={(value) =>
                        setFormData({ ...formData, vehicleType: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t("selectVehicleType")} />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedRoute.pricing.map((pricing) => (
                          <SelectItem key={pricing.vehicleType} value={pricing.vehicleType}>
                            {pricing.vehicleType} - {pricing.price.toLocaleString()} AMD
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="transferDate">{t("transferDate")}</Label>
                      <Input
                        id="transferDate"
                        type="date"
                        required
                        value={formData.transferDate}
                        onChange={(e) =>
                          setFormData({ ...formData, transferDate: e.target.value })
                        }
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div>
                      <Label htmlFor="pickupTime">{t("pickupTime")}</Label>
                      <Input
                        id="pickupTime"
                        type="time"
                        required
                        value={formData.pickupTime}
                        onChange={(e) =>
                          setFormData({ ...formData, pickupTime: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="flightNumber">{t("flightNumber")}</Label>
                      <Input
                        id="flightNumber"
                        value={formData.flightNumber}
                        onChange={(e) =>
                          setFormData({ ...formData, flightNumber: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="passengerName">{t("passengerName")}</Label>
                      <Input
                        id="passengerName"
                        value={formData.passengerName}
                        onChange={(e) =>
                          setFormData({ ...formData, passengerName: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  {selectedPricing && (
                    <div className="p-4 bg-primary/10 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">{t("totalPrice")}</span>
                        <span className="text-2xl font-bold text-primary">
                          {selectedPricing.price.toLocaleString()} AMD
                        </span>
                      </div>
                    </div>
                  )}

                  <Button type="submit" className="w-full" size="lg" disabled={submitting}>
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <LoadingSpinner size="sm" />
                        {t("booking")}
                      </span>
                    ) : (
                      t("bookTransfer")
                    )}
                  </Button>
                </>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}



