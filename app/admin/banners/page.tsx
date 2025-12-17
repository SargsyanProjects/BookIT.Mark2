import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import DeleteBannerButton from "@/components/admin/DeleteBannerButton"
import { prisma } from "@/lib/prisma"

async function getBanners() {
  return prisma.banner.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
  })
}

export default async function AdminBannersPage() {
  const banners = await getBanners()

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">Banners Management</h2>
          <p className="text-sm sm:text-base text-muted-foreground">Manage homepage banners</p>
        </div>
        <Link href="/admin/banners/new">
          <Button className="w-full sm:w-auto">Create New Banner</Button>
        </Link>
      </div>

      <div className="space-y-4">
        {banners.map((banner) => (
          <Card key={banner.id}>
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1 w-full">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-lg sm:text-xl font-semibold">{banner.title}</h3>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        banner.isActive
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {banner.isActive ? "Active" : "Inactive"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Order: {banner.displayOrder}
                    </span>
                  </div>
                  {banner.description && (
                    <p className="text-sm sm:text-base text-muted-foreground mb-2 line-clamp-2">
                      {banner.description}
                    </p>
                  )}
                  {banner.linkUrl && (
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Link: {banner.linkUrl}
                    </p>
                  )}
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <Link href={`/admin/banners/${banner.id}/edit`} className="flex-1 sm:flex-none">
                    <Button variant="outline" size="sm" className="w-full sm:w-auto">
                      Edit
                    </Button>
                  </Link>
                  <DeleteBannerButton bannerId={banner.id} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}



