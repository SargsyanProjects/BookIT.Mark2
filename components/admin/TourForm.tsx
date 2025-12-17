"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import LoadingSpinner from "@/components/ui/loading-spinner"

interface TourFormProps {
  tour?: any
  locations: any[]
}

export default function TourForm({ tour, locations }: TourFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(
    tour?.imageUrl || null
  )

  const [formData, setFormData] = useState({
    name: tour?.name || "",
    nameEn: tour?.nameEn || "",
    nameRu: tour?.nameRu || "",
    description: tour?.description || "",
    descriptionEn: tour?.descriptionEn || "",
    descriptionRu: tour?.descriptionRu || "",
    duration: tour?.duration || 1,
    price: tour?.price || 0,
    imageUrl: tour?.imageUrl || "",
    locationIds: tour?.locations?.map((l: any) => l.locationId) || [],
    isActive: tour?.isActive ?? true,
  })

  const handleImageUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value
    setFormData({ ...formData, imageUrl: url })
    setImagePreview(url)
  }

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Convert to base64 for preview
    const reader = new FileReader()
    reader.onloadend = () => {
      const base64String = reader.result as string
      setImagePreview(base64String)
      setFormData({ ...formData, imageUrl: base64String })
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const url = tour
        ? `/api/admin/tours/${tour.id}`
        : "/api/admin/tours"
      const method = tour ? "PATCH" : "POST"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          duration: Number(formData.duration),
          price: Number(formData.price),
        }),
      })

      if (response.ok) {
        router.push("/admin/tours")
        router.refresh()
      } else {
        const error = await response.json()
        alert(error.error || "Failed to save tour")
      }
    } catch (error) {
      alert("Failed to save tour")
    } finally {
      setLoading(false)
    }
  }

  const toggleLocation = (locationId: string) => {
    setFormData({
      ...formData,
      locationIds: formData.locationIds.includes(locationId)
        ? formData.locationIds.filter((id) => id !== locationId)
        : [...formData.locationIds, locationId],
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>

            <div>
              <Label htmlFor="duration">Duration (days) *</Label>
              <Input
                id="duration"
                type="number"
                min="1"
                value={formData.duration}
                onChange={(e) =>
                  setFormData({ ...formData, duration: parseInt(e.target.value) || 1 })
                }
                required
              />
            </div>

            <div>
              <Label htmlFor="nameEn">Name (English)</Label>
              <Input
                id="nameEn"
                value={formData.nameEn}
                onChange={(e) =>
                  setFormData({ ...formData, nameEn: e.target.value })
                }
              />
            </div>

            <div>
              <Label htmlFor="nameRu">Name (Russian)</Label>
              <Input
                id="nameRu"
                value={formData.nameRu}
                onChange={(e) =>
                  setFormData({ ...formData, nameRu: e.target.value })
                }
              />
            </div>

            <div>
              <Label htmlFor="price">Price (AMD) *</Label>
              <Input
                id="price"
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })
                }
                required
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isActive"
                checked={formData.isActive}
                onChange={(e) =>
                  setFormData({ ...formData, isActive: e.target.checked })
                }
                className="w-4 h-4"
              />
              <Label htmlFor="isActive">Active</Label>
            </div>
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={4}
              required
            />
          </div>

          <div>
            <Label htmlFor="descriptionEn">Description (English)</Label>
            <Textarea
              id="descriptionEn"
              value={formData.descriptionEn}
              onChange={(e) =>
                setFormData({ ...formData, descriptionEn: e.target.value })
              }
              rows={4}
            />
          </div>

          <div>
            <Label htmlFor="descriptionRu">Description (Russian)</Label>
            <Textarea
              id="descriptionRu"
              value={formData.descriptionRu}
              onChange={(e) =>
                setFormData({ ...formData, descriptionRu: e.target.value })
              }
              rows={4}
            />
          </div>

          <div>
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              type="url"
              value={formData.imageUrl}
              onChange={handleImageUrlChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <Label htmlFor="imageFile">Or Upload Image</Label>
            <Input
              id="imageFile"
              type="file"
              accept="image/*"
              onChange={handleImageFileChange}
            />
            <p className="text-sm text-muted-foreground mt-1">
              Note: File uploads are converted to base64. For production, use a proper image hosting service.
            </p>
          </div>

          {imagePreview && (
            <div className="mt-4">
              <Label>Image Preview</Label>
              <div className="mt-2 relative w-full h-64 rounded-lg overflow-hidden border">
                <Image
                  src={imagePreview}
                  alt="Preview"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <div>
            <Label>Locations *</Label>
            <div className="mt-2 grid grid-cols-2 md:grid-cols-3 gap-2 max-h-64 overflow-y-auto border rounded-lg p-4">
              {locations.map((location) => (
                <div key={location.id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`location-${location.id}`}
                    checked={formData.locationIds.includes(location.id)}
                    onChange={() => toggleLocation(location.id)}
                    className="w-4 h-4"
                  />
                  <Label
                    htmlFor={`location-${location.id}`}
                    className="cursor-pointer"
                  >
                    {location.name}
                  </Label>
                </div>
              ))}
            </div>
            {formData.locationIds.length === 0 && (
              <p className="text-sm text-red-500 mt-1">
                At least one location is required
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button type="submit" disabled={loading || formData.locationIds.length === 0}>
          {loading ? (
            <span className="flex items-center gap-2">
              <LoadingSpinner size="sm" />
              Saving...
            </span>
          ) : tour ? (
            "Update Tour"
          ) : (
            "Create Tour"
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/tours")}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}

