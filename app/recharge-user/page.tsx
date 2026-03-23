import { ScrollFadeIn } from "@/components/scroll-fade-in"
import { DynamicPageHeader } from "@/components/dynamic-page-header"
import { AddRechargeUserDialog } from "@/components/add-recharge-user-dialog"
import { RechargeUserTable } from "@/components/recharge-user-table"

export const metadata = {
  title: "Recharge User | Sales CRM",
  description: "Manage and track user recharges",
}

export default function RechargeUserPage() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8 w-full h-full min-w-0">
      <DynamicPageHeader 
        title="Recharge User" 
        description="Manage and track user recharges" 
        action={<AddRechargeUserDialog />}
      />

      <ScrollFadeIn className="flex flex-col flex-1 min-h-0">
        <RechargeUserTable />
      </ScrollFadeIn>
    </div>
  )
}
