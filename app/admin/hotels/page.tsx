import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { prisma } from "@/lib/prisma"
import DeleteHotelButton from "@/components/admin/DeleteHotelButton"

async function getHotels() {
  return prisma.hotel.findMany({
    orderBy: { name: "asc" },
  })
}

export default async function AdminHotelsPage() {
  const hotels = await getHotels()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Hotels Management</h2>
          <p className="text-muted-foreground">Manage hotels for transfer destinations</p>
        </div>
        <Link href="/admin/hotels/new">
          <Button>Add Hotel</Button>
        </Link>
      </div>

      <div className="space-y-4">
        {hotels.map((hotel) => (
          <Card key={hotel.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold">{hotel.name}</h3>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        hotel.isActive
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {hotel.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-2">{hotel.address}</p>
                  <p className="text-sm text-muted-foreground">
                    {hotel.city} • {hotel.latitude.toFixed(4)}, {hotel.longitude.toFixed(4)}
                  </p>
                  {hotel.phone && (
                    <p className="text-sm text-muted-foreground">Phone: {hotel.phone}</p>
                  )}
                  {hotel.rating && (
                    <p className="text-sm text-muted-foreground">Rating: {hotel.rating} ⭐</p>
                  )}
                </div>
                <div className="flex gap-2 ml-4">
                  <Link href={`/admin/hotels/${hotel.id}/edit`}>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </Link>
                  <DeleteHotelButton hotelId={hotel.id} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}



