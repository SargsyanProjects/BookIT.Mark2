import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import HotelForm from "@/components/admin/HotelForm"

async function getHotel(id: string) {
  return prisma.hotel.findUnique({
    where: { id },
  })
}

export default async function AdminEditHotelPage({
  params,
}: {
  params: { id: string }
}) {
  const hotel = await getHotel(params.id)

  if (!hotel) {
    redirect("/admin/hotels")
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Edit Hotel</h2>
        <p className="text-muted-foreground">Update hotel information</p>
      </div>
      <HotelForm hotel={hotel} />
    </div>
  )
}



