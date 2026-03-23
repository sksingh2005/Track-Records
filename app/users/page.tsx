import { AddUserDialog } from "@/components/add-user-dialog"
import { UsersTable } from "@/components/users-table"
import { ScrollFadeIn } from "@/components/scroll-fade-in"
import { DynamicPageHeader } from "@/components/dynamic-page-header"

export const metadata = {
  title: "Users",
  description: "Manage and view all users in the system",
}

export default function UsersPage() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8 w-full h-full min-w-0">
      <DynamicPageHeader 
        title="Users" 
        description="Manage and view all users in the system" 
        action={<AddUserDialog />}
      />

      <ScrollFadeIn className="flex flex-col flex-1 min-h-0">
        <UsersTable />
      </ScrollFadeIn>
    </div>
  )
}
