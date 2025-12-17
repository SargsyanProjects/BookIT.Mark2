import DriverForm from "@/components/admin/DriverForm"

export default function NewDriverPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold">Add New Driver</h2>
        <p className="text-sm sm:text-base text-muted-foreground">
          Create a new driver account
        </p>
      </div>
      <DriverForm />
    </div>
  )
}


