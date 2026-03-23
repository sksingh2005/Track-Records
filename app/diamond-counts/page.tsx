import { DiamondCountsTable } from "@/components/diamond-counts-table"
import { ScrollFadeIn } from "@/components/scroll-fade-in"
import { DynamicPageHeader } from "@/components/dynamic-page-header"

export const metadata = {
  title: "User Available Counts | Sales CRM",
  description: "Manage and track user diamond available counts",
}

export default function DiamondCountsPage() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8 w-full h-full min-w-0">
      <DynamicPageHeader 
        title="User Available Counts" 
        description="Manage and track all user diamond available counts" 
      />

      <ScrollFadeIn className="flex flex-col flex-1 min-h-0">
        <DiamondCountsTable />
      </ScrollFadeIn>
    </div>
  )
}
