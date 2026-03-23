import { RechargesTable } from "@/components/recharges-table"
import { AddRechargeDialog } from "@/components/add-recharge-dialog"
import { ScrollFadeIn } from "@/components/scroll-fade-in"
import { DynamicPageHeader } from "@/components/dynamic-page-header"

export const metadata = {
  title: "Recharges | Sales CRM",
  description: "Manage and track all recharge transactions",
}

export default function RechargesPage() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8 w-full h-full min-w-0">
      <DynamicPageHeader 
        title="Recharge List" 
        description="Manage and track all recharge transactions" 
        action={<AddRechargeDialog />}
      />

      <ScrollFadeIn className="flex flex-col flex-1 min-h-0">
        <RechargesTable />
      </ScrollFadeIn>
    </div>
  )
}
