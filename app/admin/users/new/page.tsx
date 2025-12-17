import UserForm from "@/components/admin/UserForm"

export default function NewUserPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold">Add New User</h2>
        <p className="text-sm sm:text-base text-muted-foreground">
          Create a new user account
        </p>
      </div>
      <UserForm />
    </div>
  )
}


