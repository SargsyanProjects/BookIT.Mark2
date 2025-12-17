"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
// Using native checkbox for now
import LoadingSpinner from "@/components/ui/loading-spinner"

interface HotelFormProps {
  hotel?: any
}

export default function HotelForm({ hotel }: HotelFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [searching, setSearching] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])

  const [formData, setFormData] = useState({
    name: hotel?.name || "",
    address: hotel?.address || "",
    city: hotel?.city || "Yerevan",
    latitude: hotel?.latitude || 0,
    longitude: hotel?.longitude || 0,
    googlePlaceId: hotel?.googlePlaceId || "",
    phone: hotel?.phone || "",
    website: hotel?.website || "",
    rating: hotel?.rating || 0,
    imageUrl: hotel?.imageUrl || "",
    isActive: hotel?.isActive ?? true,
  })

  const searchGooglePlaces = async () => {
    if (!searchQuery.trim()) return

    setSearching(true)
    try {
      const response = await fetch(`/api/google/places?query=${encodeURIComponent(searchQuery)}&type=lodging`)
      const data = await response.json()

      if (data.places) {
        setSearchResults(data.places)
      } else {
        alert(data.error || "No results found")
      }
    } catch (error) {
      alert("Failed to search hotels")
    } finally {
      setSearching(false)
    }
  }

  const selectPlace = (place: any) => {
    setFormData({
      ...formData,
      name: place.name,
      address: place.address,
      latitude: place.location.lat,
      longitude: place.location.lng,
      googlePlaceId: place.placeId,
      rating: place.rating || 0,
      imageUrl: place.photos?.[0]?.url || "",
    })
    setSearchResults([])
    setSearchQuery("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const url = hotel ? `/api/admin/hotels/${hotel.id}` : "/api/admin/hotels"
    const method = hotel ? "PATCH" : "POST"

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        router.push("/admin/hotels")
        router.refresh()
      } else {
        const errorData = await response.json()
        alert(errorData.error || "Failed to save hotel")
      }
    } catch (error) {
      alert("An unexpected error occurred.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="search">Search Hotel (Google Places)</Label>
        <div className="flex gap-2 mt-2">
          <Input
            id="search"
            type="text"
            placeholder="Search for hotel name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                searchGooglePlaces()
              }
            }}
          />
          <Button type="button" onClick={searchGooglePlaces} disabled={searching || !searchQuery.trim()}>
            {searching ? <LoadingSpinner size="sm" /> : "Search"}
          </Button>
        </div>
        {searchResults.length > 0 && (
          <div className="mt-2 border rounded-lg max-h-60 overflow-y-auto">
            {searchResults.map((place) => (
              <button
                key={place.placeId}
                type="button"
                onClick={() => selectPlace(place)}
                className="w-full text-left p-3 hover:bg-accent border-b last:border-b-0"
              >
                <div className="font-semibold">{place.name}</div>
                <div className="text-sm text-muted-foreground">{place.address}</div>
                {place.rating && (
                  <div className="text-sm text-muted-foreground">Rating: {place.rating} ⭐</div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <Label htmlFor="name">Hotel Name *</Label>
        <Input
          id="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div>
        <Label htmlFor="address">Address *</Label>
        <Input
          id="address"
          required
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="latitude">Latitude *</Label>
          <Input
            id="latitude"
            type="number"
            step="any"
            required
            value={formData.latitude}
            onChange={(e) => setFormData({ ...formData, latitude: parseFloat(e.target.value) || 0 })}
          />
        </div>
        <div>
          <Label htmlFor="longitude">Longitude *</Label>
          <Input
            id="longitude"
            type="number"
            step="any"
            required
            value={formData.longitude}
            onChange={(e) => setFormData({ ...formData, longitude: parseFloat(e.target.value) || 0 })}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="website">Website</Label>
          <Input
            id="website"
            type="url"
            value={formData.website}
            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="rating">Rating (0-5)</Label>
          <Input
            id="rating"
            type="number"
            min="0"
            max="5"
            step="0.1"
            value={formData.rating}
            onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) || 0 })}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="imageUrl">Image URL</Label>
        <Input
          id="imageUrl"
          type="url"
          value={formData.imageUrl}
          onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
        />
      </div>

      <div className="flex items-center space-x-2">
        <input
          id="isActive"
          type="checkbox"
          checked={formData.isActive}
          onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
          className="h-4 w-4 rounded border-gray-300"
        />
        <Label htmlFor="isActive">Active</Label>
      </div>

      <div className="flex gap-2">
        <Button type="submit" disabled={loading}>
          {loading ? <LoadingSpinner /> : (hotel ? "Update Hotel" : "Create Hotel")}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/hotels")}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}

