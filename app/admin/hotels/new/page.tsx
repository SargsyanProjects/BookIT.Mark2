import HotelForm from "@/components/admin/HotelForm"

export default function AdminNewHotelPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Add New Hotel</h2>
        <p className="text-muted-foreground">Add a hotel for transfer destinations</p>
      </div>
      <HotelForm />
    </div>
  )
}



