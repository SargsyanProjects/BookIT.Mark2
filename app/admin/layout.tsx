import { redirect } from "next/navigation"
import { headers } from "next/headers"
import { cookies } from "next/headers"
import AdminNav from "@/components/admin/AdminNav"
import LogoutButton from "@/components/admin/LogoutButton"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  
  const token = cookieStore.get("token")?.value
  let user = null
  if (token) {
    const { verifyToken } = await import("@/lib/auth")
    user = verifyToken(token)
  }
  
  if (!user || user.role !== "ADMIN") {
    redirect("/login")
  }

  return (
    <div className="flex flex-col md:flex-row h-screen">
      <AdminNav />
      <div className="flex-1 overflow-auto">
        <div className="border-b p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h1 className="text-xl sm:text-2xl font-bold">Admin Panel</h1>
          <LogoutButton />
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </div>
    </div>
  )
}
