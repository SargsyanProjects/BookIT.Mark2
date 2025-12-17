"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import LoadingSpinner from "@/components/ui/loading-spinner"

interface TransferPricingEditorProps {
  route: any
}

export default function TransferPricingEditor({ route }: TransferPricingEditorProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [pricing, setPricing] = useState(
    route.pricing.length > 0
      ? route.pricing
      : [
          { vehicleType: "Sedan", price: 5000 },
          { vehicleType: "SUV", price: 7000 },
          { vehicleType: "Van", price: 10000 },
        ]
  )

  const handleSave = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/admin/transfers/pricing", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          routeId: route.id,
          pricing: pricing.map((p) => ({
            vehicleType: p.vehicleType,
            price: typeof p.price === "string" ? parseFloat(p.price) : p.price,
          })),
        }),
      })

      if (response.ok) {
        setOpen(false)
        router.refresh()
      } else {
        const errorData = await response.json()
        alert(errorData.error || "Failed to update pricing")
      }
    } catch (error) {
      alert("An unexpected error occurred.")
    } finally {
      setLoading(false)
    }
  }

  const addPricingRow = () => {
    setPricing([...pricing, { vehicleType: "", price: 0 }])
  }

  const removePricingRow = (index: number) => {
    setPricing(pricing.filter((_, i) => i !== index))
  }

  const updatePricing = (index: number, field: string, value: string | number) => {
    const updated = [...pricing]
    updated[index] = { ...updated[index], [field]: value }
    setPricing(updated)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">Edit Pricing</Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Transfer Pricing</DialogTitle>
          <DialogDescription>
            Update pricing for {route.name}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          {pricing.map((price, index) => (
            <div key={index} className="flex gap-2 items-end">
              <div className="flex-1">
                <Label>Vehicle Type</Label>
                <Input
                  value={price.vehicleType}
                  onChange={(e) => updatePricing(index, "vehicleType", e.target.value)}
                  placeholder="e.g., Sedan, SUV, Van"
                />
              </div>
              <div className="flex-1">
                <Label>Price (AMD)</Label>
                <Input
                  type="number"
                  value={price.price}
                  onChange={(e) => updatePricing(index, "price", parseFloat(e.target.value) || 0)}
                  placeholder="0"
                />
              </div>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={() => removePricingRow(index)}
              >
                Remove
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" onClick={addPricingRow}>
            Add Vehicle Type
          </Button>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={loading}>
              {loading ? <LoadingSpinner /> : "Save Pricing"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}



