import BannerForm from "@/components/admin/BannerForm"

export default async function NewBannerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Create New Banner</h2>
        <p className="text-muted-foreground">Add a new homepage banner</p>
      </div>

      <BannerForm />
    </div>
  )
}

