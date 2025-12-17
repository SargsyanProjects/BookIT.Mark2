import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { formatDate } from "@/lib/utils"
import DeleteUserButton from "@/components/admin/DeleteUserButton"
import { prisma } from "@/lib/prisma"

async function getUsers() {
  return prisma.user.findMany({
    where: { role: "USER" },
    orderBy: { createdAt: "desc" },
  })
}

export default async function AdminUsersPage() {
  const users = await getUsers()

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">Users Management</h2>
          <p className="text-sm sm:text-base text-muted-foreground">Manage user accounts</p>
        </div>
        <Link href="/admin/users/new">
          <Button className="w-full sm:w-auto">Add New User</Button>
        </Link>
      </div>

      <div className="space-y-4">
        {users.map((user) => (
          <Card key={user.id}>
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-semibold">
                    {user.firstName} {user.lastName}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground">{user.email}</p>
                  {user.phone && (
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Phone: {user.phone}
                    </p>
                  )}
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Joined: {formatDate(user.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <span
                    className={`px-3 py-1 text-xs sm:text-sm rounded-full ${
                      user.isBlocked
                        ? "bg-red-100 text-red-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {user.isBlocked ? "Blocked" : "Active"}
                  </span>
                  <Link href={`/admin/users/${user.id}/edit`} className="flex-1 sm:flex-none">
                    <Button variant="outline" size="sm" className="w-full sm:w-auto">
                      Edit
                    </Button>
                  </Link>
                  <DeleteUserButton userId={user.id} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}



