import { ScrollFadeIn } from "@/components/scroll-fade-in"
import { DynamicPageHeader } from "@/components/dynamic-page-header"
import { DiamondRequestTable } from "@/components/diamond-request-table"
import { AddDiamondRequestDialog } from "@/components/add-diamond-request-dialog"

export const metadata = {
  title: "Diamond Request List | Sales CRM",
  description: "Manage and track diamond requests",
}

export default function DiamondRequestPage() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8 w-full h-full min-w-0">
      <DynamicPageHeader 
        title="Diamond Request List" 
        description="Manage and track all diamond requests" 
        action={<AddDiamondRequestDialog />}
      />

      <ScrollFadeIn className="flex flex-col flex-1 min-h-0">
        <DiamondRequestTable />
      </ScrollFadeIn>
    </div>
  )
}
