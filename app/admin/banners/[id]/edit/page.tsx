import { redirect } from "next/navigation"
import BannerForm from "@/components/admin/BannerForm"
import { prisma } from "@/lib/prisma"

async function getBanner(id: string) {
  return prisma.banner.findUnique({
    where: { id },
  })
}

export default async function EditBannerPage({
  params,
}: {
  params: { id: string }
}) {
  const banner = await getBanner(params.id)

  if (!banner) {
    redirect("/admin/banners")
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Edit Banner</h2>
        <p className="text-muted-foreground">Update banner information</p>
      </div>

      <BannerForm banner={banner} />
    </div>
  )
}

