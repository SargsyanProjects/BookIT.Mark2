import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import UserForm from "@/components/admin/UserForm"

async function getUser(id: string) {
  return prisma.user.findUnique({
    where: { id },
  })
}

export default async function EditUserPage({
  params,
}: {
  params: { id: string }
}) {
  const user = await getUser(params.id)

  if (!user) {
    notFound()
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold">Edit User</h2>
        <p className="text-sm sm:text-base text-muted-foreground">
          Update user information
        </p>
      </div>
      <UserForm user={user} />
    </div>
  )
}


