import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import DriverForm from "@/components/admin/DriverForm"

async function getDriver(id: string) {
  return prisma.driverProfile.findUnique({
    where: { id },
    include: {
      user: true,
      vehicle: true,
    },
  })
}

export default async function EditDriverPage({
  params,
}: {
  params: { id: string }
}) {
  const driver = await getDriver(params.id)

  if (!driver) {
    notFound()
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold">Edit Driver</h2>
        <p className="text-sm sm:text-base text-muted-foreground">
          Update driver information
        </p>
      </div>
      <DriverForm driver={driver} />
    </div>
  )
}


