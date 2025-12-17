"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import LoadingSpinner from "@/components/ui/loading-spinner"

interface Driver {
  id: string
  licenseNumber: string
  isAvailable: boolean
  user: {
    id: string
    email: string
    firstName: string
    lastName: string
    phone?: string | null
  }
  vehicle?: {
    make: string
    model: string
    year: number
    color: string
    licensePlate: string
    capacity: number
  } | null
}

export default function DriverForm({ driver }: { driver?: Driver }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: driver?.user.email || "",
    password: "",
    firstName: driver?.user.firstName || "",
    lastName: driver?.user.lastName || "",
    phone: driver?.user.phone || "",
    licenseNumber: driver?.licenseNumber || "",
    isAvailable: driver?.isAvailable ?? true,
    vehicle: {
      make: driver?.vehicle?.make || "",
      model: driver?.vehicle?.model || "",
      year: driver?.vehicle?.year || new Date().getFullYear(),
      color: driver?.vehicle?.color || "",
      licensePlate: driver?.vehicle?.licensePlate || "",
      capacity: driver?.vehicle?.capacity || 4,
    },
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const url = driver
        ? `/api/admin/drivers/${driver.id}`
        : "/api/admin/drivers"
      const method = driver ? "PATCH" : "POST"

      const body: any = { ...formData }
      if (!body.password) {
        delete body.password
      }

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (response.ok) {
        router.push("/admin/drivers")
        router.refresh()
      } else {
        const error = await response.json()
        alert(error.error || "Failed to save driver")
      }
    } catch (error) {
      alert("Failed to save driver")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 max-w-2xl">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">User Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName">First Name *</Label>
            <Input
              id="firstName"
              required
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
            />
          </div>
          <div>
            <Label htmlFor="lastName">Last Name *</Label>
            <Input
              id="lastName"
              required
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>

        <div>
          <Label htmlFor="password">
            {driver
              ? "New Password (leave blank to keep current)"
              : "Password *"}
          </Label>
          <Input
            id="password"
            type="password"
            required={!driver}
            minLength={6}
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
        </div>

        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Driver Information</h3>
        <div>
          <Label htmlFor="licenseNumber">License Number *</Label>
          <Input
            id="licenseNumber"
            required
            value={formData.licenseNumber}
            onChange={(e) =>
              setFormData({ ...formData, licenseNumber: e.target.value })
            }
          />
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="isAvailable"
            checked={formData.isAvailable}
            onCheckedChange={(checked) =>
              setFormData({ ...formData, isAvailable: checked as boolean })
            }
          />
          <Label htmlFor="isAvailable" className="cursor-pointer">
            Available
          </Label>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Vehicle Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="make">Make *</Label>
            <Input
              id="make"
              required
              value={formData.vehicle.make}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  vehicle: { ...formData.vehicle, make: e.target.value },
                })
              }
            />
          </div>
          <div>
            <Label htmlFor="model">Model *</Label>
            <Input
              id="model"
              required
              value={formData.vehicle.model}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  vehicle: { ...formData.vehicle, model: e.target.value },
                })
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="year">Year *</Label>
            <Input
              id="year"
              type="number"
              required
              min="1900"
              max={new Date().getFullYear() + 1}
              value={formData.vehicle.year}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  vehicle: {
                    ...formData.vehicle,
                    year: parseInt(e.target.value) || new Date().getFullYear(),
                  },
                })
              }
            />
          </div>
          <div>
            <Label htmlFor="color">Color *</Label>
            <Input
              id="color"
              required
              value={formData.vehicle.color}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  vehicle: { ...formData.vehicle, color: e.target.value },
                })
              }
            />
          </div>
          <div>
            <Label htmlFor="capacity">Capacity *</Label>
            <Input
              id="capacity"
              type="number"
              required
              min="1"
              value={formData.vehicle.capacity}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  vehicle: {
                    ...formData.vehicle,
                    capacity: parseInt(e.target.value) || 4,
                  },
                })
              }
            />
          </div>
        </div>

        <div>
          <Label htmlFor="licensePlate">License Plate *</Label>
          <Input
            id="licensePlate"
            required
            value={formData.vehicle.licensePlate}
            onChange={(e) =>
              setFormData({
                ...formData,
                vehicle: {
                  ...formData.vehicle,
                  licensePlate: e.target.value,
                },
              })
            }
          />
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={loading} className="flex-1 sm:flex-none">
          {loading ? (
            <span className="flex items-center gap-2">
              <LoadingSpinner size="sm" />
              Saving...
            </span>
          ) : driver ? (
            "Update Driver"
          ) : (
            "Create Driver"
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/drivers")}
          disabled={loading}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}


